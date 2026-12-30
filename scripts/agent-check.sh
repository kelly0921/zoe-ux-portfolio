#!/usr/bin/env bash
# Credential-free check: serve the site on localhost and request every page and every local
# file the pages and stylesheets reference. Needs only Python 3.9+. Contacts no other host.
# Set AGENT_CHECK_PORT to use a fixed port.
set -euo pipefail
cd "$(dirname "$0")/.."

python3 - <<'PY'
import functools
import http.server
import os
import re
import threading
import urllib.error
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, unquote, urljoin, urlsplit

# Already missing on master when this check was added. Reported on every run, not hidden.
# Remove an entry once the site is fixed.
KNOWN_MISSING = {
    "/contactform/contactform.js",
    "/lib/ionicons/css/ionicons.min.css",
    "/images/metrohacks/metrohacks.jpg",  # the file is METROHACKS.jpg
}


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls, self.ids, self.has_title = [], set(), False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.has_title |= tag == "title"
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        self.urls += [attrs[name] for name in ("href", "src", "poster") if attrs.get(name)]
        self.urls += re.findall(r"url\(['\"]?([^'\")]+)", attrs.get("style") or "")
        # js/slides.js builds slide names as <data-src>/01.jpg up to <data-count>.
        if attrs.get("data-src") and attrs.get("data-count"):
            folder = attrs["data-src"].rstrip("/")
            self.urls += [f"{folder}/{n:02d}.jpg" for n in range(1, int(attrs["data-count"]) + 1)]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = http.server.ThreadingHTTPServer(
    ("127.0.0.1", int(os.environ.get("AGENT_CHECK_PORT", "0"))),
    functools.partial(QuietHandler, directory="."),
)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def status(path):
    try:
        with opener.open(base + quote(path)) as response:
            response.read()
            return response.status
    except urllib.error.HTTPError as error:
        return error.code


failures, used_by, anchors, page_ids = [], {}, [], {}


def collect(source, url):
    parts = urlsplit(urljoin(f"http://site/{quote(source)}", url.strip()))
    if parts.netloc != "site" or parts.scheme != "http":
        return
    path = unquote(parts.path)
    used_by.setdefault(path, set()).add(source)
    if parts.fragment:
        anchors.append((source, path, unquote(parts.fragment)))


pages = sorted(path.name for path in Path(".").glob("*.html"))
for page in pages:
    parser = References()
    parser.feed(Path(page).read_text(encoding="utf-8"))
    page_ids["/" + page] = parser.ids
    used_by.setdefault("/" + page, set())
    if not parser.has_title:
        failures.append(f"{page} has no <title>")
    for url in parser.urls:
        collect(page, url)

for sheet in [path for path in used_by if path.endswith(".css") and Path("." + path).is_file()]:
    css = re.sub(r"/\*.*?\*/", "", Path("." + sheet).read_text(encoding="utf-8"), flags=re.S)
    for url in re.findall(r"url\(\s*['\"]?([^'\")]+)", css):
        collect(sheet.lstrip("/"), url)

if "/index.html" not in used_by or status("/") != 200:
    failures.append("the home page is not served")

# Compare exact names too, so Windows and macOS also notice wrong upper or lower case.
files = {"/" + path.as_posix() for path in Path(".").rglob("*")} | {"/"}
missing = {path for path in used_by if path not in files or status(path) != 200}
for path in sorted(missing - KNOWN_MISSING):
    failures.append(f"{path} is missing, used by {', '.join(sorted(used_by[path])) or 'the site'}")
for source, path, fragment in anchors:
    if path in page_ids and fragment not in page_ids[path]:
        failures.append(f"{source} links to {path}#{fragment}, which does not exist")
server.shutdown()

for path in sorted(missing & KNOWN_MISSING):
    print(f"KNOWN PROBLEM: {path} is missing, used by {len(used_by[path])} page(s)")
for path in sorted(KNOWN_MISSING - missing):
    print(f"NOTE: {path} is no longer a problem, remove it from KNOWN_MISSING")
if failures:
    raise SystemExit("\n".join(["FAILED:"] + failures))
print(f"Served {len(pages)} pages and {len(used_by) - len(missing) - len(pages)} other local files.")
PY

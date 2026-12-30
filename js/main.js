/*global $, jQuery, alert*/
$(document).ready(function() {

  'use strict';

  // ========================================================================= //
  //  //SMOOTH SCROLL
  // ========================================================================= //


  $(document).on("scroll", onScroll);

  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    $(document).off("scroll");

    $('a').removeClass('active');
    closeMenu();

    $(this).addClass('active');

    var target = this.hash,
        menu = target;

    target = $(target);
    $('html, body').stop().animate({
      'scrollTop': target.offset().top - 80
    }, 500, 'swing', function() {
      // show the section in the address bar (e.g. #about) without jumping past the nav bar
      history.replaceState(null, "", menu);
      $(document).on("scroll", onScroll);
    });
  });


  function onScroll(event) {
    if ($('.home').length) {
      var scrollPos = $(document).scrollTop();
      $('nav ul li a').each(function() {
        var currLink = $(this);
        var refElement = $(currLink.attr("href"));
      });
    }
  }

  // ========================================================================= //
  //  //NAVBAR SHOW - HIDE
  // ========================================================================= //


  // The nav bar is always shown and fixed to the top (see nav in css/style.css),
  // so there is no scroll-based show/hide here anymore.

  // ========================================================================= //
  //  // RESPONSIVE MENU
  // ========================================================================= //

  // phones and tablets: the menu button opens and closes the list of links
  function closeMenu() {
    if ($('.responsive').attr('aria-expanded') !== 'true') return;
    $('.nav-menu').slideUp();
    $('.responsive').attr({ 'aria-expanded': 'false', 'aria-label': 'Open menu' });
  }

  $('.responsive').on('click', function() {
    var open = $(this).attr('aria-expanded') === 'true';
    $('.nav-menu').slideToggle();
    $(this).attr({ 'aria-expanded': open ? 'false' : 'true', 'aria-label': open ? 'Open menu' : 'Close menu' });
  });

  // ========================================================================= //
  //  Typed Js
  // ========================================================================= //

  var typed = $(".typed");

  $(function() {
    if (!typed.length || typeof $.fn.typed !== "function") return;
    typed.typed({
      strings: ["Zoe Lu", "a UI/UX Designer", "Empathetic", "Creative", "Collaborative"],
      typeSpeed: 100,
      loop: true,
    });
  });

  // ========================================================================= //
  //  Slideshow
  // ========================================================================= //

  let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (!slides.length) return;
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  if (dots[slideIndex-1]) dots[slideIndex-1].className += " active";
}

  // ========================================================================= //
  //  Owl Carousel Services
  // ========================================================================= //


  if ($('.services-carousel').length && typeof $.fn.owlCarousel === "function") $('.services-carousel').owlCarousel({
      autoplay: true,
      loop: true,
      margin: 20,
      dots: true,
      nav: false,
      responsiveClass: true,
      responsive: { 0: { items: 1 }, 768: { items: 2 }, 900: { items: 4 } }
    });

  // ========================================================================= //
  //  magnificPopup
  // ========================================================================= //

  var magnifPopup = function() {
    if (!$('.popup-img').length || typeof $.fn.magnificPopup !== "function") return;
    $('.popup-img').magnificPopup({
      type: 'image',
      removalDelay: 300,
      mainClass: 'mfp-with-zoom',
      gallery: {
        enabled: true
      },
      zoom: {
        enabled: true, // By default it's false, so don't forget to enable it

        duration: 300, // duration of the effect, in milliseconds
        easing: 'ease-in-out', // CSS transition easing function

        // The "opener" function should return the element from which popup will be zoomed in
        // and to which popup will be scaled down
        // By defailt it looks for an image tag:
        opener: function(openerElement) {
          // openerElement is the element on which popup was initialized, in this case its <a> tag
          // you don't need to add "opener" option if this code matches your needs, it's defailt one.
          return openerElement.is('img') ? openerElement : openerElement.find('img');
        }
      }
    });
  };


  // Call the functions
  magnifPopup();

});

// ========================================================================= //
//  Porfolio isotope and filter
// ========================================================================= //
$(window).load(function(){

  if (!$('.portfolio-container').length || typeof $.fn.isotope !== "function") return;
  var portfolioIsotope = $('.portfolio-container').isotope({
    itemSelector: '.portfolio-thumbnail',
    layoutMode: 'fitRows'
  });

  $('#portfolio-flters li').on( 'click', function() {
    $("#portfolio-flters li").removeClass('filter-active');
    $(this).addClass('filter-active');

    portfolioIsotope.isotope({ filter: $(this).data('filter') });
  });

});

// ========================================================================= //
//  Swiper
// ========================================================================= //
(function() {
  var carousel = document.querySelector('.swiper-container');
  if (carousel && typeof window.Swiper === "function" && !carousel.swiper) {
    new window.Swiper(carousel, { loop: false });
  }
})();
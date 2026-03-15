// custom.js — stripped of app-template code, safe for portfolio use

(function ($) {
  "use strict";

  // Sticky header scroll
  $(window).scroll(function () {
    var scroll = $(window).scrollTop();
    if (scroll > 80) {
      $("header").addClass("background-header");
    } else {
      $("header").removeClass("background-header");
    }
  });

  // Mobile nav toggle
  if ($('.menu-trigger').length) {
    $(".menu-trigger").on('click', function () {
      $(this).toggleClass('active');
      $('.header-area .nav').slideToggle(200);
    });
  }

  // Window resize mobile menu fix
  function mobileNav() {
    var width = $(window).width();
    if (width > 991) {
      $('.header-area .nav').removeAttr('style');
    }
  }
  $(window).resize(mobileNav);

})(window.jQuery);

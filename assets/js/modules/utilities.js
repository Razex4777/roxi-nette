/**
 * Utilities Module
 * Helper functions and utilities
 */
(function ($) {
  "use strict";

  // Dynamic Year
  if ($(".dynamic-year").length) {
    let date = new Date();
    $(".dynamic-year").html(date.getFullYear());
  }

  // Preloader
  if ($(".preloader").length) {
    $(window).on("load", function() {
      $(".preloader").fadeOut();
    });
  }

})(jQuery);





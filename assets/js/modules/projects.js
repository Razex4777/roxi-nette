/**
 * Projects/Portfolio Module
 * Handles Isotope filtering and masonry layouts
 */
(function ($) {
  "use strict";

  // Project Masonry Layout
  function projectMasonaryLayout() {
    if ($('.masonary-layout').length) {
      $('.masonary-layout').isotope({
        layoutMode: 'masonry'
      });
    }

    if ($('.post-filter').length) {
      $('.post-filter li').children('.filter-text').on('click', function () {
        var Self = $(this);
        var selector = Self.parent().attr('data-filter');
        $('.post-filter li').removeClass('active');
        Self.parent().addClass('active');
        $('.filter-layout').isotope({
          filter: selector,
          animationOptions: {
            duration: 500,
            easing: 'linear',
            queue: false
          }
        });
        return false;
      });
    }

    if ($('.post-filter.has-dynamic-filters-counter').length) {
      var activeFilterItem = $('.post-filter.has-dynamic-filters-counter').find('li');
      activeFilterItem.each(function () {
        var filterElement = $(this).data('filter');
        var count = $('.filter-layout').find(filterElement).length;
        $(this).children('.filter-text').append('<span class="count">' + count + '</span>');
      });
    }
  }

  // Post Filter (Additional)
  if ($(".post-filter").length) {
    var postFilterList = $(".post-filter li");
    
    // First init
    $(".filter-layout").isotope({
      filter: ".filter-item",
      animationOptions: {
        duration: 500,
        easing: "linear",
        queue: false
      }
    });
    
    // On click filter links
    postFilterList.on("click", function () {
      var Self = $(this);
      var selector = Self.attr("data-filter");
      postFilterList.removeClass("active");
      Self.addClass("active");

      $(".filter-layout").isotope({
        filter: selector,
        animationOptions: {
          duration: 500,
          easing: "linear",
          queue: false
        }
      });
      return false;
    });
  }

  if ($(".post-filter.has-dynamic-filter-counter").length) {
    var activeFilterItem = $(".post-filter.has-dynamic-filter-counter").find("li");
    activeFilterItem.each(function () {
      var filterElement = $(this).data("filter");
      var count = $(".filter-layout").find(filterElement).length;
      $(this).append("<sup>[" + count + "]</sup>");
    });
  }

  // Type Effect
  if ($(".typed-effect").length) {
    $(".typed-effect").each(function () {
      var typedStrings = $(this).data("strings");
      var typedTag = $(this).attr("id");
      var typed = new Typed("#" + typedTag, {
        typeSpeed: 100,
        backSpeed: 100,
        fadeOut: true,
        loop: true,
        strings: typedStrings.split(",")
      });
    });
  }

  // Export functions
  window.BroteProjects = {
    projectMasonaryLayout
  };

})(jQuery);





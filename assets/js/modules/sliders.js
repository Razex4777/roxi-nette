/**
 * Slider Initialization Module
 * Handles Swiper, Owl Carousel, and other sliders
 */
(function ($) {
  "use strict";

  // Swiper Slider Init
  function thmSwiperInit() {
    if ($(".thm-swiper__slider").length) {
      $(".thm-swiper__slider").each(function () {
        let elm = $(this);
        let options = elm.data('swiper-options');
        let thmSwiperSlider = new Swiper(elm, options);
      });
    }
  }

  // Owl Carousel Init
  function thmOwlInit() {
    if ($(".thm-owl__carousel").length) {
      $(".thm-owl__carousel").each(function () {
        let elm = $(this);
        let options = elm.data('owl-options');
        let thmOwlCarousel = elm.owlCarousel(options);
      });
    }

    if ($(".thm-owl__carousel--custom-nav").length) {
      $(".thm-owl__carousel--custom-nav").each(function () {
        let elm = $(this);
        let owlNavPrev = elm.data('owl-nav-prev');
        let owlNavNext = elm.data('owl-nav-next');
        $(owlNavPrev).on("click", function (e) {
          elm.trigger('prev.owl.carousel');
          e.preventDefault();
        })

        $(owlNavNext).on("click", function (e) {
          elm.trigger('next.owl.carousel');
          e.preventDefault();
        })
      });
    }
  }

  // Tiny Slider Init
  function thmTinyInit() {
    if ($(".thm-tiny__slider").length) {
      $(".thm-tiny__slider").each(function () {
        let elm = $(this);
        let options = elm.data('tiny-options');
        let thmTinySlider = tns(options);
      });
    }
  }

  // Vegas Background Slide - RESTORED for bubble backgrounds
  function thmVegasInit() {
    if ($(".banner-bg-slide").length) {
      $(".banner-bg-slide").vegas({
        slides: [
          { src: "assets/images/slider/slider-1-1.jpg" },
          { src: "assets/images/slider/slider-1-2.jpg" },
          { src: "assets/images/slider/slider-1-3.jpg" },
        ],
        animation: "kenBurns",
        timer: false,
        delay: 8000,
        transition: "fade",
        transitionDuration: 2000,
      });
    }
  }

  // Project One Slider with Thumbs
  if ($("#project-one__thumb").length) {
    let testimonialsThumb = new Swiper("#project-one__thumb", {
      slidesPerView: 4,
      spaceBetween: 16,
      speed: 1400,
      watchSlidesVisibility: true,
      watchSlidesProgress: true,
      loop: true,
      autoplay: {
        delay: 5000
      }
    });

    let testimonialsCarousel = new Swiper("#project-one__carousel", {
      observer: true,
      observeParents: true,
      loop: true,
      speed: 1400,
      mousewheel: true,
      slidesPerView: 1,
      spaceBetween: 72,
      autoplay: {
        delay: 5000
      },
      thumbs: {
        swiper: testimonialsThumb
      },
      pagination: {
        el: '#testimonials-one__carousel-pagination',
        type: 'bullets',
        clickable: true
      },
      "navigation": {
        "nextEl": "#project-one__swiper-button-next",
        "prevEl": "#project-one__swiper-button-prev"
      },
    });
  }

  // BX Slider Init
  if ($(".listing-details__gallery .bxslider").length) {
    $(".listing-details__gallery .bxslider").bxSlider({
      nextSelector: ".listing-details__gallery #slider-next",
      prevSelector: ".listing-details__gallery #slider-prev",
      nextText: '<i class="icon-right-arrow"></i>',
      prevText: '<i class="icon-left-arrow"></i>',
      mode: "fade",
      auto: "true",
      speed: "700",
      pagerCustom: ".listing-details__gallery .slider-pager .thumb-box",
    });
  }

  // Export functions to window
  window.BroteSliders = {
    thmSwiperInit,
    thmOwlInit,
    thmTinyInit,
    thmVegasInit
  };

})(jQuery);


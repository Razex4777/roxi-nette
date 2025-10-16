/**
 * Forms Module
 * Handles date pickers, time pickers, range sliders, and form interactions
 */
(function ($) {
  "use strict";

  // Date Pickers
  if ($("#datepicker").length) {
    $("#datepicker").datepicker();
  }

  if ($("#datepicker2").length) {
    $("#datepicker2").datepicker();
  }

  if ($("#datepicker-inline").length) {
    $("#datepicker-inline").datepicker();
  }

  // Time Picker
  $('input[name="time"]').ptTimeSelect();

  // Range Slider
  if ($(".range-slider-price").length) {
    var priceRange = document.getElementById("range-slider-price");

    noUiSlider.create(priceRange, {
      start: [30, 150],
      limit: 200,
      behaviour: "drag",
      connect: true,
      range: {
        min: 10,
        max: 200
      }
    });

    var limitFieldMin = document.getElementById("min-value-rangeslider");
    var limitFieldMax = document.getElementById("max-value-rangeslider");

    priceRange.noUiSlider.on("update", function (values, handle) {
      (handle ? $(limitFieldMax) : $(limitFieldMin)).text(values[handle]);
    });
  }

  // Donate Amount
  if ($("#donate-amount__predefined").length) {
    let donateInput = $("#donate-amount");
    $("#donate-amount__predefined")
      .find("li")
      .on("click", function (e) {
        e.preventDefault();
        let amount = $(this).find("a").text();
        donateInput.val(amount);
        $("#donate-amount__predefined").find("li").removeClass("active");
        $(this).addClass("active");
      });
  }

  // Contact Info Phone Toggle
  if ($(".listing-details__contact-info-phone").length) {
    $(".listing-details__contact-info-phone").on("click", function (e) {
      e.preventDefault();
      var textElement = $(this).find(".text h5");
      var mainText = textElement.data("number");
      var toggleText = textElement.data("toggle-number");
      if (textElement.text() == mainText) {
        textElement.text(toggleText);
      } else {
        textElement.text(mainText);
      }
    });
  }

  // Map Show/Hide
  if ($(".listing-top__map-show-hide").length) {
    $(".listing-top__map-show-hide").on("click", function () {
      $(this).toggleClass("hidden");
      var textElement = $(this).find(".listing-top__map-show-hide-text span");
      if (textElement.text() == textElement.data("text")) {
        textElement.text(textElement.data("toggle-text"));
      } else {
        textElement.text(textElement.data("text"));
      }
      $(".listing__map").toggleClass("hidden");
      $(".listing__content").toggleClass("hidden");
    });
  }

  // Contact Form Validation (Vanilla JS - Independent of jQuery)
  (function() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Phone validation regex (allows various formats)
    const phoneRegex = /^[0-9+() -]{10,20}$/;

    /**
     * Validate a single field
     */
    function validateField(field) {
      const errorSpan = field.parentElement.querySelector('.error-message');
      let errorMessage = '';
      
      // Clear previous error
      if (errorSpan) {
        errorSpan.style.display = 'none';
        errorSpan.textContent = '';
      }
      field.style.borderColor = '';

      // Check if field is required and empty
      if (field.hasAttribute('required') && !field.value.trim()) {
        errorMessage = 'This field is required';
      }
      // Email validation
      else if (field.type === 'email' && field.value.trim() && !emailRegex.test(field.value.trim())) {
        errorMessage = 'Please enter a valid email address';
      }
      // Phone validation
      else if (field.type === 'tel' && field.value.trim() && !phoneRegex.test(field.value.trim())) {
        errorMessage = 'Please enter a valid phone number (10-20 digits)';
      }
      // Min length validation
      else if (field.hasAttribute('minlength') && field.value.trim().length < parseInt(field.getAttribute('minlength'))) {
        errorMessage = `Minimum ${field.getAttribute('minlength')} characters required`;
      }
      // Select validation
      else if (field.tagName === 'SELECT' && field.hasAttribute('required') && !field.value) {
        errorMessage = 'Please select an option';
      }

      // Display error if exists
      if (errorMessage) {
        if (errorSpan) {
          errorSpan.textContent = errorMessage;
          errorSpan.style.display = 'block';
        }
        field.style.borderColor = '#ff4444';
        return false;
      }

      return true;
    }

    /**
     * Validate all form fields
     */
    function validateForm() {
      let isValid = true;
      let firstInvalidField = null;

      // Get all form fields
      const fields = contactForm.querySelectorAll('input[required], select[required], textarea[required]');
      
      fields.forEach(function(field) {
        if (!validateField(field)) {
          isValid = false;
          if (!firstInvalidField) {
            firstInvalidField = field;
          }
        }
      });

      // Focus first invalid field
      if (firstInvalidField) {
        firstInvalidField.focus();
        firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      return isValid;
    }

    /**
     * Form submit handler
     */
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Clear all previous errors
      const errorSpans = contactForm.querySelectorAll('.error-message');
      errorSpans.forEach(function(span) {
        span.style.display = 'none';
        span.textContent = '';
      });

      // Validate form
      if (validateForm()) {
        // All validations passed - submit the form
        console.log('%c ✓ Contact form validation passed', 'color: #4CAF50;');
        
        // Note: Server-side validation in sendemail.php remains as final safeguard
        contactForm.submit();
      } else {
        console.log('%c ✗ Contact form validation failed', 'color: #ff4444;');
      }
    });

    /**
     * Real-time validation on blur
     */
    const formFields = contactForm.querySelectorAll('input, select, textarea');
    formFields.forEach(function(field) {
      field.addEventListener('blur', function() {
        if (field.value.trim()) {
          validateField(field);
        }
      });

      // Clear error on input
      field.addEventListener('input', function() {
        const errorSpan = field.parentElement.querySelector('.error-message');
        if (errorSpan && errorSpan.style.display === 'block') {
          errorSpan.style.display = 'none';
          field.style.borderColor = '';
        }
      });
    });

    console.log('%c ✓ Contact form validation initialized', 'color: #4CAF50;');
  })();

})(jQuery);





/**
 * Brote - Main JavaScript Entry Point
 * Modular Architecture with Dynamic Module Loading
 * 
 * @version 2.0.0
 * @date October 15, 2025
 * @license MIT
 */

(function ($) {
  "use strict";

  /**
   * Module Loader
   * Dynamically loads all JavaScript modules in the correct order
   */
  const BroteModuleLoader = {
    
    // Base path for modules
    basePath: 'assets/js/modules/',
    
    // Modules to load in specific order (CRITICAL - Do Not Change Order!)
    modules: [
      'polyfills.js',      // 1. jQuery plugin fallbacks (must be first)
      'utilities.js',      // 2. General helpers, preloader
      'sliders.js',        // 3. Swiper, Owl Carousel, Tiny Slider
      'navigation.js',     // 4. Menu, mobile nav, scroll handlers
      'animations.js',     // 5. WOW, counters, progress bars
      'forms.js',          // 6. Date pickers, time pickers, sliders
      'ui-components.js',  // 7. Accordions, tabs, popups, cursor
      'projects.js'        // 8. Isotope filtering, masonry layouts
    ],
    
    // Track loaded modules
    loadedModules: [],
    
    /**
     * Load a single script dynamically
     */
    loadScript: function(src) {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = false; // Maintain load order
        script.onload = () => {
          this.loadedModules.push(src);
          console.log(`%c ✓ Loaded: ${src}`, 'color: #4CAF50;');
          resolve();
        };
        script.onerror = () => {
          console.error(`%c ✗ Failed to load: ${src}`, 'color: #f44336;');
          reject(new Error(`Failed to load script: ${src}`));
        };
        document.head.appendChild(script);
      });
    },
    
    /**
     * Load all modules in sequence
     */
    loadAllModules: async function() {
      console.log('%c Brote v2.0 - Loading Modules...', 
        'color: #2196F3; font-weight: bold; font-size: 14px;');
      
      try {
        // Load each module in order
        for (const module of this.modules) {
          await this.loadScript(this.basePath + module);
        }
        
        console.log('%c All modules loaded successfully! ✓', 
          'color: #4CAF50; font-weight: bold; font-size: 14px;');
        
        // Initialize after all modules are loaded
        this.initialize();
        
      } catch (error) {
        console.error('%c Module loading failed:', 'color: #f44336; font-weight: bold;', error);
      }
    },
    
    /**
     * Initialize all modules after loading
     */
    initialize: function() {
  $(window).on("load", function () {
        
        console.log('%c Initializing Brote modules...', 'color: #2196F3;');

        // Initialize Sliders
        if (window.BroteSliders) {
          window.BroteSliders.thmSwiperInit();
          window.BroteSliders.thmOwlInit();
          window.BroteSliders.thmTinyInit();
          window.BroteSliders.thmVegasInit();
          console.log('%c ✓ Sliders initialized', 'color: #4CAF50;');
        }

        // Initialize Project Layouts
        if (window.BroteProjects) {
          window.BroteProjects.projectMasonaryLayout();
          console.log('%c ✓ Project layouts initialized', 'color: #4CAF50;');
        }

        console.log('%c Brote is ready! ✓', 
          'color: #4CAF50; font-weight: bold; font-size: 16px;');
      });
    }
  };
  
  // Start loading modules when DOM is ready
  $(document).ready(function() {
    BroteModuleLoader.loadAllModules();
  });
  
  // Export to window for debugging
  window.BroteLoader = BroteModuleLoader;

})(jQuery);

/**
 * Module Structure
 * ================
 * 
 * This file dynamically loads:
 * 
 * /assets/js/modules/
 *   ├── polyfills.js - jQuery plugin fallbacks
 *   ├── utilities.js - Helper functions, preloader
 *   ├── sliders.js - Swiper, Owl Carousel, Tiny Slider
 *   ├── navigation.js - Menu & navigation systems
 *   ├── animations.js - WOW, counters, progress bars
 *   ├── forms.js - Form elements & interactions
 *   ├── ui-components.js - Accordions, tabs, popups
 *   └── projects.js - Portfolio filtering & masonry
 * 
 * All modules are loaded asynchronously in the specified order
 * to ensure dependencies are met.
 */

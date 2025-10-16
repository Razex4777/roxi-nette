# Technology Stack

## Build System
- **Vite** - Modern build tool and development server
- **vite-plugin-html** - Enables component-based HTML architecture with EJS-style templating

## Core Technologies
- **HTML5** - Semantic markup
- **CSS3** - Custom stylesheets with dark theme
- **JavaScript** - Vanilla JS (ES5+) with jQuery
- **PHP** - Backend for contact form email functionality (assets/inc/sendemail.php)

## Frontend Libraries
- **jQuery 3.6.0** - DOM manipulation and event handling
- **Bootstrap** - Grid system and UI components
- **Font Awesome** - Icon library
- **Owl Carousel** - Carousel/slider functionality
- **Swiper** - Modern slider library
- **Animate.css** - CSS animations
- **WOW.js** - Scroll-triggered animations
- **Isotope** - Filtering and sorting
- **Magnific Popup** - Lightbox functionality
- **Jarallax** - Parallax scrolling effects
- **Odometer** - Animated number counters
- **Vegas** - Background slideshow

## Custom Assets
- **Brote Icons** - Custom icon font (assets/vendors/brote-icons/)
- **Reey Font** - Custom typography (assets/vendors/reey-font/)

## Common Commands

### Development
```bash
npm install          # Install dependencies
npm run dev          # Start dev server on http://localhost:3000 (auto-opens browser)
```

### Production
```bash
npm run build        # Build for production to dist/ directory
npm run preview      # Preview production build locally
```

## Development Server Configuration
- Port: 3000
- Auto-open browser: Enabled
- Hot Module Replacement: Enabled (overlay disabled to suppress sourcemap warnings)
- Sourcemaps: Disabled in production builds

## File Paths
- Assets served from `/assets/` directory
- Components loaded from `/components/` directory via Vite plugin
- Build output: `dist/` directory

# Project Structure

## Component-Based Architecture

This project uses a **modular component system** where `index.html` serves as the main orchestrator that includes HTML partials using EJS-style templating via Vite.

### Component Include Syntax
```html
<%- componentName %>
```

Components are injected at build time via `vite.config.js` configuration.

## Directory Organization

### `/components/` - HTML Partials (20 files)
Reusable HTML components organized by function:

**Core Structure:**
- `head.html` - Document head, meta tags, stylesheets, fonts
- `header.html` - Main navigation and logo
- `footer.html` - Site footer with links and newsletter
- `mobile-nav.html` - Mobile navigation drawer
- `preloader.html` - Loading animation overlay

**Content Sections:**
- `hero.html` - Hero slider (3 slides)
- `features.html` - Featured services (3 items)
- `welcome.html` - Company introduction
- `services.html` - Services grid (6 services)
- `counter.html` - Animated statistics
- `team.html` - Team member profiles (4 members)
- `testimonials.html` - Customer testimonials carousel
- `brand.html` - Partner logos slider
- `contact.html` - Contact form with validation
- `blog.html` - Blog posts carousel
- `map.html` - Google Maps embed
- `information.html` - Contact information bar

**UI Components:**
- `search-popup.html` - Search modal
- `scroll-to-top.html` - Scroll to top button
- `scripts.html` - JavaScript includes and initialization

### `/assets/` - Static Assets

**CSS** (`assets/css/`):
- `brote.css` - Main stylesheet
- `brote-dark.css` - Dark theme styles
- `brote-responsive.css` - Responsive design

**JavaScript** (`assets/js/`):
- `brote.js` - Main JavaScript coordinating all functionality
- `modules/` - Modular JS components (if any)

**Images** (`assets/images/`):
Organized by category:
- `backgrounds/` - Section backgrounds
- `blog/` - Blog post images
- `brand/` - Client/partner logos
- `favicons/` - Favicon files
- `home-showcase/` - Homepage images
- `icon/` - Icon images
- `resources/` - General resources
- `shapes/` - Decorative SVG/PNG shapes
- `team/` - Team member photos
- `testimonial/` - Customer photos
- `loader.png` - Loading animation

**Vendors** (`assets/vendors/`):
Third-party libraries (jQuery, Bootstrap, Font Awesome, Owl Carousel, Swiper, etc.)

**Includes** (`assets/inc/`):
- `sendemail.php` - Contact form email handler

### `/docs/` - Documentation
- `project_structure.md` - Architecture documentation
- `changelog.md` - Change history

### `/backup/` - Backups
Original files before modularization and unused assets

### Root Files
- `index.html` - Main page orchestrator
- `vite.config.js` - Vite configuration with component injection
- `package.json` - npm dependencies and scripts

## Navigation Structure

Single-page with anchor-based navigation:
- Home (`#home`)
- Services (`#services`)
- Team (`#team`)
- Testimonials (`#testimonials`)
- Contact (`#contact`)

Smooth scroll behavior between sections.

## Component Development Guidelines

1. **Keep components focused** - Each component should handle one section/feature
2. **Use semantic HTML** - Proper HTML5 elements (header, nav, section, footer, etc.)
3. **Maintain consistent class naming** - Follow existing BEM-like conventions (e.g., `main-header__top-social-box`)
4. **Test component isolation** - Components should work independently
5. **Update vite.config.js** - When adding new components, register them in the inject.data object

## Asset Path Conventions

- Images: `/assets/images/{category}/{filename}`
- CSS: `/assets/css/{filename}.css`
- JS: `/assets/js/{filename}.js`
- Vendors: `/assets/vendors/{library-name}/`
- All paths relative to project root

## Hot Reload Behavior

Vite automatically refreshes the browser when:
- Any component file in `/components/` is modified
- CSS files in `/assets/css/` are updated
- JavaScript files in `/assets/js/` are changed
- `index.html` is edited

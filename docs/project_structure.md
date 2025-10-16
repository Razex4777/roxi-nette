# Brote Cleaning Services - Project Structure Documentation (Dark Theme Single Page)

## 📁 Project Overview
This is a minimalist single-page dark theme website for Brote Cleaning Services. The project features a single homepage with all essential sections (services, team, testimonials, contact) on one page, using vanilla HTML, CSS, and JavaScript with curated vendor libraries.

## 🏗️ Directory Structure

### 📁 Root Level Files
- `index.html` - **Modular single dark-themed homepage** (orchestrates component includes)
- `backup/` - Backup folder containing original pre-modularization index.html

### 📁 components/
**Modular HTML component architecture** - 20 reusable HTML partials for clean separation of concerns:

**Core Structure:**
- `head.html` - HTML head with meta tags, stylesheets, Google Fonts integration
- `preloader.html` - Page loading animation overlay
- `header.html` - Main header with navigation menu and logo
- `mobile-nav.html` - Responsive mobile navigation drawer
- `footer.html` - Site footer with company info, links, newsletter signup

**Content Sections:**
- `hero.html` - Hero slider section with 3 slides and dark theme
- `features.html` - Featured services showcase (3 key services)
- `welcome.html` - Company introduction and about section
- `services.html` - Main services grid displaying 6 service types
- `counter.html` - Statistics counter section with animated numbers
- `team.html` - Team members profiles section (4 team members)
- `testimonials.html` - Customer testimonials carousel
- `brand.html` - Partner brands/logos slider
- `contact.html` - Contact form with validation
- `blog.html` - Latest blog posts carousel
- `map.html` - Google Maps location embed
- `information.html` - Contact information bar

**UI Components:**
- `search-popup.html` - Search functionality modal
- `scroll-to-top.html` - Scroll to top button with smooth scrolling
- `scripts.html` - Centralized JavaScript includes and initialization code

**Benefits of Modularization:**
- ✅ Improved maintainability - edit individual components without touching the main file
- ✅ Better code organization - logical separation of page sections
- ✅ Easier collaboration - multiple developers can work on different components
- ✅ Reusability - components can be reused or duplicated easily
- ✅ Simplified debugging - isolate issues to specific component files
- ✅ Version control friendly - smaller, focused file changes

### 📁 assets/
Main assets directory containing stylesheets, scripts, images, and vendor libraries.

#### 📁 assets/css/
- `brote.css` - Main stylesheet
- `brote-dark.css` - Dark theme styles
- `brote-responsive.css` - Responsive design styles

#### 📁 assets/js/
- `brote.js` - Main JavaScript file coordinating all functionality

#### 📁 assets/images/
Curated image library organized by category:
- `backgrounds/` - Background images for various sections
- `blog/` - Blog post images (19 images)
- `brand/` - Brand/client logos (5 images)
- `favicons/` - Favicon files (7 files)
- `home-showcase/` - Homepage showcase images (4 images)
- `icon/` - Icon images (5 images)
- `loader.png` - Loading animation
- `resources/` - Resource images (19 files: 12 JPG + 7 PNG)
- `shapes/` - Decorative shape graphics (66 PNG files)
- `team/` - Team member photos (11 images)
- `testimonial/` - Customer testimonial images (6 images)

#### 📁 assets/inc/
- `sendemail.php` - Email sending functionality for contact form

#### 📁 assets/vendors/
Essential third-party libraries required by the page:
- `animate/` - Animation library
- `bootstrap/` - Bootstrap framework
- `bootstrap-select/` - Bootstrap select component
- `brote-icons/` - Custom icon font
- `bxslider/` - jQuery slider plugin
- `circleType/` - Text circle animation
- `countdown/` - Countdown timer
- `fontawesome/` - Font Awesome icons
- `isotope/` - Filtering and sorting plugin
- `jarallax/` - Parallax scrolling
- `jquery/` - jQuery library (3.6.0)
- `jquery-magnific-popup/` - Lightbox popup
- `jquery-ui/` - jQuery UI components
- `nouislider/` - Range slider
- `odometer/` - Number counter animation
- `owl-carousel/` - Carousel/slider plugin
- `reey-font/` - Custom Reey font
- `swiper/` - Modern slider library
- `timepicker/` - Time picker component
- `tiny-slider/` - Lightweight slider
- `vegas/` - Background slideshow
- `wnumb/` - Number formatting
- `wow/` - Animation on scroll

### 📁 docs/
Project documentation:
- `project_structure.md` - Current architecture documentation (this file)
- `changelog.md` - Historical change log

### 📁 Development Configuration
- `package.json` - npm project configuration with development scripts
- `vite.config.js` - Vite configuration with HTML includes plugin and sourcemap suppression
- `.gitignore` - Git ignore rules

## 🏛️ Architecture Notes

### Technology Stack
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES5+)
- **Build Tool**: Vite with `vite-plugin-html-include` for component includes
- **Backend**: PHP (minimal, only for email sending)
- **Libraries**: jQuery ecosystem, Bootstrap, curated animation and UI plugins
- **Fonts**: Custom Reey font, Font Awesome, Google Fonts (DM Sans)

### Component-Based Architecture
The project uses a **modular component system** with Vite's HTML include functionality:
- **Main File**: `index.html` serves as the orchestrator, including component partials
- **Include Syntax**: `<include src="components/header.html" />` for component inclusion
- **Build Process**: Vite automatically inlines all components during build
- **Development**: Hot reload works seamlessly across all component files
- **Organization**: Components grouped by type (structure, content, UI)

### Design System
- **Theme**: Dark theme only with responsive variants
- **Layout**: Single-page with smooth scroll navigation
- **Components**: Hero slider, carousels, forms, animations, parallax effects
- **Responsive**: Mobile-first approach with dedicated responsive CSS

### Page Structure
**Single page architecture** (`index.html`) composed of modular components:

1. **Document Structure** (via `head.html`)
   - Meta tags, SEO optimization
   - Stylesheet includes (theme, responsive, vendors)
   - Google Fonts integration

2. **Loading Experience** (via `preloader.html`)
   - Animated preloader overlay

3. **Navigation** (via `header.html` + `mobile-nav.html`)
   - Logo and brand identity
   - Anchor-based navigation menu: Home, Services, Team, Testimonials, Contact
   - Responsive mobile navigation drawer

4. **Content Sections** (modular components):
   - **Hero Slider** (`hero.html`) - Three-slide carousel with dark theme
   - **Features** (`features.html`) - Three highlighted services
   - **Welcome** (`welcome.html`) - Company introduction
   - **Services** (`services.html`) - Six service types grid
   - **Counter** (`counter.html`) - Animated statistics
   - **Team** (`team.html`) - Four team member profiles
   - **Testimonials** (`testimonials.html`) - Customer feedback carousel
   - **Brand** (`brand.html`) - Partner logos slider
   - **Contact** (`contact.html`) - Contact form with validation
   - **Blog** (`blog.html`) - Latest posts carousel
   - **Map** (`map.html`) - Google Maps embed
   - **Information** (`information.html`) - Contact details bar

5. **UI Elements** (via component partials):
   - Search popup (`search-popup.html`)
   - Scroll to top button (`scroll-to-top.html`)

6. **Footer** (via `footer.html`)
   - Company information
   - Quick links
   - Newsletter signup

7. **Scripts** (via `scripts.html`)
   - Vendor library includes (jQuery, Bootstrap, etc.)
   - Main theme JavaScript (`brote.js`)
   - JavaScript initialization code

### Navigation
- **Menu**: Simplified to anchor links: Home, Services, Team, Testimonials, Contact
- **Behavior**: Smooth scroll to sections within the same page
- **Mobile**: Responsive mobile navigation with hamburger menu

### Asset Organization
- **Images**: Categorized by usage (backgrounds, blog, team, etc.)
- **CSS**: Modular stylesheets for dark theme and responsive design
- **JS**: Single main script file coordinating all functionality
- **Vendors**: Only essential libraries for the single page

## 🔧 Configuration & Setup

### Development Setup
- Vite development server for modern development workflow
- PHP support needed only for contact form functionality
- All assets served from `/assets/` directory
- Sourcemap warnings suppressed via custom Vite plugin

### Vite Configuration Highlights
- **HTML Includes**: `vite-plugin-html-include` enables component-based architecture
- **Component Syntax**: `<include src="components/filename.html" />` for including partials
- **HMR Overlay**: Disabled (`hmr.overlay: false`) to suppress sourcemap warnings
- **Build Sourcemaps**: Disabled in production (`build.sourcemap: false`)
- **Port**: Development server runs on port 3000
- **Auto-open**: Browser automatically opens on `npm run dev`
- **Hot Reload**: All component files trigger automatic browser refresh on save

## 💻 Development Environment

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- PHP environment (optional, only for contact form)

### Getting Started
1. **Install dependencies**: `npm install`
2. **Start development server**: `npm run dev`
3. **Open browser**: Navigate to `http://localhost:3000`

### Available Scripts
- `npm run dev` - Start Vite development server with hot reload
- `npm run build` - Build for production to `dist/` directory
- `npm run preview` - Preview production build locally

### Version Control
- **Git Repository**: Initialized with main branch as default
- **Documentation**: All changes tracked in `docs/changelog.md`
- **Project Structure**: Maintained in `docs/project_structure.md`

## 🎯 Development Workflow

### Working with Components
1. **Editing Components**: Modify individual component files in `components/` directory
2. **Live Preview**: Changes automatically refresh in browser via Vite HMR
3. **Main Orchestrator**: `index.html` includes all components using `<include>` tags
4. **Adding Components**: Create new `.html` file in `components/`, then include in `index.html`
5. **Component Order**: Order in `index.html` determines rendering sequence

### Best Practices
- ✅ Keep components focused and single-purpose
- ✅ Use semantic HTML within components
- ✅ Maintain consistent indentation and formatting
- ✅ Test after each component modification
- ✅ Document significant changes in `changelog.md`
- ✅ Backup before major restructuring

### Debugging Tips
- Check browser console for JavaScript errors
- Verify all component paths in `index.html` are correct
- Ensure closing tags match in component partials
- Use browser DevTools to inspect rendered HTML
- Check network tab for 404s on missing assets

This project represents a **modular, component-based single-page dark theme website** for a cleaning services business with clean code organization, improved maintainability, and optimized performance.
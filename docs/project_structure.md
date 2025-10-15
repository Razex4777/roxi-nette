# Brote Cleaning Services - Project Structure Documentation

## 📁 Project Overview
This is a static HTML website for Brote Cleaning Services, featuring multiple service pages, portfolio, team information, and contact forms. The project uses vanilla HTML, CSS, and JavaScript with various vendor libraries.

## 🏗️ Directory Structure

### 📁 Root Level Files
- `index.html` - Main homepage
- `index-boxed.html` - Boxed layout homepage variant
- `index-dark.html` - Dark theme homepage variant
- `index-one-page.html` - Single page homepage variant
- `index2.html`, `index2-one-page.html` - Alternative homepage designs
- `index3.html`, `index3-one-page.html` - Third homepage variant
- `about.html` - About page
- `404.html` - Error page
- `contact-page-1.html`, `contact-page-2.html` - Contact page variants

### 📁 Service Pages
- `services-page-1.html`, `services-page-2.html`, `services-page-3.html` - Main service listings
- `services-carousel-page.html` - Services with carousel layout
- `kitchen-cleaning.html` - Kitchen cleaning service page
- `laundry-services.html` - Laundry services page
- `office-cleaning.html` - Office cleaning service page
- `plumbing-services.html` - Plumbing services page
- `toilet-cleaning.html` - Toilet cleaning service page
- `window-cleaning.html` - Window cleaning service page

### 📁 Content Pages
- `blog.html`, `blog-sidebar.html`, `blog-carousel.html` - Blog listing pages
- `blog-details.html` - Individual blog post page
- `portfolio.html`, `portfolio-carousel.html` - Portfolio/gallery pages
- `portfolio-details.html` - Individual portfolio item page
- `team.html`, `team-carousel.html` - Team member pages
- `team-details.html` - Individual team member page
- `gallery.html`, `gallery-carousel.html` - Image gallery pages
- `testimonial-page.html`, `testimonial-carousel-page.html` - Customer testimonials
- `faq.html` - Frequently asked questions page

### 📁 assets/
Main assets directory containing all stylesheets, scripts, images, and vendor libraries.

#### 📁 assets/css/
- `brote.css` - Main stylesheet
- `brote-dark.css` - Dark theme styles
- `brote-light.css` - Light theme styles
- `brote-responsive.css` - Responsive design styles

#### 📁 assets/js/
- `brote.js` - Main JavaScript file

#### 📁 assets/images/
Comprehensive image library organized by category:
- `backgrounds/` - Background images for various sections
- `blog/` - Blog post images (19 images)
- `brand/` - Brand/client logos (5 images)
- `dark/` - Dark theme assets (6 images)
- `favicons/` - Favicon files (7 files)
- `gallery/` - Gallery images (6 images)
- `home-showcase/` - Homepage showcase images (4 images)
- `icon/` - Icon images (5 images)
- `loader.png` - Loading animation
- `project/` - Project/portfolio images (18 images)
- `resources/` - Resource images (19 files: 12 JPG + 7 PNG)
- `services/` - Service-related images (17 images)
- `shapes/` - Decorative shape graphics (66 PNG files)
- `team/` - Team member photos (11 images)
- `testimonial/` - Customer testimonial images (6 images)

#### 📁 assets/inc/
- `sendemail.php` - Email sending functionality for contact forms

### 📁 Development Configuration
- `package.json` - npm project configuration with development scripts
- `vite.config.js` - Vite configuration for development server and build process

#### 📁 assets/vendors/
Third-party libraries and frameworks:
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
- `jquery/` - jQuery library
- `jquery-*` - Various jQuery plugins (ajaxchimp, appear, circle-progress, magnific-popup, migrate, ui, validate)
- `nouislider/` - Range slider
- `odometer/` - Number counter animation
- `owl-carousel/` - Carousel/slider plugin
- `reey-font/`, `the-sayinistic-font/` - Custom fonts
- `swiper/` - Modern slider library
- `timepicker/` - Time picker component
- `tiny-slider/` - Lightweight slider
- `typed-2.0.11/` - Typing animation
- `vegas/` - Background slideshow
- `wnumb/` - Number formatting
- `wow/` - Animation on scroll

### 📁 documentation/
Standalone documentation website with its own assets:
- `index.html` - Documentation homepage
- `css/`, `js/`, `fonts/`, `images/` - Documentation-specific assets

### 📁 icons/
Custom icon set:
- `demo.html` - Icon demo page
- `demo-files/` - Demo CSS and JS
- `fonts/` - Icomoon font files
- `style.css` - Icon styles
- `Read Me.txt`, `selection.json` - Icon metadata

## 🏛️ Architecture Notes

### Technology Stack
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES5+)
- **Backend**: PHP (minimal, only for email sending)
- **Libraries**: jQuery ecosystem, Bootstrap, various animation and UI plugins
- **Fonts**: Custom fonts (Reey, The Sayinistic), Font Awesome, Google Fonts implied

### Design System
- **Themes**: Light, Dark, and responsive variants
- **Layout**: Multiple homepage layouts (standard, boxed, one-page variants)
- **Components**: Carousel, modal, forms, animations, parallax effects
- **Responsive**: Mobile-first approach with dedicated responsive CSS

### Content Structure
- **Services**: 6 main service types with dedicated pages
- **Portfolio**: Image gallery with carousel and detail views
- **Blog**: Multi-layout blog system (standard, sidebar, carousel)
- **Team**: Team member profiles with detail pages
- **Testimonials**: Customer feedback with carousel display

### Asset Organization
- **Images**: Categorized by usage (backgrounds, blog, team, etc.)
- **CSS**: Modular stylesheets for themes and responsive design
- **JS**: Single main script file coordinating all functionality
- **Vendors**: Organized third-party libraries for easy maintenance

## 🔧 Configuration & Setup

### Development Setup
- Static file hosting (no build process required)
- PHP support needed only for contact form functionality
- All assets served from `/assets/` directory

### File Naming Convention
- Kebab-case for HTML files (e.g., `kitchen-cleaning.html`)
- Descriptive names indicating content and layout variants
- Consistent numbering for related variants (index2.html, index3.html)

This project represents a comprehensive static website for a cleaning services business with extensive visual content and interactive features.

## 💻 Development Environment

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Getting Started
1. **Clone the repository** (if not already done)
2. **Install dependencies**: `npm install`
3. **Start development server**: `npm run dev`
4. **Open browser**: Navigate to `http://localhost:3000`

### Available Scripts
- `npm run dev` - Start Vite development server with hot reload
- `npm run build` - Build for production to `dist/` directory
- `npm run preview` - Preview production build locally

### Development Setup
- **Vite Configuration**: Configured for static HTML development with auto-open browser
- **Port**: Development server runs on port 3000
- **Hot Reload**: Automatic browser refresh on file changes
- **Build Output**: Production files generated in `dist/` directory

### Version Control
- **Git Repository**: Initialized with main branch as default
- **Documentation**: All changes tracked in `docs/changelog.md`
- **Project Structure**: Maintained in `docs/project_structure.md`

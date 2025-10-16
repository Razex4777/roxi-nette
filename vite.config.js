import { defineConfig } from 'vite'
import { createHtmlPlugin } from 'vite-plugin-html'
import fs from 'fs'
import path from 'path'

const componentData = {
  head: fs.readFileSync(path.resolve(__dirname, 'components/head.html'), 'utf-8'),
  preloader: fs.readFileSync(path.resolve(__dirname, 'components/preloader.html'), 'utf-8'),
  header: fs.readFileSync(path.resolve(__dirname, 'components/header.html'), 'utf-8'),
  hero: fs.readFileSync(path.resolve(__dirname, 'components/hero.html'), 'utf-8'),
  features: fs.readFileSync(path.resolve(__dirname, 'components/features.html'), 'utf-8'),
  welcome: fs.readFileSync(path.resolve(__dirname, 'components/welcome.html'), 'utf-8'),
  services: fs.readFileSync(path.resolve(__dirname, 'components/services.html'), 'utf-8'),
  counter: fs.readFileSync(path.resolve(__dirname, 'components/counter.html'), 'utf-8'),
  team: fs.readFileSync(path.resolve(__dirname, 'components/team.html'), 'utf-8'),
  testimonials: fs.readFileSync(path.resolve(__dirname, 'components/testimonials.html'), 'utf-8'),
  brand: fs.readFileSync(path.resolve(__dirname, 'components/brand.html'), 'utf-8'),
  contact: fs.readFileSync(path.resolve(__dirname, 'components/contact.html'), 'utf-8'),
  blog: fs.readFileSync(path.resolve(__dirname, 'components/blog.html'), 'utf-8'),
  map: fs.readFileSync(path.resolve(__dirname, 'components/map.html'), 'utf-8'),
  information: fs.readFileSync(path.resolve(__dirname, 'components/information.html'), 'utf-8'),
  footer: fs.readFileSync(path.resolve(__dirname, 'components/footer.html'), 'utf-8'),
  mobileNav: fs.readFileSync(path.resolve(__dirname, 'components/mobile-nav.html'), 'utf-8'),
  searchPopup: fs.readFileSync(path.resolve(__dirname, 'components/search-popup.html'), 'utf-8'),
  scrollToTop: fs.readFileSync(path.resolve(__dirname, 'components/scroll-to-top.html'), 'utf-8'),
  scripts: fs.readFileSync(path.resolve(__dirname, 'components/scripts.html'), 'utf-8'),
}

export default defineConfig({
  plugins: [
    createHtmlPlugin({
      minify: false,
      pages: [
        {
          entry: 'index.html',
          filename: 'index.html',
          template: 'index.html',
          injectOptions: {
            data: componentData
          }
        },
        {
          entry: 'blog.html',
          filename: 'blog.html',
          template: 'blog.html',
          injectOptions: {
            data: componentData
          }
        },
        {
          entry: 'blog-post-1.html',
          filename: 'blog-post-1.html',
          template: 'blog-post-1.html',
          injectOptions: {
            data: componentData
          }
        },
        {
          entry: 'blog-post-2.html',
          filename: 'blog-post-2.html',
          template: 'blog-post-2.html',
          injectOptions: {
            data: componentData
          }
        },
        {
          entry: 'blog-post-3.html',
          filename: 'blog-post-3.html',
          template: 'blog-post-3.html',
          injectOptions: {
            data: componentData
          }
        }
      ]
    }),
  ],
  server: {
    host: true,
    port: 3000,
    open: true,
    hmr: {
      overlay: false
    },
    fs: {
      strict: false
    }
  },
  logLevel: 'error',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        blog: 'blog.html',
        blogPost1: 'blog-post-1.html',
        blogPost2: 'blog-post-2.html',
        blogPost3: 'blog-post-3.html'
      }
    }
  }
})

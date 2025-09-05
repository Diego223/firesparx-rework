# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Nuxt 3 portfolio website** for Diego Crespo, built with Vue 3, TypeScript, and Tailwind CSS. It's a single-page application showcasing personal projects, skills, and experience with modern web technologies.

## Core Technologies

- **Framework**: Nuxt 3 (Vue 3 + TypeScript)
- **UI Library**: Nuxt UI (component library)
- **Styling**: Tailwind CSS with custom theme
- **Package Manager**: Yarn (as specified in package.json)
- **Additional Modules**: 
  - `@nuxt/image` for optimized images
  - `@nuxt/icon` for icons
  - `@nuxt/fonts` for font optimization
  - `@nuxtjs/color-mode` for theme switching
  - `@emailjs/browser` for contact form

## Common Commands

**IMPORTANT: Never run `yarn run` or any yarn scripts automatically - user has explicitly forbidden this**

From package.json, the available scripts are:
- `yarn dev` - Start development server
- `yarn build` - Build for production  
- `yarn generate` - Generate static site
- `yarn preview` - Preview production build
- `yarn postinstall` - Prepare Nuxt (runs automatically)

## Project Structure & Architecture

### Single Page Architecture
- **app.vue**: Root component with NuxtLayout/NuxtPage
- **pages/index.vue**: Main page that orchestrates all sections with language management
- **layouts/default.vue**: Layout with fixed navbar and main content area

### Component Organization
All components are in `/components/` and follow a section-based pattern:
- `NavBar.vue` - Fixed navigation with smooth scrolling, theme toggle, and active section detection
- `HeroSection.vue` - Landing section with parallax effects and animations
- `AboutSection.vue` - About/bio section
- `SkillsSection.vue` - Technical skills showcase
- `ProjectsSection.vue` - Project portfolio
- `ExperienceSection.vue` - Work experience
- `ContactSection.vue` - Contact form using EmailJS

### State Management Patterns
- **Language State**: Managed in `pages/index.vue` using localStorage with reactive updates
- **Theme State**: Handled by individual components (NavBar) with localStorage persistence
- **Navigation State**: Active section tracking with scroll listeners and throttling

### Styling System
- **Custom Theme**: Defined in `public/assets/css/main.css` with custom color variables
- **Color Scheme**: Tech-inspired palette (tech, electric, mystic, energy colors) with dark mode support
- **Animations**: Extensive CSS animations for parallax, floating elements, and interactions

## Key Technical Patterns

### Language System
Components receive `lang` prop from parent, with bilingual support (Spanish/English). Language changes propagate via localStorage and reactive watchers.

### Smooth Scrolling Navigation
NavBar implements:
- Active section detection with throttled scroll listeners
- Smooth scrolling to sections with offset calculations
- Mobile responsive menu with state management

### Performance Optimizations  
- Throttled scroll event handlers (100ms)
- Will-change CSS properties for animations
- Passive scroll listeners
- Proper cleanup in component unmounting

### EmailJS Integration
Contact form uses EmailJS with environment variables:
- `NUXT_EMAILJS_SERVICE_ID`
- `NUXT_EMAILJS_TEMPLATE_ID` 
- `NUXT_EMAILJS_PUBLIC_KEY`
- `NUXT_CONTACT_EMAIL`

## Development Notes

- **No TypeScript strict mode** - Components use basic TypeScript without strict type checking
- **Custom CSS animations** - Heavy use of keyframe animations for visual effects
- **Nuxt UI components** - Consistent use of UButton, UIcon throughout
- **Mobile-first responsive** - Extensive responsive design with mobile menu
- **Dark mode support** - Complete theme system with automatic/manual toggle

## Environment Configuration
Runtime config in `nuxt.config.ts` handles EmailJS credentials and other environment variables accessible via `useRuntimeConfig()`.
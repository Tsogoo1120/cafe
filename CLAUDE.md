# CLAUDE.md - AI Assistant Development Guide

## Project Overview

**Raccoon City Coffee** is a modern, responsive React-based web application for a specialty coffee shop. The application features a clean, minimal design showcasing the cafe's coffee offerings, location, booking system, wholesale options, and company information.

**Location:** Ayud Tower, 1-р давхар

## Tech Stack

### Core Technologies
- **React** 18.2.0 - UI framework
- **React Router DOM** 6.20.1 - Client-side routing
- **Vite** 5.2.0 - Build tool and dev server
- **Tailwind CSS** 3.4.1 - Utility-first CSS framework
- **Framer Motion** 12.23.24 - Animation library
- **Lucide React** 0.553.0 - Icon library

### Development Tools
- **ESLint** - Linting with React and Prettier plugins
- **Prettier** - Code formatting
- **PostCSS** - CSS processing with Autoprefixer

## Project Structure

```
/home/user/cafe/
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── src/
    ├── main.jsx           # Application entry point
    ├── index.css          # Global styles
    ├── app/
    │   ├── App.jsx        # Root layout component
    │   └── routes.jsx     # Route definitions
    ├── pages/
    │   ├── Home/          # Home page with sections
    │   ├── Menu/          # Coffee menu
    │   ├── Booking/       # Table booking
    │   ├── Wholesale/     # Wholesale information
    │   ├── About/         # About page
    │   ├── Contact/       # Contact information
    │   └── Admin/         # Admin dashboard
    ├── components/
    │   ├── layout/        # Layout components (Header, Footer, Container)
    │   ├── ui/            # Reusable UI components (Button)
    │   └── primitives/    # Base primitive components
    ├── sections/          # Page sections (Hero, FeaturedProducts, etc.)
    ├── context/           # React Context providers
    │   ├── CartContext.jsx    # Shopping cart state
    │   └── UIContext.jsx      # UI state (dialogs, drawers)
    ├── data/
    │   └── coffeeProducts.js  # Coffee product data
    └── config/
        └── site.js        # Site configuration and constants
```

## Development Workflows

### Setup and Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

### Development Server
- Runs on Vite's default port (usually http://localhost:5173)
- Hot module replacement (HMR) enabled
- Fast refresh for React components

## Key Architecture Patterns

### 1. Application Entry Point (src/main.jsx:1)

The application is initialized with nested context providers:

```jsx
<UIProvider>
  <CartProvider>
    <RouterProvider router={router} />
  </CartProvider>
</UIProvider>
```

**Order matters:** UIProvider wraps CartProvider to ensure UI state is available throughout the app.

### 2. Routing Architecture (src/app/routes.jsx:1)

Uses React Router v6's `createBrowserRouter` with a single root route:

```
/ (App layout)
├── / (Home - index route)
├── /menu
├── /booking
├── /wholesale
├── /about
├── /contact
└── /admin
```

All routes share the same layout (Header + content + Footer) via the `<Outlet />` component in App.jsx.

### 3. Layout Pattern (src/app/App.jsx:1)

The App component provides consistent layout:
- Fixed header at the top
- Flexible main content area
- Footer at the bottom
- Uses Tailwind's flexbox utilities for layout

### 4. State Management

#### Cart Context (src/context/CartContext.jsx:1)
- Manages shopping cart items
- Provides `add(item)` and `remove(id)` methods
- Access via `useCart()` hook

#### UI Context (src/context/UIContext.jsx:1)
- Manages global UI state (dialogs, drawers)
- Provides `dialogOpen`, `setDialogOpen`, `drawerOpen`, `setDrawerOpen`
- Access via `useUI()` hook

### 5. Component Organization

#### Pages (src/pages/)
- Feature-level components representing full pages
- Composed of sections and components
- Example: Home.jsx imports and renders multiple sections

#### Sections (src/sections/)
- Reusable page sections (Hero, FeaturedProducts, Story, etc.)
- Self-contained units of functionality
- Can be composed into different pages

#### Layout Components (src/components/layout/)
- Structural components (Header, Footer, Container)
- Used across all pages

#### UI Components (src/components/ui/)
- Reusable UI elements (Button, etc.)
- Accept props for variants and customization

## Styling Conventions

### Tailwind CSS Configuration (tailwind.config.js:1)

```javascript
content: ['./index.html', './src/**/*.{js,jsx}']
```

Custom configuration:
- Centered containers with 1rem padding
- Extensible theme via `extend.fontFamily`

### Component Styling Patterns

1. **Utility-first approach:** Use Tailwind utilities directly in className
2. **Conditional classes:** Template literals for dynamic styling
3. **Framer Motion:** Wrap interactive elements for animations

Example from Button component (src/components/ui/Button.jsx:1):
```jsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
/>
```

### Animation Patterns (Header example - src/components/layout/Header.jsx:1)

```jsx
<motion.header
  initial={{ y: -100 }}
  animate={{ y: 0 }}
  className={`transition-all duration-300 ${scrolled ? '...' : '...'}`}
/>
```

- Use `motion.*` components from framer-motion
- Combine with Tailwind transitions for smooth UX
- Scroll-based effects using React state

## Configuration Files

### Site Configuration (src/config/site.js:1)

Central location for site-wide constants:
- `brand`: "Raccoon City Coffee"
- `location`: "Ayud Tower, 1-р давхар"
- `menuLinks`: Navigation structure
- `socials`: Social media links (Facebook, Instagram, X)

**Convention:** Import and use `site` object rather than hardcoding values.

### Coffee Products Data (src/data/coffeeProducts.js:1)

Two main exports:
- `featuredCoffees`: Array of coffee products with pricing
- `coffeeCollections`: Coffee collection categories

**Product Schema:**
```javascript
{
  id: number,
  name: string,
  origin: string,
  notes: string,
  price: string,
  image: string,
  featured: boolean
}
```

## Code Conventions

### File Naming
- Components: PascalCase (e.g., `Header.jsx`, `FeaturedProducts.jsx`)
- Utilities/config: camelCase (e.g., `site.js`, `coffeeProducts.js`)
- Component folders: PascalCase matching the component name

### Import Organization
1. External dependencies (React, third-party libraries)
2. Internal utilities, contexts, configs
3. Components
4. Styles (if applicable)

Example from Header.jsx (src/components/layout/Header.jsx:1):
```javascript
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { site } from '../../config/site';
```

### Component Structure
1. Imports
2. Component definition with destructured props
3. Hooks (useState, useEffect, etc.)
4. Helper functions
5. Return JSX

### Prop Patterns
- Destructure props with defaults
- Use `...props` spread for flexibility
- TypeScript is NOT used; rely on prop defaults

## AI Assistant Guidelines

### When Working on This Codebase

1. **Preserve Existing Patterns**
   - Follow the established component structure
   - Use existing context providers rather than adding new state management
   - Match the styling approach (Tailwind utilities + Framer Motion)

2. **Component Creation**
   - Place components in appropriate directories (pages/, sections/, components/)
   - Use functional components with hooks
   - Include Framer Motion animations for interactive elements
   - Follow the established prop destructuring pattern

3. **Routing Changes**
   - Update `src/app/routes.jsx` for new routes
   - Add navigation links in `src/config/site.js` menuLinks array
   - Ensure Header.jsx will automatically render new menu items

4. **Data Management**
   - Add new data to appropriate files in `src/data/`
   - Use context for global state (extend existing contexts or create new ones if needed)
   - Keep data separate from components

5. **Styling Guidelines**
   - Use Tailwind utilities first
   - Create custom classes only when necessary
   - Maintain the minimal, clean aesthetic
   - Test responsive behavior (mobile-first approach)

6. **Animation Guidelines**
   - Use Framer Motion for all animations
   - Keep animations subtle (scale: 1.02, not 1.5)
   - Combine motion components with Tailwind transitions
   - Use initial/animate props for entrance animations

7. **Testing Approach**
   - Run `npm run dev` to test changes locally
   - Test all routes after routing changes
   - Verify responsive design at different breakpoints
   - Check console for errors/warnings

8. **Code Quality**
   - Run `npm run lint` before committing
   - Run `npm run format` to ensure consistent formatting
   - Follow existing naming conventions
   - Keep components small and focused

### Common Tasks

#### Adding a New Page
1. Create component in `src/pages/PageName/PageName.jsx`
2. Import and add route in `src/app/routes.jsx`
3. Add to menuLinks in `src/config/site.js` (if needed in navigation)
4. Compose from existing sections or create new ones

#### Adding a New Section
1. Create in `src/sections/SectionName.jsx`
2. Import and use in relevant page components
3. Follow existing patterns (use Container for consistent spacing)

#### Adding a New UI Component
1. Create in `src/components/ui/ComponentName.jsx`
2. Use Framer Motion for interactivity
3. Support variant and size props for flexibility
4. Export default

#### Modifying Product Data
1. Edit `src/data/coffeeProducts.js`
2. Maintain the existing schema
3. Update images (currently using placeholder API)

#### Styling Changes
1. Prefer Tailwind utilities over custom CSS
2. Update `tailwind.config.js` for theme-level changes
3. Use CSS-in-JS or index.css only for truly global styles

### Anti-Patterns to Avoid

- Don't mix styling approaches (stick to Tailwind)
- Don't create inline styles unless absolutely necessary
- Don't bypass the router (use Link, not anchor tags for internal navigation)
- Don't hardcode site information (use `src/config/site.js`)
- Don't create deeply nested component hierarchies
- Don't skip using context for shared state
- Don't add heavy dependencies without consideration

## Git Workflow

### Branch Strategy
- Development happens on feature branches with `claude/` prefix
- Current development branch: `claude/claude-md-mi0d4xmfshqsg9u0-01TMZjvrpQD76QuMzzQUsrmR`

### Commit Guidelines
- Write clear, descriptive commit messages
- Reference the feature or fix being implemented
- Use conventional commit format when possible

### Push Strategy
```bash
git push -u origin <branch-name>
```
- Always push to the designated feature branch
- Include the `-u` flag for tracking

## Environment Notes

- **Node.js**: Required (version compatible with React 18 and Vite 5)
- **Package Manager**: npm (lock file present)
- **Port**: Default Vite port (5173) or as configured
- **Browser Support**: Modern browsers (ES6+ support required)

## Future Considerations

When extending this application, consider:

1. **Image Management**: Replace placeholder images with real assets
2. **Backend Integration**: Add API layer for dynamic content
3. **Authentication**: Implement for admin routes
4. **Form Handling**: Add validation for booking and contact forms
5. **SEO**: Add meta tags, Open Graph, structured data
6. **Testing**: Add unit tests (Jest/Vitest) and E2E tests (Playwright/Cypress)
7. **Accessibility**: Audit and improve ARIA labels, keyboard navigation
8. **Performance**: Optimize images, implement lazy loading
9. **CMS Integration**: Consider headless CMS for content management
10. **Analytics**: Add tracking for user behavior

## Quick Reference

### Essential Commands
```bash
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format with Prettier
```

### Key Files to Know
- `src/main.jsx` - Application entry
- `src/app/routes.jsx` - All routes
- `src/config/site.js` - Site configuration
- `src/data/coffeeProducts.js` - Product data
- `src/context/*.jsx` - Global state management

### Component Locations
- Pages: `src/pages/`
- Sections: `src/sections/`
- Layout: `src/components/layout/`
- UI: `src/components/ui/`
- Primitives: `src/components/primitives/`

---

**Last Updated:** 2025-11-15
**Codebase Version:** 0.0.1

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
Landing page for Lead Plateau (leadplateau.com) - a lead generation platform. Built with Next.js, shadcn/ui components, and Tailwind CSS with theme support.

## Tech Stack
- **Framework**: Next.js 15 (canary) with Turbopack
- **Styling**: Tailwind CSS + shadcn/ui components
- **Components**: shadcn/ui with "new-york" style and stone base color
- **State Management**: React useState for client-side state
- **Animation**: Framer Motion for smooth transitions
- **Storage**: localStorage for theme persistence
- **Notifications**: react-hot-toast for user feedback

## Development Commands
```bash
npm run dev         # Start development server with Turbopack
npm run build       # Production build
npm run start       # Start production server
npm run lint        # Code linting
npm run shadcn      # Add shadcn/ui components
```

## Architecture Notes

### Component Structure
- **Layout**: Root layout with ThemeProvider, Footer, and global components
- **Hero Components**: Animated hero sections with responsive images
- **UI Components**: shadcn/ui components in /components/ui/
- **Theme System**: Light/dark mode with CSS variables and localStorage persistence

### shadcn/ui Configuration
- Style: "new-york" 
- Base color: "stone"
- CSS variables enabled
- Components path: @/components/ui
- Utils path: @/lib/utils

### Theme Implementation
- CSS variables for colors in globals.css
- ThemeProvider component for context
- ModeToggle component for switching
- Automatic theme detection and persistence

### Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Responsive images with picture elements and WebP support
- Adaptive layouts for different screen sizes

## Key Files
- `app/layout.js` - Root layout with providers and global components
- `app/globals.css` - Global styles with CSS variables for theming
- `components.json` - shadcn/ui configuration
- `tailwind.config.js` - Tailwind configuration with theme variables
- `lib/utils.js` - Utility functions including cn() for class merging

## Development Guidelines

### CRITICAL: Component Architecture Hierarchy (NEVER VIOLATE)
1. **ALWAYS use shadcn/ui components first** - Check shadcn/ui registry before building anything
2. **If shadcn doesn't have it, use Radix primitives** - Use @radix-ui/* packages 
3. **ONLY make custom components as absolute last resort** - Must be justified
4. **Custom components MUST use Tailwind CSS variables for theming** - Follow shadcn patterns exactly

### Other Guidelines
- Follow existing animation patterns with Framer Motion
- Maintain theme consistency with OKLCH CSS variables
- Use responsive images with WebP format
- Implement proper SEO metadata
- Follow Next.js best practices for performance
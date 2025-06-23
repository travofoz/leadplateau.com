# Lead Plateau

A modern landing page for Lead Plateau - a lead generation platform built with Next.js, shadcn/ui, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional landing page with dark/light theme support
- **Responsive**: Mobile-first design that works on all devices
- **Performance**: Built with Next.js 15 and Turbopack for optimal performance
- **Animations**: Smooth transitions and animations using Framer Motion
- **Accessible**: Built with accessibility in mind using shadcn/ui components
- **SEO Optimized**: Proper metadata and structure for search engines

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (canary) with Turbopack
- **Styling**: Tailwind CSS + shadcn/ui components
- **Components**: shadcn/ui with "new-york" style and stone base color
- **State Management**: React useState for client-side state
- **Animation**: Framer Motion for smooth transitions
- **Storage**: localStorage for theme persistence
- **Notifications**: react-hot-toast for user feedback

## 🏗️ Project Structure

```
leadplateau.com/
├── app/
│   ├── layout.js          # Root layout with providers
│   ├── page.js            # Main landing page
│   └── globals.css        # Global styles with CSS variables
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── hero-section.js    # Hero section component
│   ├── features-section.js # Features showcase
│   ├── cta-section.js     # Call-to-action section
│   ├── footer.js          # Site footer
│   └── theme-provider.js  # Theme context provider
├── lib/
│   └── utils.js           # Utility functions
├── public/
│   └── images/            # Static images and assets
├── components.json        # shadcn/ui configuration
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── CLAUDE.md             # Development guidelines
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📜 Available Scripts

```bash
npm run dev         # Start development server with Turbopack
npm run build       # Create production build
npm run start       # Start production server
npm run lint        # Run ESLint
npm run shadcn      # Add shadcn/ui components
```

## 🎨 Theme System

The site supports both light and dark themes with:

- CSS variables for consistent theming
- Automatic theme detection based on system preference
- Theme persistence using localStorage
- Smooth transitions between themes

## 🧩 Components

### shadcn/ui Configuration
- **Style**: "new-york"
- **Base Color**: "stone" 
- **CSS Variables**: Enabled for theming
- **Components Path**: `@/components/ui`
- **Utils Path**: `@/lib/utils`

### Key Components
- **Hero Section**: Animated hero with responsive images
- **Features Section**: Showcases platform capabilities
- **CTA Section**: Call-to-action with lead capture
- **Footer**: Site navigation and links
- **Theme Toggle**: Dark/light mode switcher

## 📱 Responsive Design

- Mobile-first approach using Tailwind breakpoints
- Responsive images with WebP support and fallbacks
- Adaptive layouts for different screen sizes
- Touch-friendly interactions on mobile devices

## 🔧 Development Guidelines

### Component Architecture
1. **Always use shadcn/ui components first**
2. **Use Radix primitives if shadcn doesn't have it**
3. **Custom components only as last resort**
4. **Follow Tailwind CSS variable patterns for theming**

### Code Style
- Follow existing animation patterns with Framer Motion
- Maintain theme consistency with OKLCH CSS variables
- Use responsive images with WebP format
- Implement proper SEO metadata
- Follow Next.js best practices

## 🌐 Deployment

The site is optimized for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any platform supporting Node.js

## 📄 License

This project is proprietary software for Lead Plateau.

## 🤝 Contributing

This is a private project. For development guidelines, see `CLAUDE.md`.
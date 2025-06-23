# Lead Plateau - Complete Documentation

## Project Overview
Lead Plateau is a premium lead generation platform with a modern Next.js landing page, complete admin dashboard, and comprehensive contact management system. Built with Next.js 15, shadcn/ui, and Tailwind CSS.

## 🚀 Features

### Public Site
- **Hero Section**: Video background with ping-pong playback effect
- **Contact Form**: React Hook Form with Zod validation
- **Partner Opportunities**: Public listing of partnership opportunities
- **Responsive Design**: Mobile-first with optimized video loading
- **Theme Support**: Dark/light mode with smooth transitions

### Admin Dashboard
- **Authentication**: Password-protected access with middleware
- **Contact Management**: View, filter, update contact statuses
- **Opportunity Management**: Full CRUD for partner opportunities
- **Overview Dashboard**: Stats and recent activity
- **Real-time Updates**: Live data with pagination

### Database
- **SQLite**: File-based database with Prisma ORM
- **Contact Model**: Name, email, phone, company, message, status tracking
- **Opportunity Model**: Title, description, category, company, contact info, status

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 (canary) with Turbopack
- **Styling**: Tailwind CSS + shadcn/ui components ("new-york" style, stone base)
- **State Management**: React useState, useForm (React Hook Form)
- **Animation**: Framer Motion for smooth transitions
- **Validation**: Zod schema validation
- **Notifications**: react-hot-toast

### Backend
- **API Routes**: Next.js API routes for CRUD operations
- **Database**: SQLite with Prisma ORM
- **Authentication**: Cookie-based session management
- **Middleware**: Route protection for dashboard

### Video Optimization
- **Original**: 4.5MB (1920x1080, 60fps)
- **High Quality**: 4.6MB (1920x1080, 30fps, CRF 20) - Desktop
- **Optimized**: 424KB (1280x720, 24fps, CRF 28) - Mid-range
- **Mobile**: 96KB (640x360, 15fps, CRF 35) - Mobile devices
- **Ping-pong Effect**: JavaScript-controlled playback reversal

## 📁 Project Structure

```
leadplateau.com/
├── app/
│   ├── layout.js              # Root layout with ThemeProvider
│   ├── page.js                # Home page with Hero component
│   ├── contact/
│   │   └── page.js            # Contact form page
│   ├── opportunity/
│   │   └── page.js            # Public opportunities listing
│   ├── dashboard/
│   │   ├── layout.js          # Dashboard layout with navigation
│   │   ├── page.js            # Dashboard overview
│   │   ├── login/page.js      # Admin login
│   │   ├── contacts/page.js   # Contact management
│   │   └── opportunities/page.js # Opportunity management
│   ├── api/
│   │   ├── auth/login/route.js     # Authentication endpoints
│   │   ├── contacts/
│   │   │   ├── route.js            # GET/POST contacts
│   │   │   └── [id]/route.js       # GET/PUT/DELETE individual contact
│   │   └── opportunities/
│   │       ├── route.js            # GET/POST opportunities
│   │       └── [id]/route.js       # GET/PUT/DELETE individual opportunity
│   ├── privacy/page.js        # Privacy policy
│   ├── terms/page.js          # Terms of service
│   └── globals.css            # Global styles with CSS variables
├── components/
│   ├── ui/                    # shadcn/ui components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── form.jsx
│   │   ├── input.jsx
│   │   ├── textarea.jsx
│   │   ├── select.jsx
│   │   ├── table.jsx
│   │   ├── dialog.jsx
│   │   ├── badge.jsx
│   │   └── progress.jsx
│   ├── ContactForm.js         # Contact form with validation
│   ├── Hero.js                # Hero section with video background
│   ├── Footer.js              # Site footer
│   ├── theme-provider.js      # Theme context provider
│   └── mode-toggle.js         # Dark/light mode toggle
├── lib/
│   └── utils.js               # Utility functions (cn, etc.)
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   ├── hero-video-hq.mp4      # High quality video (desktop)
│   ├── hero-video-optimized.mp4 # Mid-range video
│   ├── hero-video-tiny.mp4    # Mobile video
│   └── images/                # Static assets
├── middleware.js              # Route protection middleware
├── components.json            # shadcn/ui configuration
├── tailwind.config.js         # Tailwind configuration
├── next.config.js             # Next.js configuration
├── .env                       # Environment variables
└── README.md                  # Project setup and overview
```

## 🗄️ Database Schema

### Contact Model
```prisma
model Contact {
  id        Int      @id @default(autoincrement())
  name      String
  email     String
  phone     String?
  company   String?
  message   String
  source    String?  // Lead source tracking
  status    String   @default("NEW") // NEW, CONTACTED, QUALIFIED, CLOSED
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### PartnerOpportunity Model
```prisma
model PartnerOpportunity {
  id          Int      @id @default(autoincrement())
  title       String
  description String
  category    String   // Lead Generation, Technology, Marketing, etc.
  company     String
  contactName String?
  contactEmail String?
  requirements String?
  compensation String?
  location    String?
  isActive    Boolean  @default(true)
  featured    Boolean  @default(false)
  expiresAt   DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## 🔐 Authentication & Security

### Admin Dashboard Access
- **URL**: `/dashboard`
- **Password**: Set in `.env` as `ADMIN_PASSWORD`
- **Current Password**: `TibetanPlateau25!`
- **Session**: Cookie-based (`admin-auth`)
- **Expiry**: 24 hours

### Middleware Protection
- **Protected Routes**: `/dashboard` and `/dashboard/*` (excluding `/dashboard/login`)
- **Redirect**: Unauthenticated users redirected to login
- **Implementation**: Next.js middleware with cookie validation
- **Matcher**: `['/dashboard', '/dashboard/((?!login).*)']`

### API Security
- **Input Validation**: Zod schemas on all API routes
- **Error Handling**: Consistent error responses
- **Rate Limiting**: None implemented (consider adding)

## 🎨 Design System

### Theme Configuration
- **Style**: shadcn/ui "new-york"
- **Base Color**: Stone
- **CSS Variables**: Enabled for theming
- **Dark/Light Mode**: Automatic detection with localStorage persistence

### Color Palette
```css
/* Light Mode */
--background: 0 0% 100%;
--foreground: 20 14.3% 4.1%;
--primary: 24 9.8% 10%;
--secondary: 60 4.8% 95.9%;
--accent: 60 4.8% 95.9%;

/* Dark Mode */
--background: 20 14.3% 4.1%;
--foreground: 60 9.1% 97.8%;
--primary: 60 9.1% 97.8%;
--secondary: 12 6.5% 15.1%;
--accent: 12 6.5% 15.1%;
```

### Typography
- **Font**: System font stack
- **Sizes**: Responsive with `sm:`, `md:`, `lg:` breakpoints
- **Hero Text**: Orange accent color with drop shadow
- **Body Text**: High contrast with proper hierarchy

## 🎬 Video Implementation

### Hero Video Background
- **Ping-pong Playback**: JavaScript-controlled direction reversal
- **Responsive Loading**: Different quality versions by screen size
- **Fallback**: Poster image for unsupported browsers
- **Performance**: Optimized with `preload="metadata"`

### Video Sources
```html
<source src="/hero-video-hq.mp4" type="video/mp4" />
<source src="/hero-video-optimized.mp4" type="video/mp4" media="(max-width: 1200px)" />
<source src="/hero-video-tiny.mp4" type="video/mp4" media="(max-width: 768px)" />
```

### Ping-pong Logic
```javascript
const handleTimeUpdate = () => {
  if (direction === 1 && video.currentTime >= video.duration - 0.1) {
    direction = -1;
    video.playbackRate = -1;
  } else if (direction === -1 && video.currentTime <= 0.1) {
    direction = 1;
    video.playbackRate = 1;
  }
};
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (hero-video-tiny.mp4, simplified layouts)
- **Tablet**: 768px - 1200px (hero-video-optimized.mp4)
- **Desktop**: > 1200px (hero-video-hq.mp4, full features)

### Mobile Optimizations
- **Touch-friendly**: Larger button targets
- **Simplified Navigation**: Collapsible menus
- **Reduced Motion**: Lighter animations
- **Optimized Images**: WebP with fallbacks

## 🚀 Performance Optimizations

### Video Optimization
- **Compression**: Aggressive mobile compression (98% size reduction)
- **Format**: MP4 H.264 for maximum compatibility
- **Loading**: Lazy loading with metadata preload
- **Quality Tiers**: Responsive quality based on screen size

### Code Splitting
- **Dynamic Imports**: Components loaded on demand
- **Route-based Splitting**: Automatic with Next.js
- **Tree Shaking**: Unused code elimination

### Caching Strategy
- **Static Assets**: Immutable caching
- **API Routes**: No caching (real-time data)
- **Pages**: Static generation where possible

## 🔧 Development Workflow

### Commands
```bash
npm run dev         # Development server with Turbopack
npm run build       # Production build
npm run start       # Production server
npm run lint        # ESLint validation
npm run shadcn      # Add shadcn/ui components
```

### Database Commands
```bash
npx prisma generate # Generate Prisma client
npx prisma db push  # Apply schema changes
npx prisma studio   # Database GUI
```

### Environment Variables
```env
DATABASE_URL="file:./dev.db"
ADMIN_PASSWORD="TibetanPlateau25!"
NEXTAUTH_SECRET="[64-char-hex-string]"
NEXTAUTH_URL="http://localhost:3000"
```

## 🐛 Known Issues & Solutions

### Contact Form Focus Loss (FIXED)
- **Issue**: Input fields losing focus on keystroke
- **Cause**: Component re-rendering on state change
- **Solution**: Extracted form content to separate component

### Select Component Hydration (FIXED)
- **Issue**: Server/client mismatch with empty string values
- **Cause**: SelectItem components can't have empty values
- **Solution**: Use "all" instead of empty strings for filters

### Dashboard Authentication (FIXED)
- **Issue**: Root dashboard route not protected by authentication
- **Cause**: Middleware matcher excluded '/dashboard' root route
- **Solution**: Added '/dashboard' to matcher array alongside sub-route pattern

### Video Compression Balance (FIXED)
- **Issue**: Over-aggressive compression affecting quality
- **Cause**: Too high CRF values and low resolution
- **Solution**: Multi-tier approach with quality-appropriate settings

### Next.js 15 Async Params (FIXED)
- **Issue**: `params` should be awaited before using properties
- **Cause**: Next.js 15 stricter handling of dynamic route parameters
- **Solution**: Updated all dynamic routes to `const { id: paramId } = await params;`

### Light Mode Video Contrast (FIXED)
- **Issue**: Poor text readability over dark video in light mode
- **Cause**: Dark video background with light theme text
- **Solution**: Added conditional white overlay (`bg-white/40`) for light mode

### Contact Form UX (FIXED)
- **Issue**: Users trapped on contact page after submission
- **Cause**: No navigation back to home page
- **Solution**: Auto-redirect to home after 2 seconds + "Back to Home" button

### Hero Text Contrast (FIXED)
- **Issue**: Gradient text with poor readability and ugly glow effects
- **Cause**: Complex gradient and shadow combinations
- **Solution**: Simplified to solid orange color with proper drop shadow

### Fixed Dark Mode (UPDATED)
- **Previous**: Defaulted to light mode with toggle option
- **Current**: Permanently set to dark mode only
- **Behavior**: No user option to change theme - forced dark mode for optimal video background contrast
- **Implementation**: Removed ModeToggle component and hardcoded theme to 'dark'

## 🎯 Future Enhancements

### Short Term
- [ ] Email notifications for new contacts
- [ ] Contact export functionality
- [ ] Opportunity expiration notifications
- [ ] Search functionality improvements

### Medium Term
- [ ] User roles and permissions
- [ ] Contact tagging system
- [ ] Email templates for responses
- [ ] Analytics dashboard

### Long Term
- [ ] API rate limiting
- [ ] Multi-tenant support
- [ ] Advanced reporting
- [ ] Integration with CRM systems

## 📊 Analytics & Monitoring

### Contact Tracking
- Source attribution (website, social, etc.)
- Status progression (NEW → CONTACTED → QUALIFIED → CLOSED)
- Response time metrics
- Conversion rate tracking

### Performance Monitoring
- Page load times
- Video loading performance
- Form submission success rates
- Error tracking and logging

## 🔒 Security Considerations

### Current Security Measures
- Input validation with Zod schemas
- SQL injection prevention via Prisma
- XSS protection with React's built-in escaping
- CSRF protection via same-origin policy

### Recommendations
- Implement rate limiting on API routes
- Add request logging and monitoring
- Consider implementing 2FA for admin access
- Regular security audits and dependency updates

## 📝 Content Management

### Static Content
- **Privacy Policy**: `/app/privacy/page.js`
- **Terms of Service**: `/app/terms/page.js`
- **Meta Descriptions**: SEO-optimized page metadata

### Dynamic Content
- **Opportunities**: Admin-managed via dashboard
- **Contacts**: Automatically populated via form submissions
- **Categories**: Predefined in opportunity management

## 🌐 SEO & Meta

### Page Optimization
- Semantic HTML structure
- Open Graph meta tags
- Structured data for business info
- Responsive meta viewport
- Optimized title tags and descriptions

### Performance Metrics
- Core Web Vitals optimization
- Image lazy loading
- CSS/JS minification
- Gzip compression
- CDN-ready asset structure

## 📋 Recent Changes & Updates

### Latest Session (Current)
- **Video Background Implementation**: Added optimized hero video with ping-pong effect
- **Text Contrast Improvements**: Fixed "Lead Plateau" text styling with solid orange color
- **Light Mode Video Overlay**: Added white overlay for better contrast in light mode
- **Contact Form UX**: Auto-redirect to home + navigation button
- **Next.js 15 Compatibility**: Fixed async params in all dynamic routes
- **Forced Dark Mode**: Removed theme toggle, permanently set to dark mode only
- **Dashboard Authentication Fix**: Protected root dashboard route from unauthorized access
- **Form Validation**: Relaxed opportunity description from 20 to 10 character minimum
- **Complete Documentation**: Comprehensive docs covering all features and fixes

### Video Optimization Results
- **Desktop**: 4.6MB (1920x1080, 30fps) - High quality for large screens
- **Mid-range**: 424KB (1280x720, 24fps) - Balanced quality/size
- **Mobile**: 96KB (640x360, 15fps) - Ultra-compressed for mobile data

### Bug Fixes Completed
- ✅ Contact form focus loss on keystroke
- ✅ Select component hydration mismatches  
- ✅ Dashboard authentication bypass on root route
- ✅ Next.js 15 async params warnings
- ✅ Poor video contrast in light mode
- ✅ Contact form navigation trap
- ✅ Hero text readability issues
- ✅ Theme toggle forcing permanent dark mode

### Performance Improvements
- **98% video size reduction** for mobile devices
- **Responsive video loading** based on screen size
- **Theme-aware overlays** for optimal contrast
- **Ping-pong playback** without visible loops

This documentation covers the complete Lead Plateau implementation, from architecture to deployment considerations.
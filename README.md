# Kaiulani Kimbrell - Performance Coaching Website

A modern, professional website for vocal performance, acting, and public speaking coaching services.

## Features

- **Aurora Background Hero**: Stunning animated background with smooth transitions
- **Vertical Cut Reveal Animations**: Dynamic text animations for all titles and headings
- **Responsive Design**: Mobile-first approach with beautiful layouts on all devices
- **Professional Branding**: Warm, earthy color palette with excellent accessibility
- **Service Showcase**: Clear presentation of coaching services and session options
- **Contact Integration**: Functional contact form with email integration
- **Interactive Calendar**: Full booking system with date selection and time slot booking
- **Dark Mode Support**: Automatic dark/light mode switching
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework with Aurora animations
- **Framer Motion**: Smooth animations and transitions
- **shadcn/ui**: Modern UI component library structure
- **Google Fonts**: Cormorant (display) and DM Sans (body)

## Design System

### Colors
- **Sage Green**: `#637661` (Primary brand color)
- **Dark Green**: `#2C372C` (Section backgrounds)
- **Cream**: `#F9F7F4` (Main background)
- **Sand**: `#C4B5A2` (Alternating sections)
- **Charcoal**: `#1A1A1A` (Primary text)
- **Brown**: `#8B6F47` (Accent color)

### Typography
- **Display Font**: Cormorant (serif) for headings
- **Body Font**: DM Sans (sans-serif) for content
- **Minimum Text Size**: 18px for accessibility

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── components/
│   ├── Navigation.tsx       # Header navigation
│   ├── AuroraHero.tsx      # Aurora background hero section
│   ├── About.tsx           # About/bio section
│   ├── Coaching.tsx        # Services section
│   ├── InteractiveCalendar.tsx # Interactive booking calendar
│   ├── Contact.tsx         # Contact form and info
│   ├── Footer.tsx          # Footer component
│   └── ui/                 # shadcn/ui components
│       ├── aurora-background.tsx  # Aurora background component
│       ├── aurora-demo.tsx        # Aurora demo component
│       ├── vertical-cut-reveal.tsx # Text animation component
│       └── vertical-cut-demo.tsx  # Text animation demo
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── hooks/
│   └── useIntersectionObserver.ts  # Custom intersection observer hook
├── design-prompt.md         # Design system documentation
├── style-guide.json         # Color and typography specifications
└── README.md               # This file
```

## Customization

### Updating Content
- Edit component files in `/components/` to update text content
- Replace placeholder images with actual photos
- Update contact information in `Contact.tsx` and `Footer.tsx`

### Styling
- Modify `tailwind.config.js` for color or typography changes
- Update `app/globals.css` for custom styles
- Follow the design system guidelines in `design-prompt.md`

### Aurora Background Component
The hero section uses a custom Aurora Background component with:
- Animated gradient backgrounds
- Smooth transitions and effects
- Dark/light mode support
- Customizable content overlay
- Framer Motion animations

### Vertical Cut Reveal Component
All titles and headings use the Vertical Cut Reveal animation with:
- Character, word, and line-based text splitting
- Configurable stagger directions (first, last, center, random)
- Spring-based animations with customizable timing
- Support for Unicode characters and emojis
- Accessibility-friendly with screen reader support
- **Intersection Observer Integration**: Animations trigger when sections come into view
- Performance optimized with viewport-based triggering

### Interactive Calendar
The booking system includes:
- Monthly calendar view with availability indicators
- Time slot selection based on Kaiulani's schedule
- Session type selection (30min or 60min)
- Complete booking form with contact details
- Email integration for booking requests
- Responsive design for all devices

### Contact Form
The contact form currently uses a mailto link. For production, consider integrating with:
- Netlify Forms
- Formspree
- EmailJS
- Custom backend API

## Accessibility Features

- High contrast ratios (4.5:1 minimum)
- Minimum 18px text size
- Visible focus states
- Semantic HTML structure
- Alt text for images
- Keyboard navigation support

## Deployment

This project is ready for deployment on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **GitHub Pages** (with static export)

### Vercel Deployment
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify Deployment
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

## License

This project is created for Kaiulani Kimbrell's coaching services.
# art-performance

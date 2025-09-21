# Photography Website Design System Prompt

## Overview

Create a modern, minimalist photography website with a warm, earthy color palette and excellent accessibility. The design should feel professional yet approachable, with a focus on natural elements and clean typography.

## Color Palette

- **Primary Green (Sage)**: `#637661` - Main brand color for buttons and accents
- **Dark Green**: `#2C372C` - For section backgrounds requiring high contrast
- **Cream**: `#F9F7F4` - Main background color
- **Sand**: `#C4B5A2` - Secondary background for alternating sections
- **Charcoal**: `#1A1A1A` - Primary text color
- **Brown**: `#8B6F47` - Accent color for CTA buttons

## Typography

- **Display Font**: Cormorant (serif) - For headings, titles, and brand name
- **Body Font**: DM Sans (sans-serif) - For body text, navigation, and UI elements
- **Text Sizes**: Minimum text-lg for body text, responsive sizing with md: breakpoints

## Layout Principles

1. **Two-Column Layouts**: Use `md:grid-cols-2` for desktop, single column on mobile
2. **Section Alternation**: Alternate between cream, sand, and dark green backgrounds
3. **Generous Spacing**: Use `py-16` for sections, `space-y-6` to `space-y-12` for elements
4. **Container Width**: `max-w-7xl mx-auto` for content containers

## Component Styles

### Buttons

- **Primary**: Sage green background with white text
- **Secondary**: Brown background with white text
- **Outline**: Sage border with sage text, fills on hover
- **Size**: `px-6 py-3` with `text-lg font-medium`

### Forms

- **Style**: Minimalist with bottom borders only
- **Background**: Semi-transparent white with backdrop blur
- **Inputs**: Transparent background with bottom border
- **Labels**: Small, muted text above inputs
- **Focus States**: Sage green border on focus

### Cards

- **Background**: White
- **Padding**: `p-8`
- **Border Radius**: `rounded-2xl`
- **Shadow**: Subtle `shadow-sm`

## Accessibility Requirements

- **Contrast**: Minimum 4.5:1 ratio for normal text, 3:1 for large text
- **Text Size**: Minimum 18px for body text
- **Focus States**: Visible focus rings on all interactive elements
- **Color Independence**: Don't rely solely on color to convey information

## Responsive Design

- **Mobile First**: Design for mobile, enhance for desktop
- **Breakpoints**: Use `md:` prefix for desktop styles
- **Grid**: Single column on mobile, two columns on desktop
- **Text**: Responsive sizing with `md:text-xl` variants

## Section Structure

1. **Hero**: Split layout with compelling headline and hero image
2. **About**: Personal story with image
3. **Services/Pricing**: Clear value proposition with pricing
4. **Process**: What to expect section
5. **Contact**: Two-column form with contact information

## Visual Elements

- **Images**: Rounded corners (`rounded-2xl`), natural aspect ratios
- **Icons**: Arrow bullets (`→`) for lists
- **Shadows**: Soft shadows for depth
- **Transitions**: Smooth hover effects with `transition-colors`

## Content Guidelines

- **Tone**: Warm, personal, professional
- **Headlines**: Use display font, keep concise
- **Body Text**: Conversational, benefit-focused
- **CTAs**: Clear, action-oriented language

## Technical Implementation

- **Framework**: Next.js with Tailwind CSS
- **Fonts**: Google Fonts (Cormorant, DM Sans)
- **Icons**: Heroicons or similar
- **Forms**: Netlify Forms integration
- **Deployment**: Netlify with manual deployment script

## Key Features to Include

- Smooth scrolling navigation
- Contact form with proper validation
- Mobile-responsive design
- Fast loading times
- SEO optimization
- Accessibility compliance

This design system creates a cohesive, professional photography website that feels both modern and timeless, with excellent usability across all devices.

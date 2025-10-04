# Design Guidelines: Claude.ai Clone

## Design Approach
**Reference-Based Approach**: Direct recreation of Claude.ai's visual identity and interaction patterns. This is a utility-focused AI chat application that prioritizes clarity, professional aesthetics, and seamless user experience.

**Primary Reference**: Claude.ai's actual interface (https://claude.ai)

## Core Design Principles
1. **Professional Minimalism**: Clean, uncluttered interfaces that focus attention on conversation
2. **Warm Intelligence**: Sophisticated but approachable - not cold or corporate
3. **Responsive Fluidity**: Seamless experience across all device sizes
4. **Clear Hierarchy**: Information architecture that guides users naturally

## Color Palette

### Light Mode
- **Primary Brand**: 25 80% 45% (Deep purple/violet)
- **Primary Hover**: 25 85% 40%
- **Background Base**: 0 0% 100% (White)
- **Background Secondary**: 25 20% 98% (Warm off-white)
- **Background Tertiary**: 25 15% 95%
- **Text Primary**: 0 0% 13%
- **Text Secondary**: 0 0% 40%
- **Text Tertiary**: 0 0% 60%
- **Border**: 25 10% 90%
- **Success**: 142 70% 45%
- **Warning**: 38 95% 55%

### Dark Mode
- **Primary Brand**: 25 75% 65%
- **Primary Hover**: 25 80% 70%
- **Background Base**: 240 10% 10%
- **Background Secondary**: 240 8% 14%
- **Background Tertiary**: 240 7% 18%
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 0 0% 70%
- **Text Tertiary**: 0 0% 50%
- **Border**: 240 5% 25%

## Typography
- **Primary Font**: system-ui, -apple-system, "Segoe UI", sans-serif
- **Monospace**: 'SF Mono', Consolas, 'Liberation Mono', monospace
- **Headings**: font-weight: 600-700, letter-spacing: -0.02em
- **Body**: font-weight: 400, line-height: 1.6
- **Sizes**: text-xs (12px), text-sm (14px), text-base (16px), text-lg (18px), text-xl (20px), text-2xl (24px), text-3xl (30px), text-4xl (36px), text-5xl (48px)

## Layout System
**Spacing Primitives**: Tailwind units of 2, 3, 4, 6, 8, 12, 16, 20, 24

**Container Strategy**:
- Max-width: 1280px (max-w-7xl) for main content
- Chat interface: Full width with constrained message area (max-w-3xl)
- Sidebar: Fixed 260px (w-64) on desktop, slide-over on mobile
- Padding: p-4 (mobile), p-6 (tablet), p-8 (desktop)

**Grid Patterns**:
- Pricing cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Feature showcases: grid-cols-1 md:grid-cols-2 gap-8

## Component Library

### Navigation
- **Top Bar**: Sticky, translucent background with backdrop-blur, height h-14
- **Logo**: Purple gradient text treatment
- **Nav Items**: text-sm, hover state with subtle color shift
- **Mobile Menu**: Full-screen overlay with slide-in animation

### Buttons
- **Primary**: Purple gradient, rounded-lg, px-6 py-2.5, font-medium
- **Secondary**: Border with purple accent, hover fills with light purple tint
- **Outline on Images**: backdrop-blur-md with bg-white/20, white text, white border
- **Icon Buttons**: p-2, rounded-md, hover bg change

### Chat Interface
- **Message Bubbles**: 
  - User: Right-aligned, purple background, white text, rounded-2xl rounded-br-sm
  - AI: Left-aligned, secondary background, rounded-2xl rounded-bl-sm
  - Padding: px-4 py-3
  - Max-width: prose (65ch)
- **Input Area**: Fixed bottom, border-t, backdrop-blur, textarea with rounded-2xl border
- **Sidebar**: Conversation list with hover states, active highlight with purple accent
- **Artifacts Panel**: Right side panel (w-1/2 max), slide-in, syntax highlighting for code

### Cards
- **Pricing Cards**: border rounded-xl, p-6, hover:shadow-lg transition, featured card has purple border-2
- **Feature Cards**: bg-secondary, rounded-xl, p-6, flex items-start gap-4
- **Icon Container**: w-12 h-12, rounded-lg, purple background, centered icon

### Forms
- **Inputs**: border rounded-lg, px-4 py-2.5, focus:border-primary focus:ring-2 focus:ring-primary/20
- **Labels**: text-sm font-medium mb-2
- **File Upload**: Drag-drop zone with dashed border, rounded-lg, hover state

### Icons
**Library**: Heroicons (outline and solid variants via CDN)
- Sidebar icons: 20x20px
- Feature section icons: 24x24px  
- Input icons: 18x18px

## Page-Specific Guidelines

### Landing Page

**Hero Section** (80vh):
- Large heading (text-5xl lg:text-6xl) with gradient text effect
- Subtitle (text-xl text-secondary) max-w-2xl
- Dual CTA buttons side-by-side (Google sign-in + Email)
- Hero image/illustration: Modern AI visualization, abstract purple gradient forms
- Background: Subtle radial gradient from purple to transparent

**Meet Claude Section**:
- Three feature cards in grid layout
- Each card: Icon (32x32), heading (text-2xl), description (text-secondary)
- Visual examples: Screenshot-style images with subtle shadow and border

**Pricing Section**:
- Three-column pricing grid
- Cards with hover elevation
- Featured "Pro" plan with border accent
- Checkmark lists with proper spacing (space-y-3)
- Bottom fine print (text-xs text-tertiary)

### Chat Interface

**Layout Structure**:
- Sidebar (left): w-64, border-r, conversation history
- Main chat (center): flex-1, messages container with scroll
- Artifacts (right, conditional): w-1/2, slide-in panel

**Message Flow**:
- Messages have mb-6 spacing
- Streaming indicator: Three pulsing dots animation
- Code blocks: syntax highlighted, copy button top-right
- Timestamp: text-xs text-tertiary below messages

**Input Area**:
- Textarea auto-expands up to 200px height
- Attachment button (left), send button (right)
- Character count when approaching limit
- Placeholder: "Message Claude..." (text-secondary)

## Animations
**Minimal Motion**:
- Message appearance: fade-in + slide-up (duration-300)
- Hover transitions: duration-200 ease-in-out
- Panel slides: duration-300 ease-out
- Button interactions: Built-in hover states only
- Loading states: Subtle pulse or spinner

## Images
**Hero Image**: Abstract AI visualization or chat interface mockup (1200x800px), positioned right side of hero with subtle shadow and rounded corners

**Feature Section Images**: Interface screenshots showing chat, artifacts, and Projects feature, styled with border and shadow treatment

**No decorative images** in pricing or FAQ sections - maintain clean, focused presentation

## Accessibility
- All interactive elements: focus:ring-2 focus:ring-primary
- Color contrast ratios meet WCAG AA standards
- Dark mode maintained across all components
- Keyboard navigation fully supported
- ARIA labels on icon buttons
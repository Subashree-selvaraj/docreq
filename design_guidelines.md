# Design Guidelines: Online College Document Request & Tracking System

## Design Approach

**Selected Approach**: Design System with productivity tool references (Linear + Material Design)

**Justification**: This is a utility-focused administrative application requiring clarity, efficiency, and data-dense interfaces. The system prioritizes:
- Clear information hierarchy for request tracking
- Efficient form workflows
- Data table readability
- Role-based interface distinction

**Key Design Principles**:
1. **Clarity First**: Every element serves a functional purpose
2. **Status Visibility**: Visual feedback for request states is immediate and unmistakable
3. **Role Distinction**: Student and admin interfaces share consistency but have clear visual differentiation
4. **Efficient Workflows**: Minimize clicks, maximize information density without clutter

## Core Design Elements

### A. Color Palette

**Light Mode**:
- **Primary Brand**: 220 85% 45% (Professional blue - trust and authority)
- **Background**: 0 0% 100% (Pure white)
- **Surface**: 220 20% 97% (Subtle gray for cards)
- **Border**: 220 15% 90% (Soft borders)
- **Text Primary**: 220 20% 15% (Near black)
- **Text Secondary**: 220 10% 45% (Muted gray)

**Dark Mode**:
- **Primary Brand**: 220 85% 55% (Brighter blue for dark backgrounds)
- **Background**: 220 15% 10% (Deep navy-gray)
- **Surface**: 220 15% 14% (Elevated surface)
- **Border**: 220 10% 22% (Subtle borders)
- **Text Primary**: 220 10% 95% (Off-white)
- **Text Secondary**: 220 8% 65% (Muted light gray)

**Status Colors** (same HSL for light/dark, adjust opacity):
- **Pending**: 45 95% 50% (Amber)
- **Approved**: 145 65% 45% (Green)
- **Rejected**: 0 75% 55% (Red)
- **Completed**: 220 75% 50% (Blue)

### B. Typography

**Font Families**:
- **Primary**: Inter (Google Fonts) - body text, UI elements
- **Display**: Space Grotesk (Google Fonts) - headings, page titles
- **Monospace**: JetBrains Mono (Google Fonts) - document IDs, technical data

**Type Scale**:
- **Display**: text-4xl font-bold (36px) - Dashboard headers
- **Heading 1**: text-2xl font-semibold (24px) - Section titles
- **Heading 2**: text-xl font-semibold (20px) - Card titles
- **Body Large**: text-base font-medium (16px) - Primary content
- **Body**: text-sm (14px) - Standard text
- **Caption**: text-xs font-medium (12px) - Labels, metadata

### C. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Component padding: p-4, p-6, p-8
- Section spacing: space-y-6, space-y-8
- Container margins: m-4, m-8
- Grid gaps: gap-4, gap-6

**Responsive Grid**:
- Mobile: Single column, full width
- Tablet (md:): 2-column layout for cards
- Desktop (lg:): 3-column cards, 2-column split (sidebar + main)
- Max container: max-w-7xl

### D. Component Library

**Navigation**:
- **Top Navbar**: Sticky header with logo, role indicator, user menu
- **Sidebar** (Admin): Fixed left sidebar (w-64) with navigation links, collapsible on mobile
- **Mobile Menu**: Slide-in drawer with overlay backdrop

**Cards & Surfaces**:
- **Request Card**: Rounded (rounded-lg), subtle shadow (shadow-sm), border (border)
- **Dashboard Card**: White/dark surface with p-6, header with icon
- **Stat Card**: Compact (p-4) with large number display, trend indicator

**Forms**:
- **Input Fields**: border (border-2 on focus), rounded-md, p-3, full width
- **Select Dropdown**: Custom styled with chevron icon, matches input aesthetic
- **Date Picker**: Integrated calendar popup, primary color highlights
- **File Upload**: Drag-drop zone with dashed border, upload icon

**Tables** (Admin Dashboard):
- **Header Row**: Sticky (sticky top-0), background (bg-surface), bold text
- **Data Rows**: Hover state (hover:bg-surface), zebra striping (even:bg-surface/50)
- **Action Column**: Icon buttons (edit, view, delete), grouped with gap-2

**Buttons**:
- **Primary**: Solid primary color, white text, rounded-md, px-6 py-3
- **Secondary**: Outline style, border-2, primary text color
- **Ghost**: Transparent, hover background, icon + text combinations
- **Icon Only**: Square (p-2), rounded, hover background

**Status Badges**:
- **Pill Shape**: rounded-full, px-3 py-1, text-xs font-semibold
- **Color Coded**: Use status colors with 10% opacity background
- **With Icon**: Leading dot indicator (w-2 h-2 rounded-full)

**Modals & Overlays**:
- **Modal**: Centered (max-w-lg), backdrop blur (backdrop-blur-sm)
- **Confirmation Dialog**: Compact, clear action buttons (Confirm/Cancel)
- **Upload Modal**: Drag-drop area, progress bar for upload status

**Notifications**:
- **Toast**: Fixed top-right, slide-in animation, auto-dismiss (5s)
- **Alert Banner**: Full-width, above content, dismissible
- **Inline Message**: Within forms, colored background (10% opacity)

**Progress Tracking**:
- **Stepper**: Horizontal step indicator with connecting lines
- **States**: Completed (check icon), Current (pulse animation), Upcoming (empty circle)
- **Timeline**: Vertical for request history, timestamps on left

**Empty States**:
- **Illustration**: Simple icon (w-16 h-16), centered
- **Message**: text-secondary, helpful guidance
- **Action**: Primary button to create first item

### E. Dashboard Layouts

**Student Dashboard**:
- **Hero Section**: Welcome message, quick stats (requests pending/completed)
- **Action Bar**: "New Request" primary button, search/filter secondary
- **Request Grid**: 3-column card layout (lg:), status badges prominent
- **Progress Tracker**: Expanded view for selected request

**Admin Dashboard**:
- **Sidebar + Main**: Fixed sidebar navigation, main content area
- **Analytics Row**: 4-stat cards (Total, Pending, Approved, Rejected)
- **Data Table**: Full-width, sortable columns, inline actions
- **Filter Panel**: Collapsible filters (document type, status, date range)

### F. Interactions & Micro-animations

**Use Sparingly**:
- **Button Hover**: Subtle background darken (transition-colors duration-200)
- **Card Hover**: Lift effect (hover:shadow-md transform hover:-translate-y-1)
- **Loading States**: Skeleton screens (animate-pulse), spinner for actions
- **Status Change**: Brief highlight flash (transition-all duration-300)

**No Animations**: Page transitions, scroll effects, decorative animations

## Images

**No hero images** - This is a utility application focused on functionality over visual marketing. All visual elements serve informational purposes:

- **Empty State Illustrations**: Simple line-art icons for empty request lists, no documents found states
- **Status Icons**: Checkmark (approved), X (rejected), clock (pending), document (completed)
- **User Avatars**: Circular (rounded-full), initials fallback if no photo
- **Document Type Icons**: Standard icons for each document type (certificate, transcript, migration)

All images should be functional rather than decorative, maintaining the professional, utility-first aesthetic.
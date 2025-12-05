# Design Guidelines: Glassdoor Interview Questions Aggregator

## Design Approach
**System Selected**: Material Design + Linear-inspired refinement
**Justification**: Information-dense application requiring efficient data navigation, clear hierarchy, and professional presentation for job seekers. The combination provides robust component patterns with modern, clean aesthetics.

**Key Principles**:
- Information clarity over decoration
- Efficient navigation and filtering
- Professional, trustworthy presentation
- Scannable content organization

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 (e.g., p-4, gap-6, mb-8)
- Tight spacing (2-4): Within cards, between related elements
- Medium spacing (6-8): Between sections, card grids
- Component padding: Consistent p-6 for cards, p-4 for smaller elements

**Grid Structure**:
- Container: max-w-7xl mx-auto px-6
- Company cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Question lists: Single column max-w-4xl for optimal readability

## Typography

**Font Stack**: Inter (Google Fonts)
- Headings: font-semibold to font-bold
- Body: font-normal, text-base (16px)
- Labels/Meta: font-medium, text-sm (14px)

**Hierarchy**:
- Page Title: text-3xl font-bold
- Section Headers: text-xl font-semibold
- Company Names: text-lg font-semibold
- Question Text: text-base leading-relaxed
- Metadata (role, date): text-sm text-gray-600

## Component Library

### Navigation
- Fixed top navigation bar with app title and search
- Breadcrumb navigation showing: Home > Company Name > Question Details
- Tab-based filters (All, Technical, Behavioral, HR Round)

### Company Selection
- Grid of company cards with:
  - Company logo/icon placeholder
  - Company name (text-lg font-semibold)
  - Question count badge
  - Brief description (text-sm)
  - Hover state with subtle elevation

### Question Display
- Card-based layout with clear separation:
  - Question header: Role + Interview date
  - Question text: Prominent, easy to read
  - Tags for question type (Technical/Behavioral/HR)
  - Difficulty indicator if available
  - Source attribution to Glassdoor

### Search & Filters
- Prominent search bar at top (w-full max-w-2xl)
- Filter chips for: Company, Question Type, Difficulty
- Active filter display with clear dismiss options
- Results count indicator

### Data States
- Loading: Skeleton screens for cards
- Empty state: Helpful message with search suggestions
- Error state: Clear message with retry action

### Layout Structure
**Application Shell**:
- Header: Fixed navigation with logo, search, company selector
- Main Content Area: Dynamic based on view
  - Company Grid View: 3-column responsive grid
  - Question List View: Single column, card-based
  - Question Detail View: Centered, max-width content
- Footer: Minimal with attribution and links

## Images
No hero images required. This is a functional application interface.
- Company logos/icons: Small (h-12 w-12) in company cards
- Placeholder icons where logos unavailable

## Interaction Patterns
- Instant search with debounced results
- Filter toggles with immediate feedback
- Smooth transitions between views (duration-200)
- Click cards to view full details
- Back navigation clearly visible

## Responsive Behavior
- Mobile: Single column, collapsible filters, sticky search
- Tablet: 2-column company grid, persistent filters
- Desktop: 3-column grid, sidebar filters (optional)

**Design Confidence**: All elements are required for a complete, professional job-prep tool. Every component serves clear user needs for efficient interview preparation.
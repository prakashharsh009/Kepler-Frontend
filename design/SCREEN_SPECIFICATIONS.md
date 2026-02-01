# Screen Specifications

## 1. Globe Screen

### Layout
- Full-screen globe view
- Dark background (`#000000`)
- No header (immersive)
- Bottom navigation visible

### Globe Specifications
- Full viewport coverage
- Smooth rotation on drag
- Pinch-to-zoom (min: 1x, max: 5x)
- Two-finger tilt gesture
- Auto-rotation: Slow (optional, can toggle)

### Stadium Markers
- Size: 8px diameter (base)
- Color: `#FF6B6B` (Coral Red)
- Glow effect: 2px blur, 50% opacity
- Active state: `#FF5252`, 12px diameter
- Label: Appears on hover/tap (team name)
- Label style: Body Small, White text, dark background with 80% opacity

### Loading State
- Centered spinner (Primary color)
- Text: "Loading teams..." (Body Medium, White)
- Background: `#000000`

### Error State
- Centered error icon + message
- Error text: `#FF6B6B`
- Subtext: Secondary Text color
- Retry button (Primary button)

## 2. Search Screen

### Layout
- Light background (`#F5F5F5`)
- Search bar at top (sticky)
- Results list below
- Bottom navigation visible

### Search Bar
- Position: Top, 16px margin
- Sticky on scroll
- Clear button appears when text entered
- Loading indicator in search bar when searching

### Results List
- Cards layout
- Team cards: Avatar (40px) + Name + City
- League cards: Name + Country
- Empty state: Centered icon + "No results found"
- Loading: Skeleton cards or spinner

### Card Design
- White background
- 12px border radius
- 12px margin bottom
- Avatar: 40px circular
- Text: Title Medium (name), Body Small (subtitle)

## 3. Favorites Screen

### Layout
- Light background (`#F5F5F5`)
- Header: "My Favorites" (Headline Small)
- List of favorite teams
- Empty state: Centered illustration + message

### Favorite Team Card
- Avatar: 50px circular
- Team name: Title Medium
- City: Body Small, Secondary Text
- Remove button: Outlined, small
- View Details button: Text button
- Card actions row below content

### Empty State
- Illustration: Globe icon (large, Secondary Text color)
- Title: "No favorites yet" (Headline Small)
- Subtitle: "Add teams to your favorites..." (Body Medium, Secondary Text)
- CTA: "Explore Globe" button (Primary)

## 4. Team Detail Screen

### Layout
- Scrollable content
- Light background (`#F5F5F5`)
- Header card (team info)
- Matches section card

### Header Card
- Centered content
- Team crest: 100px circular avatar
- Team name: Headline Small, Bold
- City: Body Medium, Secondary Text
- Favorite button: Full width, Primary/Outlined based on state
- Icon: Heart (filled/outline)

### Matches Section
- Title: "Upcoming Matches" (Title Large, Bold)
- Match items: Date + Time, Status badge
- Status badges:
  - Scheduled: Secondary Text background
  - Live: Secondary color (`#03DAC6`) background, pulsing animation
  - Finished: Success color background
- Empty: "No upcoming matches" (Body Medium, italic)

## 5. Profile Screen

### Layout
- Scrollable content
- Light background (`#F5F5F5`)
- Profile card (top)
- Settings cards (below)

### Profile Card
- Avatar: 80px circular, Primary color background
- Name: Headline Small
- Email: Body Medium, Secondary Text
- Centered layout

### Settings Section
- Card container
- Section title: "Account Settings" (Title Medium)
- Buttons: Outlined, full width, left-aligned text
- Logout button: Contained, Error color (`#B00020`)

## 6. Login/Register Screens

### Layout
- Centered card on light background
- Card: White, 16px padding, 12px border radius
- Title: Headline Medium, centered
- Subtitle: Body Medium, Secondary Text, centered
- Form inputs: Full width, 16px margin bottom
- Primary CTA: Full width button
- Link: Text button, centered

### Input Fields
- Outlined style
- Label above input
- Error states: Red border, error message below

# Figma Setup Guide for Kepler App

## Step 1: Create Design System File

### Colors
1. Create Color Styles:
   - Primary: `#6200EE`
   - Primary Variant: `#3700B3`
   - Primary Light: `#BB86FC`
   - Secondary: `#03DAC6`
   - Secondary Variant: `#018786`
   - Success: `#4CAF50`
   - Error: `#B00020`
   - Warning: `#FF9800`
   - Info: `#2196F3`
   - Background Light: `#FFFFFF`
   - Background Light Secondary: `#F5F5F5`
   - Background Dark: `#000000`
   - Surface: `#FFFFFF`
   - Surface Variant: `#F5F5F5`
   - On Primary: `#FFFFFF`
   - On Background: `#000000`
   - On Background Dark: `#FFFFFF`
   - Secondary Text: `#757575`
   - Disabled Text: `#9E9E9E`
   - Stadium Marker: `#FF6B6B`
   - Stadium Marker Active: `#FF5252`

### Typography
2. Create Text Styles:
   - Display Large: 57px, Regular, 64px line-height
   - Display Medium: 45px, Regular, 52px line-height
   - Display Small: 36px, Regular, 44px line-height
   - Headline Large: 32px, Regular, 40px line-height
   - Headline Medium: 28px, Regular, 36px line-height
   - Headline Small: 24px, Regular, 32px line-height
   - Title Large: 22px, Regular, 28px line-height
   - Title Medium: 16px, Medium, 24px line-height
   - Title Small: 14px, Medium, 20px line-height
   - Body Large: 16px, Regular, 24px line-height
   - Body Medium: 14px, Regular, 20px line-height
   - Body Small: 12px, Regular, 16px line-height
   - Label Large: 14px, Medium, 20px line-height
   - Label Medium: 12px, Medium, 16px line-height
   - Label Small: 11px, Medium, 16px line-height

### Effects
3. Create Effect Styles:
   - Elevation 1: Drop shadow `0px 1px 2px rgba(0,0,0,0.05)`
   - Elevation 2: Drop shadow `0px 2px 4px rgba(0,0,0,0.1)`
   - Elevation 3: Drop shadow `0px 4px 8px rgba(0,0,0,0.15)`
   - Elevation 4: Drop shadow `0px 8px 16px rgba(0,0,0,0.2)`

## Step 2: Create Component Library

### Buttons
1. **Primary Button**:
   - Create component with variants:
     - Default: Background `#6200EE`, White text
     - Hover: Background `#3700B3`
     - Pressed: Scale 98%
     - Disabled: 40% opacity
   - Size: 48px height, Auto width
   - Border radius: 24px
   - Typography: Label Large, Medium weight

2. **Secondary Button (Outlined)**:
   - Border: 1px solid `#6200EE`
   - Text: `#6200EE`
   - Same size and states as Primary

3. **Text Button**:
   - Transparent background
   - Text: `#6200EE`
   - Height: 40px

### Cards
1. **Standard Card**:
   - Background: White
   - Border radius: 12px
   - Padding: 16px
   - Effect: Elevation 1
   - Auto layout: Vertical, 12px gap

2. **Elevated Card**:
   - Same as Standard Card
   - Effect: Elevation 2

### Input Fields
1. **Text Input (Outlined)**:
   - Height: 56px
   - Border: 1px solid `#757575`
   - Border radius: 4px
   - Padding: 16px
   - Variants:
     - Default
     - Focus: Border `#6200EE`, 2px width
     - Error: Border `#B00020`

### Search Bar
- Height: 56px
- Background: `#F5F5F5`
- Border radius: 28px
- Padding: 16px 20px
- Icon: 24px, `#757575`
- Auto layout: Horizontal, 12px gap

### Bottom Navigation
- Height: 64px
- Background: White
- Effect: Elevation 8 (top shadow)
- Auto layout: Horizontal, Space between
- Icon: 24px
- Label: Label Medium
- Active: `#6200EE`
- Inactive: `#757575`

## Step 3: Create Screen Frames

### Frame Setup
- Use iPhone 14 Pro frame: 390x844px
- Create frames for:
  1. Globe Screen
  2. Search Screen
  3. Favorites Screen
  4. Team Detail Screen
  5. Profile Screen
  6. Login Screen
  7. Register Screen

### Include States
For each screen, create variants for:
- Default state
- Loading state
- Error state
- Empty state (where applicable)

## Step 4: Design Each Screen

### Globe Screen
1. Create dark background (`#000000`)
2. Add globe mockup (use placeholder or image)
3. Add stadium markers (8px circles, `#FF6B6B`)
4. Add bottom navigation
5. Create loading state variant
6. Create error state variant

### Search Screen
1. Add search bar at top (16px margin)
2. Create result cards below
3. Add empty state variant
4. Add loading state variant
5. Add bottom navigation

### Favorites Screen
1. Add header "My Favorites"
2. Create favorite team cards
3. Add empty state variant
4. Add bottom navigation

### Team Detail Screen
1. Create header card with team info
2. Add matches section card
3. Include favorite button
4. Add scrollable content

### Profile Screen
1. Create profile card
2. Add settings section
3. Include logout button

### Login/Register Screens
1. Create centered card
2. Add form inputs
3. Add primary CTA button
4. Add link to switch between login/register

## Step 5: Add Interactions

### Prototyping
1. Link screens:
   - Login → Register (tap link)
   - Register → Login (tap link)
   - Login → Globe (tap Sign In)
   - Globe → Team Detail (tap marker)
   - Search → Team Detail (tap card)
   - Team Detail → Favorites (tap favorite button)
   - Bottom nav → Switch tabs

2. Add interactions:
   - Button press: Scale 98%
   - Card tap: Navigate to detail
   - Marker tap: Show team detail

## Step 6: Export Assets

### Icons
- Export as SVG
- Size: 24px base
- Include: Globe, Search, Heart, Profile, etc.

### Images
- Export as PNG
- Sizes: @2x and @3x
- Include: Team crests, globe textures

### Design Tokens
- Export colors as CSS variables
- Export spacing values
- Export typography scales

## Step 7: Documentation

Create a design handoff document with:
- Component usage guidelines
- Spacing system
- Color usage
- Typography hierarchy
- Interaction patterns
- Animation specifications

# Kepler Football App - Design System

## Color Palette

### Primary Colors
- **Primary**: `#6200EE` (Deep Purple)
- **Primary Variant**: `#3700B3` (Dark Purple)
- **Primary Light**: `#BB86FC` (Light Purple)

### Secondary Colors
- **Secondary**: `#03DAC6` (Teal/Cyan)
- **Secondary Variant**: `#018786` (Dark Teal)

### Semantic Colors
- **Success**: `#4CAF50` (Green)
- **Error**: `#B00020` (Red)
- **Warning**: `#FF9800` (Orange)
- **Info**: `#2196F3` (Blue)

### Neutral Colors
- **Background Light**: `#FFFFFF` (White)
- **Background Light Secondary**: `#F5F5F5` (Light Gray)
- **Background Dark**: `#000000` (Black)
- **Background Dark Secondary**: `#121212` (Dark Gray)
- **Surface**: `#FFFFFF` (White)
- **Surface Variant**: `#F5F5F5` (Light Gray)

### Text Colors
- **On Primary**: `#FFFFFF` (White)
- **On Background**: `#000000` (Black)
- **On Background Dark**: `#FFFFFF` (White)
- **On Surface**: `#000000` (Black)
- **Secondary Text**: `#757575` (Medium Gray)
- **Disabled Text**: `#9E9E9E` (Light Gray)

### Globe-Specific Colors
- **Stadium Marker**: `#FF6B6B` (Coral Red)
- **Stadium Marker Active**: `#FF5252` (Bright Red)
- **Globe Atmosphere**: `#FFFFFF` (White)
- **Globe Background**: `#000000` (Black)

## Typography Scale

### Display
- **Display Large**: 57px / 64px line-height / 0px letter-spacing
- **Display Medium**: 45px / 52px line-height / 0px letter-spacing
- **Display Small**: 36px / 44px line-height / 0px letter-spacing

### Headline
- **Headline Large**: 32px / 40px line-height / 0px letter-spacing
- **Headline Medium**: 28px / 36px line-height / 0px letter-spacing
- **Headline Small**: 24px / 32px line-height / 0px letter-spacing

### Title
- **Title Large**: 22px / 28px line-height / 0px letter-spacing
- **Title Medium**: 16px / 24px line-height / 0.15px letter-spacing
- **Title Small**: 14px / 20px line-height / 0.1px letter-spacing

### Body
- **Body Large**: 16px / 24px line-height / 0.5px letter-spacing
- **Body Medium**: 14px / 20px line-height / 0.25px letter-spacing
- **Body Small**: 12px / 16px line-height / 0.4px letter-spacing

### Label
- **Label Large**: 14px / 20px line-height / 0.1px letter-spacing
- **Label Medium**: 12px / 16px line-height / 0.5px letter-spacing
- **Label Small**: 11px / 16px line-height / 0.5px letter-spacing

## Spacing System

Base unit: **4px**

- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px

## Border Radius

- **None**: 0px
- **Small**: 4px
- **Medium**: 8px
- **Large**: 12px
- **XLarge**: 16px
- **Full**: 9999px (circular)

## Shadows & Elevation

- **0**: No shadow
- **1**: `0px 1px 2px rgba(0,0,0,0.05)`
- **2**: `0px 2px 4px rgba(0,0,0,0.1)`
- **3**: `0px 4px 8px rgba(0,0,0,0.15)`
- **4**: `0px 8px 16px rgba(0,0,0,0.2)`

## Component Specifications

### Buttons

#### Primary Button (Contained)
- Background: `#6200EE`
- Text: White
- Height: 48px
- Padding: 16px 24px
- Border Radius: 24px
- Typography: Label Large, Medium weight
- Elevation: 1

#### Secondary Button (Outlined)
- Background: Transparent
- Border: 1px solid `#6200EE`
- Text: `#6200EE`
- Height: 48px
- Padding: 16px 24px
- Border Radius: 24px

#### Text Button
- Background: Transparent
- Text: `#6200EE`
- Height: 40px
- Padding: 12px 16px
- Typography: Label Large

### Cards

#### Standard Card
- Background: White
- Border Radius: 12px
- Padding: 16px
- Elevation: 1
- Margin Bottom: 12px

#### Elevated Card
- Background: White
- Border Radius: 12px
- Padding: 16px
- Elevation: 2

### Input Fields

#### Text Input (Outlined)
- Height: 56px
- Border: 1px solid `#757575`
- Border Radius: 4px
- Padding: 16px
- Typography: Body Large
- Focus: Border color `#6200EE`, 2px width

### Search Bar

- Height: 56px
- Background: `#F5F5F5`
- Border Radius: 28px
- Padding: 16px 20px
- Icon: 24px, `#757575`
- Typography: Body Large

### Bottom Navigation

- Height: 64px (with safe area)
- Background: White
- Elevation: 8 (top shadow)
- Icon Size: 24px
- Label: Label Medium
- Active Color: `#6200EE`
- Inactive Color: `#757575`

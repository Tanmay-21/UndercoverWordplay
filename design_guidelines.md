# Design Guidelines: Undercover - Multiplayer Social Deduction Game

## Design Approach: Reference-Based Gaming Interface

**Selected References:** Among Us (social deduction UI), Jackbox Party Pack (multiplayer party game UX), Poker Stars (card game mechanics), Discord (real-time multiplayer interactions)

**Core Principles:**
1. **Playful Clarity**: Game mechanics must be immediately understandable through visual design
2. **Social Presence**: Every player feels represented and engaged throughout gameplay
3. **Animated Feedback**: All interactions provide satisfying visual confirmation
4. **Dramatic Tension**: Design amplifies the social deduction experience through strategic reveals

---

## Color Palette

### Dark Mode (Primary)
- **Background Base**: 220 25% 10% (deep navy-black)
- **Surface Elevated**: 220 20% 15% (card backgrounds)
- **Surface Highlight**: 220 18% 20% (active/hover states)
- **Primary Brand**: 280 65% 55% (vibrant purple - mystery/intrigue theme)
- **Success/Civilian**: 140 50% 50% (balanced green)
- **Danger/Undercover**: 0 65% 55% (warm red)
- **Warning/Mr. White**: 45 90% 60% (golden amber)
- **Text Primary**: 220 15% 95%
- **Text Secondary**: 220 10% 65%

### Accent Colors
- **Vote Locked**: 200 70% 50% (cyan - decisive action)
- **Turn Active**: 280 70% 65% (bright purple glow)
- **Eliminated**: 0 0% 40% (desaturated gray)

---

## Typography

**Primary Font**: 'Inter' (Google Fonts) - clean, modern, excellent readability
**Display Font**: 'Fredoka' (Google Fonts) - playful, friendly for game titles/headers

**Scale:**
- Hero/Game Title: text-5xl md:text-6xl font-bold (Fredoka)
- Section Headers: text-3xl md:text-4xl font-semibold (Fredoka)
- Player Names: text-lg font-medium (Inter)
- Body Text: text-base (Inter)
- UI Labels: text-sm font-medium uppercase tracking-wide (Inter)
- Card Text: text-xl md:text-2xl font-semibold (Inter)

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16** consistently
- Tight spacing: p-2, gap-2 (within components)
- Standard spacing: p-4, gap-4 (between elements)
- Section spacing: p-8, py-12 (major sections)
- Large spacing: p-16, py-20 (screen padding)

**Container Strategy:**
- Game board: max-w-7xl mx-auto
- Player cards grid: grid with dynamic columns based on player count
- Lobby/forms: max-w-2xl mx-auto
- Full-screen overlays: w-screen h-screen

---

## Component Library

### Player Cards (Core Component)
**Visual Structure:**
- Aspect ratio: 2:3 (portrait card)
- Size: w-32 md:w-40 h-48 md:h-60
- Background: gradient from surface to slightly lighter
- Border: 2px with glow effect for active states
- Shadow: lg for normal, 2xl for elevated states

**Card States:**
- **Face Down**: Silhouette icon (user-circle), name below, subtle pattern overlay
- **Face Up**: Word displayed centrally, larger text, distinct background
- **Current Turn**: Pulsing purple glow ring, scale-105 transform
- **Eliminated**: opacity-40, grayscale filter, strike-through name
- **Voted For**: Checkbox with animated checkmark, cyan accent ring

**Flip Animation:** 
- 3D rotation transform (rotateY 180deg)
- Duration: 600ms with ease-in-out
- Preserve-3d transform style

### Voting Interface
- Checkbox grid below player cards
- Large touch targets (min 44px)
- Animated checkmark with bounce effect
- Vote count badge on each card
- "Lock Votes" button appears when all votes cast
- Visual countdown/timer when votes lock

### Turn Indicator
- Prominent banner showing current player's turn
- "Mark Turn Done" button: large, primary purple, with subtle pulse
- Text input for description: w-full, rounded-lg, p-4, focus ring purple
- Turn order visualization: horizontal timeline with dots

### Game Phases

**Lobby Screen:**
- Room code display: large, monospace font, easy to copy
- Player list: vertical stack of joined players with avatars
- Host controls: number inputs for Undercovers/Mr. Whites, start button
- Max capacity indicator: "8/16 players"

**Active Game Screen:**
- Player cards grid: 3-4-4-5 columns on larger screens, 2-3 on mobile
- Phase banner: sticky top banner showing current phase
- Action panel: bottom fixed panel for inputs/voting
- Timer displays: circular progress indicators

**Elimination Animation:**
- Card flips to reveal role
- Fade to grayscale with scale-down
- Role badge appears with slide-up animation
- Spotlight effect on eliminated card

**Game End Screen:**
- Full-screen overlay with blur backdrop
- Animated victory/defeat banner
- Leaderboard: cards rearranged by score with podium positions
- Confetti/particle effects for winners
- "Play Again" and "Exit Room" buttons

### Navigation & Controls
- Floating "Exit Room" button: top-right, semi-transparent with backdrop blur
- Host indicator: crown icon badge on host's card
- Reconnection modal: centered overlay with spinner and status
- Error toasts: top-right corner, auto-dismiss

---

## Animation Strategy

**Use Sparingly for Impact:**
1. Card flips: Critical game mechanic, use full 3D rotation
2. Turn transitions: Subtle glow pulse on active card
3. Voting: Checkmark bounce, lock animation
4. Elimination: Fade + flip + reveal sequence
5. Game end: Victory/defeat entrance animation

**Avoid:** Continuous background animations, excessive particle effects, distracting hover states during active gameplay

---

## Images

**Hero Image:** No traditional hero - game launches directly into lobby/gameplay

**Asset Requirements:**
- Silhouette icon: Use Heroicons "user-circle" for face-down cards
- Role badges: SVG badges for Civilian (shield), Undercover (mask), Mr. White (question mark)
- Pattern overlays: Subtle card back texture (use CSS patterns or simple diagonal lines)
- Victory/defeat graphics: Use CSS gradients and icons rather than images

---

## Responsive Behavior

**Breakpoints:**
- Mobile (< 640px): 2 card columns, stacked controls, simplified animations
- Tablet (640-1024px): 3-4 card columns, side-panel for actions
- Desktop (> 1024px): 4-5 card columns, optimal spacing, full animations

**Touch Optimization:**
- Minimum 44px tap targets for all interactive elements
- Card flip on tap/click with clear visual feedback
- Swipe gestures disabled to prevent accidental actions
- Large, finger-friendly voting checkboxes

---

## Accessibility

- High contrast text (WCAG AAA where possible)
- Clear focus indicators: 3px purple ring on all interactive elements
- Screen reader labels for all game state changes
- Keyboard navigation: Tab through cards, Enter to flip/vote
- Color-blind friendly: Use icons + text labels, not just color coding
- Reduced motion preference: Disable flip animations, use fades instead
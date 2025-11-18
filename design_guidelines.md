# Design Guidelines: 3D VRM AI Avatar Application

## Design Approach

**Selected Approach:** Design System - Material Design 3
**Justification:** This is a utility-focused application requiring clean, functional UI that doesn't distract from the 3D avatar interaction. Material Design 3 provides excellent component patterns for split-pane layouts, chat interfaces, and interactive controls while maintaining visual clarity.

**Key Design Principles:**
1. **Viewport Clarity** - The 3D avatar must be the focal point with unobstructed viewing
2. **Contextual Controls** - Animation and emotion controls appear when needed without cluttering the interface
3. **Conversational Flow** - Chat interface feels natural and responsive
4. **Technical Transparency** - Users can see what's happening (emotion states, animation triggers)

---

## Typography

**Font Family:**
- Primary: Inter (via Google Fonts) - UI elements, chat, controls
- Monospace: JetBrains Mono - JSON payloads, technical status indicators

**Hierarchy:**
- H1: 2.5rem/font-bold - Main app title
- H2: 1.5rem/font-semibold - Section headers
- Body: 1rem/font-normal - Chat messages, descriptions
- Small: 0.875rem/font-medium - Labels, status text
- Tiny: 0.75rem/font-normal - Timestamps, metadata

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8, etc.)

**Core Layout Structure:**

**Desktop (lg and above):**
```
Split-pane layout (60/40 ratio):
- Left: 3D Viewport (60% width, full height)
- Right: Chat + Controls Panel (40% width, full height)
```

**Tablet (md):**
```
Stacked layout with collapsible controls:
- Top: 3D Viewport (65vh)
- Bottom: Chat interface (35vh)
- Floating control drawer (slide-out)
```

**Mobile:**
```
Tab-based navigation:
- Avatar View tab (full viewport)
- Chat tab (full viewport)
- Controls tab (full viewport)
```

**Container Structure:**
- Main app: `h-screen w-screen overflow-hidden` (no scrolling, fixed viewport)
- 3D Viewport: `relative w-full h-full` with canvas overlay
- Chat panel: `flex flex-col h-full` with scrollable message area
- Control panels: Absolute positioned overlays with backdrop blur

---

## Component Library

### 3D Viewport Components

**Avatar Canvas Container**
- Full-height container with centered avatar
- Subtle grid floor reference (optional toggle)
- Camera controls indicator (bottom-right corner)
- Loading state: skeleton with pulsing animation

**Status Overlay (Top-left corner)**
- Current emotion state indicator with icon
- Active animation label
- FPS counter (toggleable)
- Uses pill-shaped badges with backdrop blur

**Quick Actions Bar (Bottom-center)**
- Floating toolbar with 4-6 icon buttons
- Common gestures: wave, point, nod, idle reset
- Spacing: gap-2 between buttons
- Container: px-4 py-2 with rounded-full

### Chat Interface Components

**Message Container**
- Scrollable area: `flex-1 overflow-y-auto px-6 py-4`
- Message bubbles with tail indicators
- User messages: Aligned right, max-w-[80%]
- AI messages: Aligned left, max-w-[80%]
- Spacing between messages: gap-3

**Input Area (Fixed bottom)**
- Text input: Full-width with px-4 py-3
- Send button: Attached to input (right side)
- Voice input button (optional): Left side icon
- Container: px-6 py-4 with border-top

**Typing Indicator**
- Three animated dots when AI is responding
- Positioned as a message bubble
- Subtle bounce animation

### Control Panels

**Emotion Selector Panel**
- Grid layout: `grid grid-cols-3 gap-3` (mobile: grid-cols-2)
- Emotion cards with:
  - Large emoji or icon (text-4xl)
  - Label below (text-sm)
  - Active state with scale transform
- Panel padding: p-6

**Animation Trigger Panel**
- List layout with grouped sections
- Section headers: font-semibold, mb-2
- Animation buttons: Full-width, text-left, py-3 px-4
- Icon on left, label in center, trigger indicator on right
- Spacing between sections: mb-6

**Settings Panel**
- Accordion-style sections
- Toggle switches for features
- Sliders for animation speed/intensity
- Form elements: gap-4 spacing

### Navigation & Headers

**Top App Bar**
- Height: h-16
- Padding: px-6
- Contents: Logo/title (left), status indicators (center), settings icon (right)
- Sticky positioning on mobile

**Tab Navigation (Mobile only)**
- Fixed bottom bar
- Height: h-16
- Three equal-width tabs with icons + labels
- Active tab indicator with slide animation

---

## Interactions & Animations

**Use Sparingly - Only Where Essential:**

1. **Avatar Response Feedback**
   - Subtle glow pulse when AI is thinking (canvas overlay)
   - Smooth emotion transitions (1s ease-in-out)

2. **Chat Message Entry**
   - Slide-up with fade (200ms) for new messages
   - Scroll-to-bottom smooth transition

3. **Button States**
   - Scale: hover:scale-105 (100ms)
   - Disabled state: opacity-50

4. **Panel Transitions**
   - Slide-in/out for mobile drawers (300ms ease-out)
   - Fade backdrop when panels open

**No animations on:**
- Emotion state changes in UI
- Animation trigger buttons
- Static text/labels
- Status indicators

---

## Responsive Breakpoints

- Mobile: Default (< 768px) - Single column, tab navigation
- Tablet: md (768px - 1024px) - Stacked viewport + chat
- Desktop: lg (1024px+) - Side-by-side split pane

---

## Images

**No hero images required.** This is a functional application focused on the 3D avatar itself.

**Avatar Placeholder/Loading State:**
- Gradient mesh or wireframe silhouette while VRM loads
- Positioned center of viewport
- Maintains aspect ratio

**Optional Enhancement:**
- Small avatar thumbnail in chat header (64x64px, rounded-full)
- Shows current emotion state as visual reference

---

## Accessibility Notes

- All controls have clear focus indicators (ring-2 ring-offset-2)
- Chat messages use semantic HTML with proper ARIA labels
- Keyboard shortcuts for common actions (Space: trigger last gesture, E: emotion panel)
- Screen reader announcements for emotion/animation changes
- Minimum touch target: 44x44px for all interactive elements
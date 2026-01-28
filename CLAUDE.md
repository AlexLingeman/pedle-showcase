# Pedle Design System - Claude Integration Guide

## Quick Reference

**Figma Source:** https://www.figma.com/design/4Zj18uPZq0Nr7vZHTbiMIf/Pedle-Design-System

**Full Rules:** See `.cursor/rules/design_system_rules.mdc`

---

## Tech Stack

- **Framework:** React 19.2 + TypeScript 5.9
- **Styling:** Tailwind CSS v4
- **Build:** Vite 7.2
- **Font:** Lexend (Google Fonts)

---

## Color Tokens

```typescript
darkBlue: '#0f2a40'       // Primary background
cardBackground: '#203854' // Cards, default buttons
yellow: '#ffe600'         // Mute, active states
blue: '#38aaff'           // Record, info
green: '#14cc00'          // Play, success
red: '#ff0000'            // Close, error
white: '#ffffff'          // Text on dark
black: '#000000'          // Icons
```

---

## Components

All components in `/src/components/PedleDesignSystem.tsx`:

| Component | Usage |
|-----------|-------|
| `BottomBarButton` | 120px circular buttons with variants |
| `NavigationBar` | Full-width control bar |
| `Card` | 400×340px info card |
| `AgendaRow` | Task list item with checkbox |

**Button Variants:** `default` | `mute` | `record` | `play` | `close`

---

## Icons

Inline SVG components: `MuteIcon`, `RecordIcon`, `SettingsIcon`, `MinusIcon`, `PlusIcon`, `LeftIcon`, `RightIcon`, `PlayIcon`, `CloseIcon`, `CheckedIcon`, `UncheckedIcon`, `MessageIcon`

---

## Styling Pattern

Use Tailwind with arbitrary values:

```typescript
className="bg-[#0f2a40] w-[120px] h-[120px] rounded-full"
className="text-[38px] font-semibold font-['Lexend',sans-serif]"
```

---

## Figma Integration

1. Use `mcp__figma__get_design_context` to extract component details
2. Map Figma colors → color tokens
3. Use exact pixel dimensions with Tailwind `[]` syntax
4. Export SVGs as React icon components
5. Apply hover/active states: `hover:scale-105 active:scale-95`

---

## Accessibility First

- Large buttons: 120px minimum
- Large text: 38px+ for primary content
- High contrast colors
- Clear visual feedback on interactions

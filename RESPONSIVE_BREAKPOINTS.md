# Responsive Design Breakpoints Reference

## Tailwind CSS Breakpoints Used

| Breakpoint | Screen Size | Device Type | Usage |
|-----------|-----------|-----------|-------|
| Default | < 640px | Mobile Phone | Small screens, single columns |
| `sm:` | ≥ 640px | Landscape Phone / Small Tablet | 2 columns, adjusted spacing |
| `md:` | ≥ 768px | Tablet | 3-4 columns, larger text |
| `lg:` | ≥ 1024px | Desktop / Large Tablet | 4-6 columns, full design |
| `xl:` | ≥ 1280px | Large Desktop | Maximum width layouts |

---

## Device Coverage

### Mobile Devices (< 640px)
- iPhone SE (375px)
- iPhone 13/14/15 (390px)
- iPhone 13/14/15 Pro Max (430px)
- Small Android phones (360-400px)
- **Strategy**: Compact single-column layouts, reduced text sizes, optimized spacing

### Tablets (640px - 1024px)
- iPad (768px) - `sm:` and `md:` breakpoints
- iPad Air (820px) - `md:` and `lg:` breakpoints
- iPad Pro (1024px) - Full `lg:` breakpoint
- Android tablets (600-900px)
- **Strategy**: 2-column layouts at `sm:`, transitioning to 3-column at `lg:`

### Desktop (1024px+)
- Laptops and desktops
- Larger tablets in landscape
- **Strategy**: Full 4-6 column layouts, maximum spacing

---

## Specific Component Breakpoint Usage

### Hero Slider
```
Height: h-[350px] → sm:h-[480px] → md:h-[540px] → lg:h-[620px]
Title: text-2xl → sm:text-4xl → md:text-5xl → lg:text-6xl
Feature Grid: grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-4
```

### Facilities Grid
```
Grid: grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-3
Image Height: h-40 → sm:h-48
Modal Padding: p-4 → sm:p-6 → lg:p-8
```

### Key Stats
```
Grid: grid-cols-2 → sm:grid-cols-3 → md:grid-cols-4 → lg:grid-cols-6
Icon Size: w-10 → sm:w-12
Value Text: text-xl → sm:text-2xl → md:text-3xl
```

### Navigation
```
Logo Size: w-10 → sm:w-12 → sm:w-14
Menu: hidden xl:flex (desktop only)
Mobile Drawer: Always available on xl:
```

### Footer
```
Layout: grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-5
Gap: gap-4 → sm:gap-6 → lg:gap-8
Text Size: text-[11px] → sm:text-xs
```

### Gallery
```
Grid: grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-4
Item Height: h-48 → sm:h-64
Lightbox Height: max-h-[60vh] → sm:max-h-[75vh]
```

---

## Mobile-First Design Approach

All styles follow a mobile-first methodology:

1. **Default styles** = Mobile optimization (< 640px)
2. **sm:** prefix = Small screens (640px+)
3. **md:** prefix = Medium screens (768px+)
4. **lg:** prefix = Large screens (1024px+)

This ensures:
- ✅ Smaller file sizes on mobile
- ✅ Progressive enhancement
- ✅ Better performance on slower networks
- ✅ Graceful scaling up to larger screens

---

## Media Query Equivalent

The Tailwind breakpoints compile to these CSS media queries:

```css
/* Mobile (default styles) */
@media (min-width: 640px) {
  /* sm: styles */
}

@media (min-width: 768px) {
  /* md: styles */
}

@media (min-width: 1024px) {
  /* lg: styles */
}

@media (min-width: 1280px) {
  /* xl: styles */
}
```

---

## Testing Checklist

- [ ] Test all components at 375px (iPhone SE)
- [ ] Test all components at 640px (Landscape phone)
- [ ] Test all components at 768px (Tablet)
- [ ] Test all components at 1024px (Desktop)
- [ ] Test all components at 1280px+ (Large desktop)
- [ ] Test landscape orientation on mobile
- [ ] Test on real devices if possible
- [ ] Check touch targets are 40px minimum
- [ ] Verify text readability at all sizes
- [ ] Test modals on small screens

---

## Responsive Features Summary

### Typography Scaling
- Titles scale from `text-2xl` → `lg:text-6xl`
- Body text scales from `text-[11px]` → `text-base`
- All text maintains hierarchy across breakpoints

### Grid Layouts
- Single column on mobile
- 2 columns on tablets
- 3-6 columns on desktop
- Smooth transitions between breakpoints

### Spacing
- Compact on mobile: `p-2`, `p-3`, `gap-2`
- Comfortable on tablet: `p-4`, `gap-3`
- Generous on desktop: `p-6`, `p-8`, `gap-4`, `gap-6`

### Touch Targets
- All buttons and clickable elements ≥ 40px on mobile
- Proper spacing between interactive elements
- Accessible to users with varying precision needs

---

## No Custom Breakpoints Needed

✅ All improvements use Tailwind's default breakpoints
✅ No custom configuration required
✅ Works out-of-the-box with Tailwind v4
✅ Compatible with all modern browsers

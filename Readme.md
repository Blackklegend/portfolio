# Vitor Portfolio - Technical Specification

---

## Component Inventory

### shadcn/ui Components (Built-in)
| Component | Purpose | Customization |
|-----------|---------|---------------|
| Button | CTAs, form submit, navigation | Pill shape (rounded-full), custom colors |
| Card | Project cards, skill cards | Dark theme styling |
| Badge | Technology tags, status indicators | Custom colors |
| Separator | Section dividers | Custom opacity |
| Sheet | Mobile navigation drawer | Dark theme |

### Custom Components
| Component | Purpose | Location |
|-----------|---------|----------|
| Navigation | Fixed header with scroll effect | `src/components/Navigation.tsx` |
| HeroSection | Full-screen hero with animations | `src/sections/Hero.tsx` |
| AboutSection | Two-column about with stats | `src/sections/About.tsx` |
| SkillsSection | Grid of skill categories | `src/sections/Skills.tsx` |
| ProjectsSection | Featured project cards | `src/sections/Projects.tsx` |
| GitHubSection | Stats and open source info | `src/sections/GitHub.tsx` |
| ContactSection | Contact form and info | `src/sections/Contact.tsx` |
| Footer | Simple footer | `src/sections/Footer.tsx` |
| ScrollReveal | Reusable scroll animation wrapper | `src/components/ScrollReveal.tsx` |
| AnimatedCounter | Number count-up animation | `src/components/AnimatedCounter.tsx` |
| ProjectCard | Individual project display | `src/components/ProjectCard.tsx` |
| SkillCard | Skill category card | `src/components/SkillCard.tsx` |

---

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Page load sequence | Framer Motion | AnimatePresence + staggered variants | Medium |
| Hero text reveal | Framer Motion | y: 100 → 0, opacity: 0 → 1, outExpo easing | Medium |
| Scroll indicator bounce | CSS | @keyframes bounce infinite | Low |
| Navigation background | React state + CSS | useScroll hook, toggle bg class | Low |
| Scroll reveal (sections) | Framer Motion | whileInView, viewport once | Medium |
| Staggered card reveals | Framer Motion | staggerChildren in parent variants | Medium |
| Button hover | CSS/Framer | scale + color transition, 400ms outExpo | Low |
| Card hover lift | CSS | translateY(-4px) + shadow, 500ms | Low |
| Stats counter | Custom hook | useCountUp with requestAnimationFrame | Medium |
| Project image scale | CSS | transform: scale(1.05) on hover | Low |
| Link underline | CSS | ::after pseudo-element width animation | Low |
| Mobile menu slide | Framer Motion | Sheet component + AnimatePresence | Low |

---

## Animation Library Choices

### Primary: Framer Motion
**Rationale**: 
- Native React integration
- Declarative API perfect for component-based animations
- Built-in scroll-triggered animations (whileInView)
- Excellent stagger support
- AnimatePresence for mount/unmount animations

**Use for**:
- Page load animations
- Scroll-triggered reveals
- Staggered list animations
- Mobile menu transitions

### Secondary: CSS Animations
**Rationale**:
- Better performance for simple hover effects
- No JavaScript overhead for basic transitions
- Native browser optimization

**Use for**:
- Button hover states
- Card hover effects
- Link underline animations
- Scroll indicator bounce
- Simple transforms

---

## Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   └── images/
│       ├── hero-bg.jpg
│       ├── project-recipe.jpg
│       ├── project-booking.jpg
│       ├── project-chat.jpg
│       └── project-monitor.jpg
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── ProjectCard.tsx
│   │   └── SkillCard.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── GitHub.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── hooks/
│   │   └── useScrollPosition.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── components/ui/        # shadcn components
├── index.html
├── tailwind.config.js
└── package.json
```

---

## Dependencies

### Core (Auto-installed by init script)
- React 18
- TypeScript
- Vite
- Tailwind CSS 3.4
- shadcn/ui components

### Additional Required
```bash
npm install framer-motion lucide-react
```

### Fonts (Google Fonts via CDN)
- Montserrat (700, 600)
- Inter (400, 500, 600)

---

## Color Configuration (Tailwind)

```javascript
// tailwind.config.js extend colors
colors: {
  background: '#131313',
  foreground: '#fdfdfd',
  'text-muted': '#bbb',
  'text-tertiary': '#4d4d4d',
  'border-white': 'rgba(255,255,255,0.2)',
  'border-black': 'rgba(0,0,0,0.2)',
}
```

---

## Animation Easing Constants

```typescript
// src/lib/animations.ts
export const easings = {
  outExpo: [0.19, 1, 0.22, 1],
  inOutQuint: [0.86, 0, 0.07, 1],
};

export const durations = {
  quick: 0.3,
  standard: 0.5,
  entrance: 0.8,
  slow: 1.2,
};
```

---

## Responsive Strategy

| Breakpoint | Typography Scale | Grid Columns | Section Padding |
|------------|-----------------|--------------|-----------------|
| Mobile (<768px) | 1.5x reduction | 1 | 40px |
| Tablet (768-1023px) | 1.2x reduction | 2 | 60px |
| Laptop (1024-1279px) | 1x | 2-3 | 80px |
| Desktop (1280px+) | 1x | 3 | 100px |

---

## Performance Considerations

1. **Image Optimization**: Use WebP format, lazy loading
2. **Animation Performance**: Only animate transform/opacity
3. **Reduced Motion**: Respect prefers-reduced-motion
4. **Font Loading**: Use font-display: swap
5. **Code Splitting**: Vite handles this automatically

---

# Personal Portfolio

My portfolio with a pixel art aesthetic featuring custom parallax city layers and smooth scrolling.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Deploy the `dist` folder to Netlify (the repo is linked to Netlify - every push to `main` auto-deploys).

## 📋 Project Overview

- **Framework**: React 19 + TypeScript + Vite
- **Purpose**: Personal portfolio showcasing projects, tech stack, and creative design
- **Style**: Pixel art aesthetic with retro cityscape parallax hero

## 📦 Key Packages

| Package       | Purpose                                                           |
| ------------- | ----------------------------------------------------------------- |
| lenis         | Smooth scrolling - provides a premium, buttery-smooth scroll feel |
| motion        | Parallax animations, springs, animated transforms                 |
| @mui/material | UI components and layout system                                   |

## How the Parallax Works

The backdrop is `position: fixed`; the near skyline is a normal-flow `100svh` section that doubles as the scroll target, so parallax progress runs for exactly one viewport. The body starts at that skyline's ground line and scrolls at the same speed, which makes the junction seamless (the ground in the art is the same `#010127` as the page).

```javascript
const { scrollYProgress } = useScroll({
  target: foregroundRef,
  offset: ["start start", "end start"], // 0 -> 1 over one viewport of scroll
});

const city1Y = useTransform(scrollYProgress, [0, 1], ["0vh", "-46vh"]);
const city4Y = useTransform(scrollYProgress, [0, 1], ["0vh", "-88vh"]);
```

- Distances are in `vh`, so the composition works the same on every screen size.
- Transforms read `scrollYProgress` directly. Lenis already smooths the scroll, so the backdrop and the in-flow skyline share one clock — adding a spring on top makes the backdrop trail the page and exposes the bottom of the art.
- Backdrop layers are promoted with `will-change: transform`, so scrolling is compositor-only and the art is never re-rasterised per frame.
- Motion runs regardless of the OS "reduce motion" setting, because the hero is the point of the site.

Each city layer moves at a different speed - farther layers move slower, closer layers move faster.

## 🎨 Key Features

- **Multi-layer parallax hero**: 4 parallaxing skylines + sky/stars/moon, with the near city in the page flow
- **Smooth scroll with Lenis**: `lerp`-based smoothing, tuned to feel smooth without lag
- **Pixel-perfect rendering**: `imageRendering: pixelated` preserves pixel art quality
- **Grouped tech stack**: Frontend / Backend / Tools rows with self-hosted, full-colour icons
- **Project cards**: tags, whole-card links and per-card demo/source buttons
- **Responsive + accessible**: keyboard focus styles, reduced-motion support, 100 Lighthouse accessibility
- **Social previews**: Open Graph/Twitter meta and a generated `public/og.png`

## 📁 Project Structure

```bash
src/
├── pages/
│   └── Home.tsx                        # Home view - fixed hero + spacer + content
├── components/
│   ├── hero/
│   │   ├── HeroParallaxBackground.tsx  # Parallax layers (city1-4, sky, moon, stars)
│   │   ├── HeroForeground.tsx          # Near skyline in the page flow; body starts at its ground line
│   │   ├── HeroIntro.tsx               # Name, buried behind the cities
│   │   ├── ScrollCue.tsx               # Yellow scroll hint, hides on scroll
│   │   └── StarCanvas.tsx              # Canvas-rendered starfield (DPR aware)
│   ├── projects/
│   │   ├── ProjectSection.tsx          # Projects grid/section
│   │   └── ProjectCard.tsx             # Individual project card component
│   ├── NavBar.tsx                      # Fixed nav with scroll-spy
│   ├── MainContent.tsx                 # Content container (Projects, TechStack, Footer)
│   ├── TechStack.tsx                   # Grouped tech stack display
│   └── Footer.tsx                      # Footer with social links
├── hooks/
│   └── useParallaxScroll.tsx           # Scroll-to-Y transforms for parallax layers
├── data/
│   ├── profile.ts                      # Name, socials, resume link (add yours here)
│   ├── techStacks.tsx                  # Tech stack data (category, core flag, icons)
│   └── projects.tsx                    # Projects data (title, description, tags, links)
├── styles/
│   └── sections.ts                     # Shared section heading styles
├── assets/
│   └── icons/                          # Self-hosted devicon SVGs
├── images/
│   ├── hero/                           # Parallax layer images
│   └── project/                        # Project screenshots (WebP)
├── App.tsx                             # Root app component + Lenis setup
├── main.tsx                            # React entry point
├── index.css                           # Global styles, Lenis CSS, reduced motion
└── App.css                             # Layout, hero, cards, tech stack, scrollbar
```

## 🔧 Notes for Future You

- **Profile details**: `src/data/profile.ts` - set `resumeUrl` and the Resume button appears in the nav.
- **Fonts**: Jersey 15 is self-hosted (`src/assets/fonts`), so first paint never waits on Google Fonts.
- **Parallax speeds**: edit `src/hooks/useParallaxScroll.tsx` to change how fast each layer moves.
- **Add a parallax layer**: copy an existing `<motion.img>` pattern in `HeroParallaxBackground.tsx`.
- **Image assets**: hero images are PNG (pixel art); project screenshots are WebP, capped at 1200px wide at quality 90.
- **Deployment**: GitHub repo is linked to Netlify - every push to `main` auto-deploys the site.
- **Social preview**: replace `/og.png` and update `og:image` to an absolute URL once the domain is known.

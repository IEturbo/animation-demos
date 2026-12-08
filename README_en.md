# Animation Demos Showcase

A showcase that systematically demonstrates the core capabilities of mainstream open-source animation libraries. Each library provides 3–5 curated demos in a side-by-side "code + live preview" layout, serving as a reference for choosing and learning animation techniques.

[中文文档](./README.md)

## Tech Stack

- React 18 + TypeScript + Vite
- pnpm workspace monorepo
- Hash routing (react-router-dom v6 HashRouter)
- prism-react-renderer (syntax highlighting)
- CSS Variables theming (no heavy UI framework dependency)

## Getting Started

```bash
pnpm install          # install all workspace dependencies
pnpm dev              # start the site (default http://localhost:5173)
pnpm build            # type-check + build the site into packages/site/dist
```

All demos are rendered through the aggregated site; just visit the corresponding route, for example:

```
http://localhost:5173/#/library/gsap/ScrollTrigger
http://localhost:5173/#/library/react-spring/UseSpring
```

## Project Structure

```
animation-demos/
├── pnpm-workspace.yaml
├── package.json                 # root workspace scripts
├── tsconfig.base.json           # shared TS config (with @shared / @demos/* path mapping)
├── scripts/
│   └── create-demo.ts           # scaffold generator for a new library
└── packages/
    ├── shared/                  # common layer: type contract + UI components + theme
    │   ├── types.ts             # DemoModule / DemoDef / CategoryKey
    │   ├── components/          # DemoLayout / CodePanel / PreviewPanel, etc.
    │   └── styles/base.css      # CSS Variables theme
    ├── site/                    # the site app (aggregates all demos)
    │   └── src/
    │       ├── registry.ts      # static registry of all DemoModules
    │       ├── categories.ts    # 11 category definitions
    │       ├── route/           # centralized Hash routing config
    │       ├── pages/           # Home / Category / Library / DemoView
    │       └── utils/getDemoSource.ts  # collects demo source strings at build time
    └── demos/                   # one standalone package per animation library
        ├── framer-motion/
        ├── gsap/
        ├── animejs/
        ├── lottie/
        ├── aos/
        ├── react-spring/
        ├── react-transition-group/
        ├── motion/
        ├── animate-css/
        └── svgjs/
```

## Libraries Covered

| Category | Library | Demos | Highlights |
|----------|---------|-------|-----------|
| React | Framer Motion | 5 | enter/exit, layout animation, gestures, stagger, shared layout |
| React | React Spring | 5 | useSpring / useSprings / useTrail / useTransition / useChain |
| React | React Transition Group | 4 | CSSTransition, collapse, list transitions, SwitchTransition |
| JS engine | GSAP | 5 | tweening, timeline, ScrollTrigger, Flip, stagger |
| JS engine | Anime.js | 4 | basic animation, stagger, SVG stroke, timeline |
| JS engine | Motion (One) | 4 | native animate / stagger / inView / spring API |
| CSS | Animate.css | 3 | entrances, exits, CSS-variable customization |
| SVG | SVG.js | 4 | shape drawing, path morph, timeline, event interaction |
| Vector | Lottie | 3 | JSON animation rendering, playback control, dynamic loading |
| Scroll | AOS | 3 | fade, directional animations, custom parameters |

The category system has 11 categories (react / js / css / svg / vector / canvas / scroll / physics / text / data / native); 7 are covered so far, with canvas, physics, text, data and native left for later batches.

## What Each Library Does and Focuses On

### React

**Framer Motion** — The most mainstream declarative animation library in the React ecosystem, built on a spring physics model.
- Capabilities: `motion.*` components take `initial / animate / exit` directly; `AnimatePresence` handles unmount animations; the `layout` prop auto-tweens size/position changes (FLIP built in); `whileHover / whileTap / drag` gestures; `variants` for orchestration and staggering.
- Focus: developer experience and "declarative + almost-magical layout animation", with little to no manual DOM measuring.
- Demos here: enter/exit, layout animation, gesture interaction, stagger orchestration, shared layout transition.

**React Spring** — A React animation library centered on spring physics, deeply integrated with the render loop.
- Capabilities: `useSpring` (single element), `useSprings` (batch), `useTrail` (chained trail), `useTransition` (enter/exit), `useChain` (sequence multiple springs); imperative control via `api.start / pause / resume / stop`.
- Focus: every motion is driven by physical parameters (tension / friction / mass), so it settles naturally and can be interrupted and resumed, without relying on keyframe durations.
- Demos here: cover the 5 core hooks above.

**React Transition Group** — React's early official transition approach; essentially a "lifecycle className state machine".
- Capabilities: `CSSTransition` applies different classes across enter / entering / entered / exit / exiting / exited; `TransitionGroup` manages lists; `SwitchTransition` controls how old/new views swap (out-in / in-out); callbacks like `onEnter` can also manipulate DOM sizes directly.
- Focus: it does no interpolation itself — the animation is fully delegated to CSS transitions while the library only handles state, so it is tiny and low-friction.
- Demos here: fade, collapse panel, list add/remove, view switch.

### JS Engines

**GSAP** — The industry's most powerful general-purpose animation engine, able to tween almost any object/property.
- Capabilities: `gsap.to / from / fromTo` basic tweens; `timeline` for sequential and parallel orchestration; a rich plugin ecosystem — `ScrollTrigger` (scroll-linked), `Flip` (auto layout tweening), `Draggable`, `TextPlugin`, etc.; `stagger` for batch offsets.
- Focus: capability ceiling and precise control (timelines, easing, plugins), suited to complex production-grade animation; the core is free while some advanced plugins moved to a membership model.
- Demos here: basic tween, timeline, ScrollTrigger, Flip, stagger.

**Anime.js** — A lightweight general tweening library with a concise API.
- Capabilities: `anime({ targets, ...props })` — one function handles CSS / transform / SVG / DOM attribute / plain-object numeric tweens; `stagger`; `timeline`; friendly support for SVG stroke drawing (stroke-dashoffset) and paths.
- Focus: small size + low learning cost, driving batches declaratively via the `targets` selector, good for small-to-medium interactions and SVG animation.
- Demos here: basic animation, stagger, SVG stroke, timeline.

**Motion (One)** — A vanilla JS animation engine from the author of Framer Motion, built around "small size + high performance".
- Capabilities: `animate(el, keyframes, options)` tweens DOM elements directly; `stagger` delay; `inView` (IntersectionObserver trigger) and `scroll` (scroll progress); `spring` physics easing; uses the native browser WAAPI where possible.
- Focus: no framework dependency, tree-shakable, small bundle (as little as ~4KB), bringing Framer Motion's capabilities down to vanilla JS.
- Demos here: animate basics, stagger, inView, spring.

### CSS

**Animate.css** — A pure-CSS class-based animation library, no JS at all.
- Capabilities: 90+ built-in animations (attention seekers / entrances / exits); add `animate__animated` + `animate__<name>` to play; customize via the CSS variables `--animate-duration / --animate-delay / --animate-repeat`.
- Focus: out-of-the-box and zero logic, driven purely by adding/removing classes, great for quickly adding entrance/attention effects.
- Demos here: entrance set, exit set, CSS-variable customization.

### SVG

**SVG.js** — A lightweight yet complete SVG DOM manipulation library with a built-in animation Runner / Timeline.
- Capabilities: a chainable API to create and manipulate rect / circle / path / polygon and more; `.animate()` returns a Runner to tween attributes/position/size, `.loop()` repeats; `draw.timeline()` lets multiple elements share one timeline with unified play/pause/stop; element-level `on / off` events.
- Focus: combining "SVG structure manipulation" and "SVG animation" in one chainable API, ideal for graphics that mix programmatic generation with motion.
- Demos here: basic shapes + animate, path morph, timeline orchestration, event interaction.

### Vector

**Lottie** — Renders JSON animations exported from After Effects.
- Capabilities: `lottie.loadAnimation({ animationData | path })` plays designer-authored vector animations; playback control via `play / pause / stop / setSpeed / goToAndStop`; supports swapping data sources dynamically.
- Focus: carrying high-quality, complex designer animations in a tiny JSON with consistent cross-platform rendering, replacing GIFs/video; the animation itself comes from design tooling rather than code.
- Demos here: basic playback, playback control, dynamic loading.

### Scroll

**AOS (Animate On Scroll)** — A declarative scroll-entrance animation library.
- Capabilities: add `data-aos="fade-up"` and similar attributes to an element for a scroll-entrance effect; fine-tune with `data-aos-delay / data-aos-duration / data-aos-anchor-placement`; control with `AOS.init / refresh / refreshHard`.
- Focus: "zero code, attributes only" scroll-triggered entrances, with config concentrated on duration / easing / offset / anchor-placement; note that 2.3.x only listens to window scroll, so in-container scrolling needs `refreshHard` to recompute.
- Demos here: fade animations, directional animations, custom parameters.

## Interface Contract

Each demo package's `index.ts` must default-export an object conforming to `DemoModule`:

```typescript
export interface DemoModule {
  library: string;    // display name in the UI, may contain spaces/punctuation (e.g. "Framer Motion")
  slug: string;       // URL/directory slug, must exactly match the package directory name (e.g. "framer-motion")
  category: CategoryKey;
  description: string;
  docsUrl: string;
  githubUrl: string;
  demos: DemoDef[];   // 3–5 curated demos
}

export interface DemoDef {
  id: string;         // PascalCase, and equal to the source filename (without extension), used by the source glob
  title: string;
  description: string;
  component: React.ComponentType;
}
```

The site registers modules statically via [registry.ts](packages/site/src/registry.ts), and [getDemoSource.ts](packages/site/src/utils/getDemoSource.ts) uses `import.meta.glob` to collect demo source strings at build time — no need to hand-maintain code text.

## Adding a Library

```bash
pnpm new-demo pixijs canvas PixiJS
# generates packages/demos/pixijs/{package.json,tsconfig.json,index.ts,src/Example.tsx}
```

Then:

1. Add the animation library itself to `dependencies` in `packages/demos/<name>/package.json`;
2. Replace the example components under `src/` with real demos;
3. `import` it in `packages/site/src/registry.ts` and append it to the `allModules` array;
4. Verify with `pnpm install && pnpm dev`.

## Development Conventions

- **Encoding**: all source files are UTF-8 (no BOM) with CRLF line endings; `create-demo.ts` already enforces CRLF on generation.
- **Naming**: `DemoModule.slug` == package directory name; `DemoDef.id` == component filename (PascalCase). Together they drive the source glob match; a mismatch makes the code panel show "Source not found".
- **Side-effect cleanup**: demo components must release animation/timer/observer side effects in `useEffect` cleanup, so old animations don't keep running after switching demos. Watch out for library-specific traps:
  - react-spring v9's `SpringRef.start()` returns `AsyncResult[]` (an array, not a Promise) — don't `await` it in a loop; use the built-in `loop` prop instead;
  - svg.js v3's `runner.timeline()` returns `null` after a one-shot animation finishes — use `runner.timeline()?.stop()` in cleanup.

## Routing

```
/#/                          Home (category overview grid)
/#/category/:category        libraries under a category
/#/library/:library          demo list of a library
/#/library/:library/:demoId  a single demo (code + preview)
```

Defined centrally in [packages/site/src/route](packages/site/src/route).

## Notes

- Pure client-side rendering, no SSR.
- Demo packages are resolved through Vite's `@demos/*` alias, so there is no need to declare each one in site/package.json dependencies.
- Theming is provided via CSS Variables with light/dark modes, see [packages/shared/styles/base.css](packages/shared/styles/base.css).

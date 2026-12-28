# TypographicLotus (Monochrome Standalone Extract)

Self-contained holographic text-based lotus component built from **22,918 desktop / 7,616 mobile** tiny monospace characters (`~4–9px` screen size) rendered in a single GPU-instanced WebGL draw call.

Palette: **strict monochrome** (`#FFFFFF`, `#E2E2E2`, `#BEBEBE`, `#808080`, `#3F3F3F`) with zero blue, cyan, purple, or saturated hues. Requires **no global CSS changes**.

## Files to Copy

Copy the entire `TypographicLotus/` folder into your React project (for example `src/components/TypographicLotus/`):

- `index.js` — Barrel export
- `TypographicLotusCanvas.jsx` — Drop-in component with pointer tracking, `IntersectionObserver` pausing, `prefers-reduced-motion`, mobile density scaling, and WebGL error boundary
- `TypographicLotusMesh.jsx` — Single-draw-call `InstancedBufferGeometry` + sparse spring-damper glyph scatter & reconstruction physics
- `lotusShaders.js` — GLSL vertex & fragment shaders (breathing bloom, `4–9px` resolution clamping, mipmap-safe UV inset, monochrome silver-white shimmer)
- `lotusTextLayout.js` — Procedural 3D lotus core + 4 staggered rings (36 petals) filled along curved vein flows, sorted back-to-front by Z
- `glyphAtlas.js` — `1024×1024` `8×8` high-DPI monospace font atlas generator

## Dependencies & Install Command

```bash
# React 19 (matches this repository)
npm install three @react-three/fiber

# If your target project uses React 18 instead:
npm install three @react-three/fiber@^8.17.10
```

*(Optional)* Load **IBM Plex Mono** from Google Fonts (or pass your own `fontFamily` prop). Without it, the atlas falls back cleanly to `ui-monospace, monospace`.

## Minimal Integration Example

```jsx
import TypographicLotusCanvas from './components/TypographicLotus';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100svh', background: '#050505' }}>
      <TypographicLotusCanvas
        background="#050505"
        style={{ position: 'absolute', inset: 0 }}
      />

      {/* Your existing hero content layered above */}
      <div style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
        <h1>Rapi</h1>
      </div>
    </section>
  );
}
```

> **Pointer note:** If you layer content directly above the canvas, give decorative wrappers `pointerEvents: 'none'` (and `pointerEvents: 'auto'` on links/buttons) so mouse movement reaches the lotus container for glyph scattering.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `background` | `string` | `'transparent'` | Hex background or `'transparent'` to overlay any dark surface |
| `interactive` | `boolean` | `true` | Enables cursor proximity glyph scattering & reconstruction |
| `enableParallax` | `boolean` | `true` | Enables gentle cursor-driven camera tilt |
| `scrollProgressRef` | `React.RefObject<number>` | `undefined` | Optional `0..1` ref to drive scroll bloom & fade |
| `fontFamily` | `string` | `'"IBM Plex Mono", ui-monospace, monospace'` | Font used to rasterize the 8×8 glyph atlas |
| `className` | `string` | `''` | Optional class on the wrapper `<div>` |
| `style` | `React.CSSProperties` | `undefined` | Optional inline style overrides on the wrapper `<div>` |

## Notes

- Zero global CSS modifications are needed.
- On Next.js App Router, add `'use client';` at the top of `TypographicLotusCanvas.jsx` and `TypographicLotusMesh.jsx` or import dynamically with `{ ssr: false }`.
- To render the lotus inside an existing `<Canvas>`, import `TypographicLotusMesh` directly from `./components/TypographicLotus`.

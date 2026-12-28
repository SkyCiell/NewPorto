import { ATLAS_COLS, ATLAS_ROWS } from './glyphAtlas';

export const lotusVertexShader = /* glsl */ `
  attribute vec3 aOrigin;
  attribute vec3 aOffset;
  attribute float aGlyph;
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aAlpha;
  attribute float aRing;
  attribute float aSeed;
  attribute float aEdge;
  attribute float aScatter;

  uniform float uTime;
  uniform float uReduced;
  uniform float uScrollProgress;
  uniform float uViewportHeight;
  uniform float uFovTan;
  uniform float uIsLight;

  varying vec2 vAtlasUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vScatter;
  varying float vEdge;

  void main() {
    float activeMotion = 1.0 - uReduced;
    float s = uScrollProgress * activeMotion;

    // Gentle living breathing bloom pulsation + optional scroll-driven bloom opening
    float ringPhase = aRing * 0.62;
    float breath = (aRing > 4.5)
      ? 0.0
      : sin(uTime * 0.72 - ringPhase) * 0.028 * activeMotion;
    float scrollBloom = s * (0.14 + aRing * 0.095);

    vec3 basePos = aOrigin;
    basePos.xy *= (1.0 + breath + scrollBloom);

    float twist = s * (0.08 + aRing * 0.032);
    float ct = cos(twist);
    float st = sin(twist);
    basePos.xy = mat2(ct, -st, st, ct) * basePos.xy;
    basePos.z += cos(uTime * 0.58 + aSeed) * 0.020 * activeMotion + s * (0.65 - aRing * 0.08);
    basePos.y += s * 0.16;

    // Subtle slow orbital float on outer microscopic text drift
    if (aRing > 4.5) {
      float driftAngle = uTime * 0.04 * activeMotion;
      float ca = cos(driftAngle);
      float sa = sin(driftAngle);
      basePos.xy = mat2(ca, -sa, sa, ca) * basePos.xy;
      basePos.y += sin(uTime * 0.52 + aSeed) * 0.075 * activeMotion;
    }

    vec3 worldCenter = basePos + aOffset;

    // Clamp rendered screen size so characters strictly stay crisp ~4-9px across resolutions
    vec4 mvCenter = viewMatrix * vec4(worldCenter, 1.0);
    float distToCam = max(0.5, -mvCenter.z);
    float worldPerPx = (2.0 * distToCam * uFovTan) / max(320.0, uViewportHeight);
    float minWorldSize = 5.4 * worldPerPx;
    float maxWorldSize = 11.4 * worldPerPx;
    float clampedSize = clamp(aSize * (1.0 + aScatter * 0.22), minWorldSize, maxWorldSize);

    // Organic rotation when scattered; upright crisp readability when resting in the lotus
    float spin = aScatter * (sin(aSeed * 3.0) >= 0.0 ? 1.0 : -1.0) * 3.2 +
                 sin(uTime * 0.65 + aSeed) * 0.05 * activeMotion * (1.0 - aScatter);
    float cs = cos(spin);
    float sn = sin(spin);
    vec2 rotated = mat2(cs, -sn, sn, cs) * (position.xy * clampedSize);

    vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 vertexWorld = worldCenter + camRight * rotated.x + camUp * rotated.y;

    gl_Position = projectionMatrix * viewMatrix * vec4(vertexWorld, 1.0);

    // Inset UV slightly inside cell so mipmaps never bleed neighboring glyph strokes
    float col = mod(aGlyph, ${ATLAS_COLS.toFixed(1)});
    float row = floor(aGlyph / ${ATLAS_COLS.toFixed(1)});
    float cellW = 1.0 / ${ATLAS_COLS.toFixed(1)};
    float cellH = 1.0 / ${ATLAS_ROWS.toFixed(1)};
    vec2 insetUv = mix(vec2(0.03), vec2(0.97), uv);

    vAtlasUv = vec2(
      (col + insetUv.x) * cellW,
      1.0 - (row + (1.0 - insetUv.y)) * cellH
    );

    // Subtle monochrome silver-to-white (or graphite-to-charcoal on light ground) shimmer wave
    float wave = 0.5 + 0.5 * sin(uTime * 1.1 - length(aOrigin.xy) * 1.45 + aSeed * 0.25);
    vec3 shimmerHighlight = mix(vec3(0.84), vec3(0.08), uIsLight);
    vec3 scatterPeak = mix(vec3(1.0), vec3(0.04), uIsLight);

    vec3 colOut = mix(aColor, shimmerHighlight, wave * 0.26 * activeMotion * (0.35 + 0.65 * aEdge));
    colOut = mix(colOut, scatterPeak, clamp(aScatter * 0.92, 0.0, 0.92));

    vColor = colOut;
    float scrollFade = 1.0 - smoothstep(0.58, 1.0, s);
    vAlpha = aAlpha * scrollFade;
    vScatter = aScatter;
    vEdge = aEdge;
  }
`;

export const lotusFragmentShader = /* glsl */ `
  uniform sampler2D uAtlas;
  varying vec2 vAtlasUv;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vScatter;
  varying float vEdge;

  void main() {
    float mask = texture2D(uAtlas, vAtlasUv).a;
    // Balanced antialiased cutoff preserves tiny 4-9px letterforms cleanly
    float sharp = smoothstep(0.14, 0.56, mask);
    if (sharp < 0.02) discard;

    vec3 finalCol = clamp(vColor * (1.0 + vEdge * 0.14 + vScatter * 0.28), 0.0, 1.0);
    gl_FragColor = vec4(finalCol, sharp * vAlpha);
  }
`;

import * as THREE from 'three';
import {
  getGlyphIndex,
  CORE_TOKENS,
  PETAL_TOKENS,
  RIM_TOKENS,
} from './glyphAtlas';

/**
 * Generates ~22,918 (desktop) / ~7,616 (mobile) microscopic text glyphs arranged
 * organically along curved botanical petal vein flows in a strict monochrome
 * white / silver / grayscale palette.
 */
export function buildTypographicLotusData(isMobile = false, tone = 'dark') {
  const origins = [];
  const glyphIndices = [];
  const sizes = [];
  const colors = [];
  const alphas = [];
  const ringIds = [];
  const seeds = [];
  const edgeFactors = [];

  // Strict monochrome palette adapted cleanly to dark or light canvas backgrounds
  const isLight = tone === 'light';
  const cDark = new THREE.Color(isLight ? '#171717' : '#3F3F3F');
  const cMid = new THREE.Color(isLight ? '#4A4A4A' : '#808080');
  const cSilver = new THREE.Color(isLight ? '#7A7A7A' : '#BEBEBE');
  const cLight = new THREE.Color(isLight ? '#A8A8A8' : '#E2E2E2');
  const cWhite = new THREE.Color(isLight ? '#D0D0D0' : '#FFFFFF');
  const tmpColor = new THREE.Color();

  let rngState = 133791;
  const rand = () => {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  let coreTokenIdx = 0;
  let coreCharIdx = 0;
  let petalTokenIdx = 0;
  let petalCharIdx = 0;
  let rimTokenIdx = 0;
  let rimCharIdx = 0;

  const nextChar = (kind) => {
    if (kind === 'core') {
      const tok = CORE_TOKENS[coreTokenIdx];
      const ch = tok[coreCharIdx++];
      if (coreCharIdx >= tok.length) {
        coreTokenIdx = (coreTokenIdx + 1) % CORE_TOKENS.length;
        coreCharIdx = 0;
      }
      return ch;
    }
    if (kind === 'rim') {
      const tok = RIM_TOKENS[rimTokenIdx];
      const ch = tok[rimCharIdx++];
      if (rimCharIdx >= tok.length) {
        rimTokenIdx = (rimTokenIdx + 1) % RIM_TOKENS.length;
        rimCharIdx = 0;
      }
      return ch;
    }
    const tok = PETAL_TOKENS[petalTokenIdx];
    const ch = tok[petalCharIdx++];
    if (petalCharIdx >= tok.length) {
      petalTokenIdx = (petalTokenIdx + 1) % PETAL_TOKENS.length;
      petalCharIdx = 0;
    }
    return ch;
  };

  const pushGlyph = (x, y, z, ch, size, color, alpha, ringId, edge) => {
    origins.push(x, y, z);
    glyphIndices.push(getGlyphIndex(ch));
    sizes.push(size);
    colors.push(color.r, color.g, color.b);
    alphas.push(alpha);
    ringIds.push(ringId);
    seeds.push(rand() * Math.PI * 2);
    edgeFactors.push(edge);
  };

  // Classic elevated front view preserving the exact blooming lotus silhouette
  const lotusTiltEuler = new THREE.Euler(0.48, 0, 0);
  const lotusQuat = new THREE.Quaternion().setFromEuler(lotusTiltEuler);
  const lotusScale = isMobile ? 0.50 : 0.94;
  const lotusOffset = new THREE.Vector3(0, isMobile ? -0.04 : -0.10, 0);
  const vLocal = new THREE.Vector3();

  const toWorld = (lx, ly, lz) => {
    vLocal
      .set(lx, ly, lz)
      .multiplyScalar(lotusScale)
      .applyQuaternion(lotusQuat)
      .add(lotusOffset);
    return vLocal;
  };

  // 1. Phyllotaxis spiral lotus core
  const coreCount = isMobile ? 520 : 1250;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < coreCount; i++) {
    const t = i / coreCount;
    const r = 0.02 + Math.sqrt(t) * 0.64;
    const theta = i * goldenAngle + (rand() - 0.5) * 0.05;

    const lx = Math.cos(theta) * r;
    const lz = Math.sin(theta) * r;
    const ly = 0.25 - t * 0.14 + Math.cos(t * Math.PI * 0.5) * 0.09;
    const w = toWorld(lx, ly, lz);

    const ch = nextChar('core');
    tmpColor
      .copy(cWhite)
      .lerp(cLight, t * 0.72)
      .lerp(cSilver, Math.pow(t, 1.25) * 0.85)
      .lerp(cMid, Math.pow(t, 2.2) * 0.45);

    const isStamen = t > 0.72 && rand() > 0.68;
    const sz = isMobile
      ? 0.054 + rand() * 0.018
      : (isStamen ? 0.056 : 0.040) + rand() * 0.018;
    const alpha = isStamen ? 0.94 : 0.48 + (1.0 - t * 0.45) * 0.46;

    pushGlyph(w.x, w.y, w.z + (isStamen ? 0.08 : 0), ch, sz, tmpColor, alpha, 0, 0.9 - t * 0.3);
  }

  // 2. Four staggered blooming petal rings (36 dense filled petals)
  const ringConfigs = [
    {
      ringId: 1,
      count: 6,
      radius: 0.40,
      yBase: 0.12,
      tilt: 0.40,
      length: 1.66,
      maxWidth: 0.88,
      cup: 0.22,
      arch: 0.28,
      tipCurl: 0.10,
      phaseOffset: 0.0,
      streams: isMobile ? 10 : 17,
      samplesPerStream: isMobile ? 20 : 34,
      sizeMin: isMobile ? 0.046 : 0.036,
      sizeMax: isMobile ? 0.064 : 0.056,
      coreMix: 0.95,
      alphaBase: 0.86,
    },
    {
      ringId: 2,
      count: 8,
      radius: 0.54,
      yBase: 0.05,
      tilt: 0.72,
      length: 2.12,
      maxWidth: 1.12,
      cup: 0.26,
      arch: 0.42,
      tipCurl: 0.18,
      phaseOffset: Math.PI / 8,
      streams: isMobile ? 11 : 19,
      samplesPerStream: isMobile ? 22 : 38,
      sizeMin: isMobile ? 0.046 : 0.035,
      sizeMax: isMobile ? 0.064 : 0.055,
      coreMix: 0.78,
      alphaBase: 0.80,
    },
    {
      ringId: 3,
      count: 10,
      radius: 0.66,
      yBase: -0.05,
      tilt: 1.04,
      length: 2.50,
      maxWidth: 1.28,
      cup: 0.28,
      arch: 0.52,
      tipCurl: 0.24,
      phaseOffset: 0.16,
      streams: isMobile ? 10 : 18,
      samplesPerStream: isMobile ? 21 : 36,
      sizeMin: isMobile ? 0.046 : 0.034,
      sizeMax: isMobile ? 0.062 : 0.054,
      coreMix: 0.56,
      alphaBase: 0.72,
    },
    {
      ringId: 4,
      count: 12,
      radius: 0.74,
      yBase: -0.17,
      tilt: 1.32,
      length: 2.74,
      maxWidth: 1.40,
      cup: 0.22,
      arch: 0.56,
      tipCurl: 0.26,
      phaseOffset: Math.PI / 12,
      streams: isMobile ? 9 : 16,
      samplesPerStream: isMobile ? 19 : 34,
      sizeMin: isMobile ? 0.044 : 0.034,
      sizeMax: isMobile ? 0.060 : 0.052,
      coreMix: 0.36,
      alphaBase: 0.64,
    },
  ];

  const pLocal = new THREE.Vector3();
  const petalTiltQuat = new THREE.Quaternion();
  const petalYawQuat = new THREE.Quaternion();
  const xAxis = new THREE.Vector3(1, 0, 0);
  const yAxis = new THREE.Vector3(0, 1, 0);

  ringConfigs.forEach((cfg) => {
    for (let pi = 0; pi < cfg.count; pi++) {
      const angle = (pi / cfg.count) * Math.PI * 2 + cfg.phaseOffset;
      petalTiltQuat.setFromAxisAngle(xAxis, cfg.tilt);
      petalYawQuat.setFromAxisAngle(yAxis, angle);

      for (let si = 0; si < cfg.streams; si++) {
        const sNorm = cfg.streams === 1 ? 0 : (si / (cfg.streams - 1)) * 2.0 - 1.0;
        const absS = Math.abs(sNorm);
        const isRimStream = absS > 0.86;
        const isSpineStream = absS < 0.09;

        const localSamples = Math.max(
          8,
          Math.round(cfg.samplesPerStream * (isRimStream ? 1.0 : 0.84 + 0.16 * (1 - absS)))
        );

        for (let vi = 0; vi < localSamples; vi++) {
          const baseV = 0.03 + (vi / (localSamples - 1)) * 0.965;
          const v = THREE.MathUtils.clamp(baseV + (rand() - 0.5) * 0.018, 0.02, 0.998);

          const lobe = Math.pow(Math.sin(Math.pow(v, 0.72) * Math.PI), 0.74);
          const halfW = Math.max(0.025, cfg.maxWidth * 0.5 * lobe * (1.0 - 0.07 * v * v));

          const veinCurve = sNorm * (0.94 + 0.06 * Math.sin(v * Math.PI));
          const nx = THREE.MathUtils.clamp(
            veinCurve + (rand() - 0.5) * (isRimStream ? 0.025 : 0.055),
            -1.0,
            1.0
          );
          const absNx = Math.abs(nx);

          const lx = nx * halfW;
          const ly = v * cfg.length;
          const spineZ =
            Math.sin(v * Math.PI * 0.93) * cfg.arch -
            Math.pow(Math.max(0, v - 0.60) / 0.40, 2.15) * cfg.tipCurl;
          const bowlZ = (1.0 - nx * nx) * cfg.cup * Math.sin(v * Math.PI);
          const keelZ = Math.exp(-nx * nx * 16.0) * 0.042 * Math.sin(v * Math.PI);
          const lz = spineZ - bowlZ + keelZ + (rand() - 0.5) * 0.018;

          pLocal.set(lx, ly, lz);
          pLocal.applyQuaternion(petalTiltQuat);
          pLocal.z += cfg.radius;
          pLocal.y += cfg.yBase;
          pLocal.applyQuaternion(petalYawQuat);
          const w = toWorld(pLocal.x, pLocal.y, pLocal.z);

          const isEdge = isRimStream || absNx > 0.80 || v > 0.88;
          const edgeScore = Math.min(
            1.0,
            Math.max(absNx * 0.92, THREE.MathUtils.smoothstep(v, 0.76, 1.0))
          );

          const ch = isEdge ? nextChar('rim') : nextChar('petal');

          // Monochrome value hierarchy: charcoal base -> mid gray -> brushed silver -> crisp white rim/tip
          tmpColor.copy(cDark).lerp(cMid, 0.28 + cfg.coreMix * 0.42 + v * 0.34);

          if (isSpineStream) {
            tmpColor.lerp(cSilver, 0.38 + cfg.coreMix * 0.28);
          }
          if (isEdge) {
            tmpColor
              .lerp(cSilver, 0.65)
              .lerp(cLight, THREE.MathUtils.smoothstep(v, 0.58, 1.0) * 0.58);
            if (v > 0.92 || (absNx > 0.93 && v > 0.45)) {
              tmpColor.lerp(cWhite, 0.52);
            }
          }

          const depthLum = THREE.MathUtils.clamp((w.z + 2.4) / 4.2, 0.28, 1.0);
          tmpColor.multiplyScalar(0.62 + depthLum * 0.44);

          const sizeT = isEdge
            ? 0.62 + rand() * 0.34
            : isSpineStream
              ? 0.58 + rand() * 0.36
              : rand();
          const size = THREE.MathUtils.lerp(cfg.sizeMin, cfg.sizeMax, sizeT);

          const opacityVar = 0.52 + rand() * 0.48;
          const alpha = Math.min(
            isLight ? 0.56 : 0.96,
            cfg.alphaBase *
              (isLight ? 0.44 : 1.0) *
              (isEdge ? 0.98 : 0.72 + depthLum * 0.24) *
              opacityVar *
              THREE.MathUtils.lerp(0.68, 1.0, Math.min(1, v * 1.4))
          );

          pushGlyph(w.x, w.y, w.z, ch, size, tmpColor, alpha, cfg.ringId, edgeScore);
        }
      }
    }
  });

  // 3. Sparse monochrome outer micro-text drift
  const ambientCount = isMobile ? 220 : 520;
  for (let i = 0; i < ambientCount; i++) {
    const theta = rand() * Math.PI * 2;
    const rad = (isMobile ? 1.55 : 2.55) + Math.pow(rand(), 0.7) * (isMobile ? 0.95 : 2.05);
    const x = Math.cos(theta) * rad;
    const y = Math.sin(theta) * rad * 0.58 + (rand() - 0.5) * 0.85;
    const z = (rand() - 0.5) * 2.6 - 0.5;

    const ch = nextChar('petal');
    tmpColor.copy(cMid).lerp(cSilver, rand() * 0.85);
    const sz = (isMobile ? 0.036 : 0.032) + rand() * 0.018;
    const alpha = 0.16 + rand() * 0.34;

    pushGlyph(x, y, z, ch, sz, tmpColor, alpha, 5, 0.75);
  }

  // Sort back-to-front by Z so front white/silver petals cleanly overlap rear dark-gray petals
  const count = glyphIndices.length;
  const order = Array.from({ length: count }, (_, i) => i);
  order.sort((a, b) => origins[a * 3 + 2] - origins[b * 3 + 2]);

  const sortedOrigins = new Float32Array(count * 3);
  const sortedGlyphs = new Float32Array(count);
  const sortedSizes = new Float32Array(count);
  const sortedColors = new Float32Array(count * 3);
  const sortedAlphas = new Float32Array(count);
  const sortedRings = new Float32Array(count);
  const sortedSeeds = new Float32Array(count);
  const sortedEdges = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const src = order[i];
    const i3 = i * 3;
    const s3 = src * 3;

    sortedOrigins[i3] = origins[s3];
    sortedOrigins[i3 + 1] = origins[s3 + 1];
    sortedOrigins[i3 + 2] = origins[s3 + 2];

    sortedColors[i3] = colors[s3];
    sortedColors[i3 + 1] = colors[s3 + 1];
    sortedColors[i3 + 2] = colors[s3 + 2];

    sortedGlyphs[i] = glyphIndices[src];
    sortedSizes[i] = sizes[src];
    sortedAlphas[i] = alphas[src];
    sortedRings[i] = ringIds[src];
    sortedSeeds[i] = seeds[src];
    sortedEdges[i] = edgeFactors[src];
  }

  return {
    count,
    origins: sortedOrigins,
    glyphIndices: sortedGlyphs,
    sizes: sortedSizes,
    colors: sortedColors,
    alphas: sortedAlphas,
    ringIds: sortedRings,
    seeds: sortedSeeds,
    edgeFactors: sortedEdges,
  };
}

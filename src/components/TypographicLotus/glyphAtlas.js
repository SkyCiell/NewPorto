import * as THREE from 'three';

export const ATLAS_COLS = 8;
export const ATLAS_ROWS = 8;

// 64 crisp monospace characters and programming symbols in an 8x8 atlas
export const ATLAS_CHARS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H',
  'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P',
  'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X',
  'Y', 'Z', '0', '1', '2', '3', '4', '5',
  '6', '7', '8', '9', '{', '}', '(', ')',
  '[', ']', '<', '>', '/', ';', ':', '.',
  ',', '=', '+', '-', '*', '_', '#', '&',
  '|', '!', 'f', 'n', 'r', 'e', 's', 't',
];

const CHAR_TO_INDEX = new Map(ATLAS_CHARS.map((ch, idx) => [ch, idx]));

export function getGlyphIndex(ch) {
  if (CHAR_TO_INDEX.has(ch)) return CHAR_TO_INDEX.get(ch);
  const up = ch.toUpperCase();
  if (CHAR_TO_INDEX.has(up)) return CHAR_TO_INDEX.get(up);
  return CHAR_TO_INDEX.get('.') ?? 0;
}

// Micro words, numbers, and programming tokens arranged across petals and core
export const CORE_TOKENS = [
  'rapi', 'lotus', '0xFFFFFF', 'vec3()', 'bloom', 'init()', 'code', '01',
  '{form}', 'light', 'main()', 'true', 'node', 'core', '0xE5E5',
];

export const PETAL_TOKENS = [
  'const', 'return', 'async', 'await', 'import', 'export', 'function',
  'props', 'state', 'vec3', 'vec2', 'float', 'shader', 'uniform', 'matrix',
  'vertex', 'canvas', 'webgl', 'react', 'native', 'expo', 'vite', 'json',
  'api', 'css3', 'html', '0xD4D4', '0xA3A3', '0x7373', '=>', '===', '{}',
  '[]', '()', '<>', '&&', '||', '//', '/* */', 'let', 'for()', 'map()',
  'useRef', 'render', 'frame', 'delta', 'lerp()', 'sin()', 'cos()', 'pow()',
  'clamp', 'alpha', 'depth', 'luma', 'rapi', 'lotus', 'bloom', 'design',
  'code', 'flow', 'craft', 'ui/ux', 'build', '0101', '1010', '2026', '01',
  '02', '03', '200', '16:9', 'fn()', 'id:0', 'z=0', 'uv.x', 'uv.y',
];

export const RIM_TOKENS = [
  '0xFFFFFF', '0xE4E4E4', 'vec3(0,1,0)', 'smoothstep()', 'fresnel',
  'lotus.bloom()', 'rapi.dev', 'return;', '<mesh/>', 'gl_FragColor',
  '1.0', '0.0', '===', '>>>', '///',
];

/**
 * Rasterizes the 8x8 high-DPI monospace glyph atlas onto an offscreen canvas.
 * Uniform stroke weights keep glyphs legible even at 4-9px screen size.
 */
export function createGlyphAtlasTexture(fontFamily = '"IBM Plex Mono", ui-monospace, monospace') {
  const cellSize = 128;
  const width = ATLAS_COLS * cellSize;
  const height = ATLAS_ROWS * cellSize;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, width, height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';

  for (let i = 0; i < ATLAS_CHARS.length; i++) {
    const ch = ATLAS_CHARS[i];
    const col = i % ATLAS_COLS;
    const row = Math.floor(i / ATLAS_COLS);
    const cx = col * cellSize + cellSize * 0.5;
    const cy = row * cellSize + cellSize * 0.53;

    ctx.font = `700 96px ${fontFamily}`;
    ctx.fillText(ch, cx, cy);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

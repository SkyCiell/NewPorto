import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createGlyphAtlasTexture } from './glyphAtlas';
import { buildTypographicLotusData } from './lotusTextLayout';
import { lotusVertexShader, lotusFragmentShader } from './lotusShaders';

/**
 * Single-draw-call GPU-instanced monochrome typographic lotus mesh with
 * sparse awake-bitmask spring-damper cursor scattering and reconstruction.
 */
export default function TypographicLotusMesh({
  pointerRef,
  scrollProgressRef,
  reducedMotion = false,
  isMobile = false,
  interactive = true,
  tone = 'dark',
  fontFamily = '"IBM Plex Mono", ui-monospace, monospace',
}) {
  const { camera, size } = useThree();
  const groupRef = useRef(null);
  const meshRef = useRef(null);

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const pointerNdc = useMemo(() => new THREE.Vector2(), []);
  const lotusPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const hitPoint = useMemo(() => new THREE.Vector3(), []);

  const atlasTexture = useMemo(() => createGlyphAtlasTexture(fontFamily), [fontFamily]);

  // Refresh atlas once custom web fonts finish loading so glyph strokes stay razor-sharp
  useEffect(() => {
    let alive = true;
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return;
        const fresh = createGlyphAtlasTexture(fontFamily);
        if (meshRef.current?.material?.uniforms?.uAtlas) {
          const old = meshRef.current.material.uniforms.uAtlas.value;
          meshRef.current.material.uniforms.uAtlas.value = fresh;
          if (old && old !== fresh) old.dispose();
        }
      });
    }
    return () => {
      alive = false;
    };
  }, [fontFamily]);

  const sim = useMemo(() => {
    const data = buildTypographicLotusData(isMobile, tone);
    const { count } = data;

    const offsets = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const scatter = new Float32Array(count);
    const awake = new Uint8Array(count);

    const basePlane = new THREE.PlaneGeometry(1, 1);
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.index = basePlane.index;
    geometry.setAttribute('position', basePlane.attributes.position);
    geometry.setAttribute('uv', basePlane.attributes.uv);

    geometry.setAttribute('aOrigin', new THREE.InstancedBufferAttribute(data.origins, 3));
    const offsetAttr = new THREE.InstancedBufferAttribute(offsets, 3);
    offsetAttr.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('aOffset', offsetAttr);

    const scatterAttr = new THREE.InstancedBufferAttribute(scatter, 1);
    scatterAttr.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('aScatter', scatterAttr);

    geometry.setAttribute('aGlyph', new THREE.InstancedBufferAttribute(data.glyphIndices, 1));
    geometry.setAttribute('aSize', new THREE.InstancedBufferAttribute(data.sizes, 1));
    geometry.setAttribute('aColor', new THREE.InstancedBufferAttribute(data.colors, 3));
    geometry.setAttribute('aAlpha', new THREE.InstancedBufferAttribute(data.alphas, 1));
    geometry.setAttribute('aRing', new THREE.InstancedBufferAttribute(data.ringIds, 1));
    geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(data.seeds, 1));
    geometry.setAttribute('aEdge', new THREE.InstancedBufferAttribute(data.edgeFactors, 1));
    geometry.instanceCount = count;

    basePlane.dispose();

    return {
      count,
      origins: data.origins,
      seeds: data.seeds,
      offsets,
      velocities,
      scatter,
      awake,
      offsetAttr,
      scatterAttr,
      geometry,
    };
  }, [isMobile, tone]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: lotusVertexShader,
        fragmentShader: lotusFragmentShader,
        uniforms: {
          uAtlas: { value: atlasTexture },
          uTime: { value: 0 },
          uReduced: { value: 0.0 },
          uScrollProgress: { value: 0.0 },
          uViewportHeight: { value: 900.0 },
          uFovTan: { value: Math.tan((44 * Math.PI) / 360) },
          uIsLight: { value: 0.0 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    [atlasTexture]
  );

  useEffect(() => {
    material.uniforms.uReduced.value = reducedMotion ? 1.0 : 0.0;
  }, [reducedMotion, material]);

  useEffect(() => {
    material.uniforms.uIsLight.value = tone === 'light' ? 1.0 : 0.0;
  }, [tone, material]);

  useEffect(() => {
    material.uniforms.uViewportHeight.value = Math.max(320, size.height);
    if (camera.fov) {
      material.uniforms.uFovTan.value = Math.tan((camera.fov * Math.PI) / 360);
    }
  }, [size.height, camera, material]);

  useEffect(() => {
    return () => {
      sim.geometry.dispose();
      const activeTex = material.uniforms.uAtlas.value;
      if (activeTex) activeTex.dispose();
      material.dispose();
    };
  }, [sim, material]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.04);
    const t = state.clock.elapsedTime;
    material.uniforms.uTime.value = t;

    const targetScroll = scrollProgressRef?.current || 0;
    material.uniforms.uScrollProgress.value = THREE.MathUtils.lerp(
      material.uniforms.uScrollProgress.value,
      targetScroll,
      Math.min(1, dt * 8.0)
    );

    const px = pointerRef?.current?.active ? pointerRef.current.x : 0;
    const py = pointerRef?.current?.active ? pointerRef.current.y : 0;

    if (groupRef.current) {
      const targetRotY = reducedMotion ? 0 : Math.sin(t * 0.22) * 0.08 + px * 0.14;
      const targetRotX = reducedMotion ? 0 : Math.cos(t * 0.18) * 0.04 - py * 0.10;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, dt * 2.5)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, dt * 2.5)
      );
    }

    const pointerActive = interactive && pointerRef?.current?.active && !reducedMotion;
    let hx = 999;
    let hy = 999;
    if (pointerActive && groupRef.current) {
      pointerNdc.set(px, py);
      raycaster.setFromCamera(pointerNdc, camera);
      if (raycaster.ray.intersectPlane(lotusPlane, hitPoint)) {
        groupRef.current.worldToLocal(hitPoint);
        hx = hitPoint.x;
        hy = hitPoint.y;
      }
    }

    const origins = sim.origins;
    const offsets = sim.offsets;
    const vel = sim.velocities;
    const scatter = sim.scatter;
    const awake = sim.awake;
    const seeds = sim.seeds;

    const interactRadius = isMobile ? 0.80 : 1.05;
    const radiusSq = interactRadius * interactRadius;
    const springK = 10.5;
    const damping = Math.exp(-5.0 * dt);

    let dirty = false;

    for (let i = 0; i < sim.count; i++) {
      const i3 = i * 3;
      let ox = offsets[i3];
      let oy = offsets[i3 + 1];
      let oz = offsets[i3 + 2];

      let pushed = false;

      if (pointerActive) {
        const dx = origins[i3] + ox - hx;
        if (dx < interactRadius && dx > -interactRadius) {
          const dy = origins[i3 + 1] + oy - hy;
          if (dy < interactRadius && dy > -interactRadius) {
            const dSq = dx * dx + dy * dy;
            if (dSq < radiusSq && dSq > 0.00001) {
              const d = Math.sqrt(dSq);
              const falloff = Math.pow(1.0 - d / interactRadius, 1.45);
              const seed = seeds[i];
              const force = falloff * (18.5 + seed * 1.5) * dt;
              const nx = dx / d;
              const ny = dy / d;
              const swirlSign = seed > Math.PI ? 1.0 : -1.0;

              vel[i3] += (nx - ny * 0.48 * swirlSign) * force;
              vel[i3 + 1] += (ny + nx * 0.48 * swirlSign) * force;
              vel[i3 + 2] += Math.sin(seed * 3.1 + t * 2.5) * force * 0.92;
              awake[i] = 1;
              pushed = true;
            }
          }
        }
      }

      if (!awake[i] && !pushed) continue;

      let vx = vel[i3];
      let vy = vel[i3 + 1];
      let vz = vel[i3 + 2];

      vx += -ox * springK * dt;
      vy += -oy * springK * dt;
      vz += -oz * springK * dt;

      vx *= damping;
      vy *= damping;
      vz *= damping;

      ox += vx * dt;
      oy += vy * dt;
      oz += vz * dt;

      const dispSq = ox * ox + oy * oy + oz * oz;
      const velSq = vx * vx + vy * vy + vz * vz;

      if (dispSq < 0.000004 && velSq < 0.000004 && !pushed) {
        offsets[i3] = 0;
        offsets[i3 + 1] = 0;
        offsets[i3 + 2] = 0;
        vel[i3] = 0;
        vel[i3 + 1] = 0;
        vel[i3 + 2] = 0;
        scatter[i] = 0;
        awake[i] = 0;
      } else {
        offsets[i3] = ox;
        offsets[i3 + 1] = oy;
        offsets[i3 + 2] = oz;
        vel[i3] = vx;
        vel[i3 + 1] = vy;
        vel[i3 + 2] = vz;
        scatter[i] = Math.min(1.0, Math.sqrt(dispSq) * 1.35);
      }

      dirty = true;
    }

    if (dirty) {
      sim.offsetAttr.needsUpdate = true;
      sim.scatterAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        geometry={sim.geometry}
        material={material}
        frustumCulled={false}
      />
    </group>
  );
}

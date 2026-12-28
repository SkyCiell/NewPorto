import React, { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import TypographicLotusMesh from './TypographicLotusMesh';

class LotusErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (this.props.onError) this.props.onError(error);
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}

function LotusCameraRig({ pointerRef, scrollProgressRef, reducedMotion, isMobile, enableParallax }) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const px = enableParallax && pointerRef?.current?.active && !reducedMotion ? pointerRef.current.x : 0;
    const py = enableParallax && pointerRef?.current?.active && !reducedMotion ? pointerRef.current.y : 0;
    const s = reducedMotion ? 0 : (scrollProgressRef?.current || 0);

    const baseZ = isMobile ? 7.35 : 6.18;
    const targetX = px * 0.42;
    const targetY = 0.14 + py * 0.22 + s * 0.22;
    const targetZ = baseZ - s * (isMobile ? 0.65 : 1.05);

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, Math.min(1, dt * 2.5));
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, Math.min(1, dt * 2.5));
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, Math.min(1, dt * 2.5));
    state.camera.lookAt(0, -0.05, 0);
  });

  return null;
}

/**
 * Self-contained, reusable monochrome (white / silver / grayscale)
 * holographic text-based lotus component.
 *
 * Requires no global CSS changes. Drop it inside any positioned container.
 */
export function TypographicLotusCanvas({
  className = '',
  style,
  background = 'transparent',
  tone = 'dark',
  interactive = true,
  enableParallax = true,
  scrollProgressRef,
  externalPointerRef,
  fontFamily = '"IBM Plex Mono", ui-monospace, monospace',
}) {
  const containerRef = useRef(null);
  const internalPointerRef = useRef({ x: 0, y: 0, active: false });
  const pointerRef = externalPointerRef ?? internalPointerRef;
  const [inView, setInView] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Pause rendering automatically when scrolled outside the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) pointerRef.current.active = false;
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e) => {
    if (!interactive && !enableParallax) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const wrapperStyle = {
    position: 'relative',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    background,
    ...style,
  };

  if (webglFailed) {
    return (
      <div
        ref={containerRef}
        className={className}
        style={wrapperStyle}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={wrapperStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <LotusErrorBoundary fallback={null} onError={() => setWebglFailed(true)}>
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{
            position: [0, 0.14, isMobile ? 7.35 : 6.18],
            fov: isMobile ? 50 : 44,
            near: 0.1,
            far: 30,
          }}
          gl={{
            antialias: true,
            alpha: background === 'transparent',
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            if (background === 'transparent') {
              gl.setClearColor(new THREE.Color('#000000'), 0);
            } else {
              gl.setClearColor(new THREE.Color(background), 1);
            }
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setWebglFailed(true);
              },
              { once: true }
            );
          }}
        >
          {background !== 'transparent' && <color attach="background" args={[background]} />}
          <LotusCameraRig
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            enableParallax={enableParallax}
          />
          <TypographicLotusMesh
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            interactive={interactive}
            tone={tone}
            fontFamily={fontFamily}
          />
        </Canvas>
      </LotusErrorBoundary>
    </div>
  );
}

export default TypographicLotusCanvas;

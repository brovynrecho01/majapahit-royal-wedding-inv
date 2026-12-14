"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const BLENCONG_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Ceremonial Javanese Lampu Blencong (amber oil-lamp) GLSL Shader.
 * Features organic 2D Simplex noise flickering (gentle, meditative, never strobing)
 * and shifts vertically with uScrollProgress as the guest reads through Kisah Cinta.
 */
const BLENCONG_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform float uScrollProgress;
  uniform vec2 uResolution;

  varying vec2 vUv;

  // Compact 2D Simplex Noise (Ashima Arts)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // Subtle horizontal lantern sway + vertical shift driven by page scroll
    float swayX = sin(uTime * 0.28) * 0.045 + sin(uScrollProgress * 6.28318) * 0.06;
    float centerY = mix(0.68, 0.28, uScrollProgress) + cos(uTime * 0.22) * 0.02;
    vec2 lampCenter = vec2(0.5 + swayX, centerY);

    vec2 delta = vUv - lampCenter;
    delta.x *= aspect;
    float dist = length(delta);

    // Organic meditative oil-lamp flame turbulence
    float n1 = snoise(vec2(vUv.x * 2.4 + uTime * 0.08, vUv.y * 2.4 - uTime * 0.14));
    float n2 = snoise(vec2(uTime * 0.35, 1.7));
    float flicker = 0.92 + 0.08 * n2 + 0.05 * n1;

    // Warm radial falloff
    float core = exp(-dist * dist * 5.2) * flicker;
    float halo = exp(-dist * 2.35) * (0.85 + 0.15 * n1);

    // Secondary soft bottom ember wash
    vec2 emberDelta = vUv - vec2(0.5 - swayX * 0.6, 0.12);
    emberDelta.x *= aspect;
    float ember = exp(-length(emberDelta) * 2.2) * 0.32;

    vec3 goldCore = vec3(0.831, 0.686, 0.216);    // #D4AF37
    vec3 amberMid = vec3(0.580, 0.365, 0.115);    // Warm ceremonial amber
    vec3 soganEdge = vec3(0.420, 0.227, 0.063);   // #6B3A10

    vec3 color = mix(soganEdge, amberMid, clamp(halo * 1.15, 0.0, 1.0));
    color = mix(color, goldCore, clamp(core * 1.1, 0.0, 1.0));

    float alpha = clamp(halo * 0.24 + core * 0.18 + ember * 0.12, 0.0, 0.36);

    gl_FragColor = vec4(color * alpha, alpha);
  }
`;

function BlencongLightPlane({
  scrollRef,
}: {
  scrollRef: React.MutableRefObject<number>;
}) {
  const { viewport, size } = useThree();
  const smoothScroll = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScrollProgress: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    []
  );

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height);
  }, [size.width, size.height, uniforms]);

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);
    smoothScroll.current +=
      (scrollRef.current - smoothScroll.current) * Math.min(1, clampedDelta * 4.5);
    uniforms.uScrollProgress.value = smoothScroll.current;
  });

  return (
    <mesh position={[0, 0, -2.5]}>
      <planeGeometry args={[viewport.width * 1.35, viewport.height * 1.35]} />
      <shaderMaterial
        vertexShader={BLENCONG_VERTEX_SHADER}
        fragmentShader={BLENCONG_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

interface DustParticle {
  x: number;
  y: number;
  z: number;
  speedY: number;
  driftX: number;
  phase: number;
  scale: number;
  isJasmine: boolean;
}

function GoldAndJasmineParticles({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo<DustParticle[]>(() => {
    const items: DustParticle[] = [];
    for (let i = 0; i < count; i++) {
      items.push({
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 16,
        z: (Math.random() - 0.5) * 5 - 0.5,
        speedY: 0.07 + Math.random() * 0.14,
        driftX: 0.16 + Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2,
        scale: 0.014 + Math.random() * 0.028,
        isJasmine: i % 5 === 0,
      });
    }
    return items;
  }, [count]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const goldColor = new THREE.Color("#E8D08C");
    const amberColor = new THREE.Color("#D4AF37");
    const jasmineColor = new THREE.Color("#F5EFE6");

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const c = p.isJasmine ? jasmineColor : i % 2 === 0 ? goldColor : amberColor;
      mesh.setColorAt(i, c);
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [particles]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.speedY * clampedDelta;
      if (p.y > 8.2) {
        p.y = -8.2;
      }

      const swayX = p.x + Math.sin(t * 0.42 + p.phase) * p.driftX;
      const swayZ = p.z + Math.cos(t * 0.28 + p.phase) * 0.22;
      const pulse = p.scale * (0.76 + 0.34 * Math.sin(t * 1.3 + p.phase));

      dummy.position.set(swayX, p.y, swayZ);
      dummy.rotation.set(t * 0.28 + p.phase, t * 0.22, p.phase);
      dummy.scale.set(
        pulse,
        p.isJasmine ? pulse * 1.45 : pulse,
        pulse
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial
        transparent
        opacity={0.76}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export function AmbientCanvas() {
  const [particleCount, setParticleCount] = useState<number | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const checkSupport = () => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl2") || canvas.getContext("webgl");
        setWebglReady(Boolean(gl));
      } catch {
        setWebglReady(false);
      }
    };

    const updateCount = () => {
      // Strictly capped: 80 on mobile, 140 on desktop
      setParticleCount(window.innerWidth < 768 ? 80 : 140);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll)
      );
    };

    checkSupport();
    updateCount();
    handleScroll();

    window.addEventListener("resize", updateCount);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", updateCount);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!webglReady || particleCount === null) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[1] pointer-events-none"
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 7], fov: 50 }}
          dpr={[1, 1.5]}
          style={{ background: "transparent" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x0f0d0b, 0);
          }}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "high-performance",
          }}
        >
          <BlencongLightPlane scrollRef={scrollProgressRef} />
          <GoldAndJasmineParticles count={particleCount} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

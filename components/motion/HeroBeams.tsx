"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  uniform float time;
  uniform float intensity;
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vPosition = position;

    vec3 pos = position;
    pos.y += sin(pos.x * 6.0 + time * 0.6) * 0.10 * intensity;
    pos.x += cos(pos.y * 5.0 + time * 0.5) * 0.06 * intensity;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float time;
  uniform float intensity;
  uniform vec3 color1;
  uniform vec3 color2;
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vec2 uv = vUv;

    float noise = sin(uv.x * 10.0 + time * 0.6) * cos(uv.y * 8.0 + time * 0.4);
    noise += sin(uv.x * 18.0 - time * 0.8) * cos(uv.y * 14.0 + time * 0.5) * 0.5;

    vec3 color = mix(color1, color2, noise * 0.5 + 0.5);
    color = mix(color, color2, pow(abs(noise), 2.0) * intensity);

    float glow = 1.0 - length(uv - 0.5) * 1.6;
    glow = pow(max(glow, 0.0), 1.8);

    gl_FragColor = vec4(color, glow * 0.9);
  }
`;

function ShaderPlane({
  position,
  scale = 3.4,
  color1,
  color2,
  speed = 1,
}: {
  position: [number, number, number];
  scale?: number;
  color1: string;
  color2: string;
  speed?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      intensity: { value: 0.9 },
      color1: { value: new THREE.Color(color1) },
      color2: { value: new THREE.Color(color2) },
    }),
    [color1, color2],
  );

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime * speed;
    uniforms.time.value = t;
    uniforms.intensity.value = 0.85 + Math.sin(t * 0.7) * 0.2;
  });

  return (
    <mesh ref={mesh} position={position}>
      <planeGeometry args={[scale, scale, 48, 48]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function EnergyRing({
  radius = 1,
  position = [0, 0, 0],
  color = "#453830",
  speed = 0.18,
}: {
  radius?: number;
  position?: [number, number, number];
  color?: string;
  speed?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.z = t * speed;
    const mat = mesh.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.32 + Math.sin(t * 0.9) * 0.12;
  });

  return (
    <mesh ref={mesh} position={position}>
      <ringGeometry args={[radius * 0.96, radius, 128]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.34}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function HeroBeams() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(95%_100%_at_50%_45%,black,transparent_95%)]"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        dpr={[1, 1.6]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ShaderPlane
            position={[1.7, 0.5, -0.2]}
            scale={4.2}
            color1="#453830"
            color2="#f4efe9"
            speed={0.85}
          />
          <ShaderPlane
            position={[2.4, -0.7, 0.1]}
            scale={3.4}
            color1="#1f1b18"
            color2="#9ba99e"
            speed={1.05}
          />
          <ShaderPlane
            position={[-1.4, 0.9, -0.3]}
            scale={3.8}
            color1="#9ba99e"
            color2="#ffffff"
            speed={0.7}
          />
          <ShaderPlane
            position={[-2.0, -0.6, -0.1]}
            scale={3.2}
            color1="#453830"
            color2="#e9e5e1"
            speed={0.95}
          />
          <ShaderPlane
            position={[0, 0, -0.6]}
            scale={3.0}
            color1="#1f1b18"
            color2="#c4bcb5"
            speed={0.6}
          />
          <EnergyRing
            radius={2.3}
            position={[1.9, 0.3, -0.4]}
            color="#1f1b18"
          />
          <EnergyRing
            radius={1.5}
            position={[-1.7, -0.2, -0.3]}
            color="#453830"
            speed={-0.14}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

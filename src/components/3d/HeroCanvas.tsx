"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group } from "three";
import {
  SiCplusplus,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";

const nodes = [
  { label: "C++", position: [-2.55, 1.35, 0.25] as [number, number, number] },
  { label: "Python", position: [-2.75, 0.05, -0.15] as [number, number, number] },
  { label: "React", position: [-2.35, -1.2, -0.2] as [number, number, number] },
  { label: "Next.js", position: [0.05, 2.25, -0.5] as [number, number, number] },
  { label: "TypeScript", position: [2.5, 0.85, -0.1] as [number, number, number] },
  { label: "Node.js", position: [2.65, -0.35, 0.2] as [number, number, number] },
  { label: "MongoDB", position: [-1.25, -2.05, 0.25] as [number, number, number] },
  { label: "LangChain", position: [1.35, -2.0, 0.25] as [number, number, number] },
];

const orbitLogos = [
  { name: "C++", Icon: SiCplusplus, color: "#00599C", posClass: "orbit-pos-cpp" },
  { name: "Python", Icon: SiPython, color: "#4B8BBE", posClass: "orbit-pos-python" },
  { name: "React", Icon: SiReact, color: "#61DAFB", posClass: "orbit-pos-react" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF", posClass: "orbit-pos-nextjs" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6", posClass: "orbit-pos-ts" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E", posClass: "orbit-pos-node" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248", posClass: "orbit-pos-mongo" },
  { name: "LangChain", Icon: SiLangchain, color: "#C8F312", posClass: "orbit-pos-langchain" },
] as const;

function Core() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.13;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.28) * 0.08;
    }
  });

  return (
    <>
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshPhysicalMaterial color="#eef2ff" roughness={0.24} metalness={0.12} clearcoat={0.9} clearcoatRoughness={0.16} />
        </mesh>
        <mesh scale={0.74}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial color="#C0F000" roughness={0.24} metalness={0.24} wireframe transparent opacity={0.55} />
        </mesh>
      </group>

      <mesh rotation={[Math.PI / 2.5, 0.2, 0]}>
        <torusGeometry args={[1.48, 0.01, 10, 160]} />
        <meshBasicMaterial color="#C0F000" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[Math.PI / 1.95, -0.35, 0.2]}>
        <torusGeometry args={[1.78, 0.008, 10, 160]} />
        <meshBasicMaterial color="#99A1AF" transparent opacity={0.22} />
      </mesh>

      {nodes.map((node) => (
        <mesh key={node.label} position={node.position}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshPhysicalMaterial color="#C8F312" roughness={0.18} metalness={0.3} clearcoat={0.8} />
        </mesh>
      ))}
      <Sparkles count={42} scale={6.5} size={2.2} speed={0.2} color="#C0F000" opacity={0.4} />
    </>
  );
}

export default function HeroCanvas() {
  return (
    <div className="hero-canvas hero-orbit-canvas" aria-label="3D orbit of core technologies including C++, Python, React, Next.js, TypeScript, Node.js, MongoDB, and LangChain" role="img">
      <Canvas camera={{ position: [0, 0, 7.2], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.8} />
        <directionalLight position={[2, 3, 5]} intensity={2.1} color="#ffffff" />
        <pointLight position={[-4, 1, 1]} intensity={12} color="#C0F000" />
        <pointLight position={[4, -1, 0]} intensity={8} color="#d7f56a" />
        <Suspense fallback={null}>
          <Core />
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Suspense>
      </Canvas>
      <div className="hero-orbit-logos" aria-hidden="false">
        {orbitLogos.map(({ name, Icon, color, posClass }, idx) => (
          <div
            key={name}
            className={`hero-orbit-badge ${posClass}`}
            style={{ animationDelay: `${idx * 0.45}s` }}
            title={name}
            aria-label={name}
            tabIndex={0}
          >
            <Icon size={16} color={color} aria-hidden="true" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

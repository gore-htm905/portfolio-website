"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import {
  SiJavascript, SiTypescript, SiCplusplus, SiPython, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiTailwindcss, SiSupabase, SiMongodb, SiStreamlit,
  SiGit, SiHtml5, SiCss, SiLangchain,
} from "react-icons/si";
import { Cpu, SlidersHorizontal, Brain, Network, BarChart3, CircleDot, Bot, Workflow } from "lucide-react";

interface SkillNode {
  name: string;
  category: string;
  radius: number;
  angle: number;
  height: number;
}

interface SkillsOrbit3DProps {
  activeCategory: string;
  selectedSkill: string | null;
  onSelect: (skill: string) => void;
}

const radii = [4.4, 7.0, 9.6];
const ringOffsets = [0.05, 0.58, 0.32];
const coreSkills = [
  { name: "Agentic AI", category: "AI / ML & Systems" },
  { name: "LangChain", category: "AI / ML & Systems" },
  { name: "LangGraph", category: "AI / ML & Systems" },
  { name: "RAG", category: "AI / ML & Systems" },
  { name: "Machine Learning", category: "AI / ML & Systems" },
  { name: "Control Systems", category: "AI / ML & Systems" },
  { name: "React.js", category: "Frameworks & Libraries" },
  { name: "Next.js", category: "Frameworks & Libraries" },
  { name: "Node.js", category: "Frameworks & Libraries" },
  { name: "Python", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "VHDL", category: "Languages" },
  { name: "Supabase (SQL)", category: "Databases & Backend" },
  { name: "MongoDB", category: "Databases & Backend" },
  { name: "MATLAB", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "Streamlit", category: "Tools & Deployment" },
  { name: "Git", category: "Tools & Deployment" },
] as const;

type IconDef = { Icon: React.ComponentType<{ color?: string; size?: number; strokeWidth?: number }>; color: string };

const iconMap: Record<string, IconDef> = {
  "JavaScript": { Icon: SiJavascript, color: "#F7DF1E" },
  "TypeScript": { Icon: SiTypescript, color: "#3178C6" },
  "C++": { Icon: SiCplusplus, color: "#00599C" },
  "Python": { Icon: SiPython, color: "#4B8BBE" },
  "React.js": { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  "Supabase (SQL)": { Icon: SiSupabase, color: "#3ECF8E" },
  "MongoDB": { Icon: SiMongodb, color: "#47A248" },
  "Streamlit": { Icon: SiStreamlit, color: "#FF4B4B" },
  "Git": { Icon: SiGit, color: "#F05032" },
  "MATLAB": { Icon: BarChart3, color: "#C8F312" },
  "HTML": { Icon: SiHtml5, color: "#E34F26" },
  "CSS3": { Icon: SiCss, color: "#1572B6" },
  "VHDL": { Icon: Cpu, color: "#C8F312" },
  "Control Systems": { Icon: SlidersHorizontal, color: "#C8F312" },
  "Agentic AI": { Icon: Bot, color: "#C8F312" },
  "LangChain": { Icon: SiLangchain, color: "#C8F312" },
  "LangGraph": { Icon: Workflow, color: "#C8F312" },
  "RAG": { Icon: Network, color: "#C8F312" },
  "Machine Learning": { Icon: Brain, color: "#C8F312" },
  "Deep Learning": { Icon: Network, color: "#C8F312" },
  "Data Analytics": { Icon: BarChart3, color: "#C8F312" },
};

function SkillIcon({ name, size }: { name: string; size: number }) {
  const def = iconMap[name] || { Icon: CircleDot, color: "#C8F312" };
  const Icon = def.Icon;
  return <Icon color={def.color} size={size} strokeWidth={1.8} />;
}

function OrbitRing({ radius, tiltX, tiltZ }: { radius: number; tiltX: number; tiltZ: number }) {
  return (
    <group rotation={[tiltX, 0, tiltZ]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.02, radius + 0.02, 128]} />
        <meshBasicMaterial color="#C8F312" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function CenterCore() {
  const coreRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.18;
      coreRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={coreRef}>
      <mesh>
        <sphereGeometry args={[0.88, 32, 32]} />
        <meshBasicMaterial color="#141414" transparent opacity={0.95} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.92, 32, 32]} />
        <meshBasicMaterial color="#C8F312" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.96, 1.0, 64]} />
        <meshBasicMaterial color="#C8F312" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Scene({
  skills,
  activeCategory,
  selectedSkill,
  hoveredSkill,
  reduceMotion,
  onSelect,
  onHover,
  nodeRefs,
}: SkillsOrbit3DProps & {
  skills: SkillNode[];
  hoveredSkill: string | null;
  reduceMotion: boolean;
  onHover: (name: string | null) => void;
  nodeRefs: React.MutableRefObject<Record<string, { outer: HTMLButtonElement | null; inner: HTMLSpanElement | null }>>;
}) {
  const { size, camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const world = useMemo(() => new THREE.Vector3(), []);
  const scale = Math.min(1.02, Math.max(0.46, Math.min(size.width / 820, (size.height - 80) / 500)));

  useFrame((_, delta) => {
    if (groupRef.current && !hoveredSkill && !reduceMotion) groupRef.current.rotation.y += delta * 0.1;
    const g = groupRef.current;
    if (!g) return;

    const centerDist = camera.position.length();
    const span = Math.max(1, radii[2] * scale);
    const padTop = 34;
    const padBottom = 80;
    const isNarrow = size.width < 540;
    const cx = size.width * 0.5;
    const cy = size.height * 0.5;
    const badgeR = isNarrow ? 48 : 58;

    const items: {
      el: HTMLButtonElement;
      inner: HTMLSpanElement;
      ax: number;
      ay: number;
      w: number;
      h: number;
      padX: number;
      s: number;
      opacity: number;
      zIndex: number;
      hidden: boolean;
      hovered: boolean;
      selected: boolean;
    }[] = [];

    for (const skill of skills) {
      const refs = nodeRefs.current[skill.name];
      const el = refs?.outer;
      const inner = refs?.inner;
      if (!el || !inner) continue;
      const x = skill.radius * Math.cos(skill.angle);
      const y = skill.height;
      const z = skill.radius * Math.sin(skill.angle);
      world.set(x, y, z);
      world.applyMatrix4(g.matrixWorld);
      const dist = world.distanceTo(camera.position);
      const ndc = world.clone().project(camera);
      const rawPx = (ndc.x * 0.5 + 0.5) * size.width;
      const rawPy = (-ndc.y * 0.5 + 0.5) * size.height;

      const depth = THREE.MathUtils.clamp((dist - (centerDist - span)) / (2 * span), 0, 1);
      const baseScale = (1 - depth * 0.2) * (isNarrow ? 0.85 : 1);
      const dimmed = activeCategory !== "All" && skill.category !== activeCategory;
      const hovered = hoveredSkill === skill.name;
      const selected = selectedSkill === skill.name;
      const anyHover = hoveredSkill !== null;

      let s = baseScale;
      let opacity = dimmed ? 0.25 : 1;
      let zIndex = Math.round((1 - depth) * 200) + 10;
      if (anyHover && !hovered) opacity = Math.min(opacity, 0.45);
      if (hovered) { s = Math.max(baseScale, 1) * 1.18; opacity = 1; zIndex = 1000; }
      if (selected && !hovered) { s = Math.max(s, baseScale * 1.14); opacity = 1; zIndex = Math.max(zIndex, 500); }

      const w = (inner.offsetWidth || 120) * s;
      const h = (inner.offsetHeight || 46) * s;
      const padX = Math.min(w * 0.5 + 10, size.width * 0.36);

      items.push({
        el,
        inner,
        ax: THREE.MathUtils.clamp(rawPx, padX, Math.max(padX, size.width - padX)),
        ay: THREE.MathUtils.clamp(rawPy, padTop, Math.max(padTop, size.height - padBottom)),
        w,
        h,
        padX,
        s,
        opacity,
        zIndex,
        hidden: ndc.z > 1,
        hovered,
        selected,
      });
    }

    const gap = isNarrow ? 5 : 8;
    for (let pass = 0; pass < 6; pass++) {
      for (let i = 0; i < items.length; i++) {
        const a = items[i];
        const dxC = a.ax - cx;
        const dyC = a.ay - cy;
        const minCX = a.w * 0.5 + badgeR;
        const minCY = a.h * 0.5 + badgeR;
        if (Math.abs(dxC) < minCX && Math.abs(dyC) < minCY) {
          const oxC = minCX - Math.abs(dxC);
          const oyC = minCY - Math.abs(dyC);
          if (oyC <= oxC) {
            a.ay += (dyC >= 0 ? 1 : -1) * oyC;
          } else {
            a.ax += (dxC >= 0 ? 1 : -1) * oxC;
          }
        }
      }

      for (let i = 0; i < items.length; i++) {
        const a = items[i];
        for (let j = i + 1; j < items.length; j++) {
          const b = items[j];
          const dx = a.ax - b.ax;
          const dy = a.ay - b.ay;
          const minX = (a.w + b.w) * 0.5 + gap;
          const minY = (a.h + b.h) * 0.5 + gap;
          if (Math.abs(dx) < minX && Math.abs(dy) < minY) {
            const ox = minX - Math.abs(dx);
            const oy = minY - Math.abs(dy);
            if (oy * 0.85 <= ox) {
              const dir = dy === 0 ? (i % 2 === 0 ? 1 : -1) : (dy > 0 ? 1 : -1);
              a.ay += dir * oy * 0.5;
              b.ay -= dir * oy * 0.5;
            } else {
              const dir = dx === 0 ? (i % 2 === 0 ? 1 : -1) : (dx > 0 ? 1 : -1);
              a.ax += dir * ox * 0.5;
              b.ax -= dir * ox * 0.5;
            }
          }
        }
      }

      for (let i = 0; i < items.length; i++) {
        const a = items[i];
        a.ax = THREE.MathUtils.clamp(a.ax, a.padX, Math.max(a.padX, size.width - a.padX));
        a.ay = THREE.MathUtils.clamp(a.ay, padTop, Math.max(padTop, size.height - padBottom));
      }
    }

    for (const item of items) {
      item.el.style.transform = `translate(-50%, -50%) translate(${item.ax}px, ${item.ay}px)`;
      item.el.style.opacity = String(item.opacity);
      item.el.style.zIndex = String(item.zIndex);
      item.el.style.display = item.hidden ? "none" : "flex";
      item.el.dataset.hovered = item.hovered ? "true" : "false";
      item.el.dataset.selected = item.selected ? "true" : "false";
      item.inner.style.transform = `scale(${item.s})`;
    }
  });

  return (
    <group scale={scale}>
      <ambientLight intensity={1.1} />
      <pointLight position={[5, 7, 8]} intensity={18} color="#f4ffbf" />
      <pointLight position={[-8, -3, -4]} intensity={10} color="#C8F312" />
      <CenterCore />
      <OrbitRing radius={radii[0]} tiltX={0.18} tiltZ={-0.12} />
      <OrbitRing radius={radii[1]} tiltX={-0.14} tiltZ={0.16} />
      <OrbitRing radius={radii[2]} tiltX={0.1} tiltZ={-0.06} />
      <group ref={groupRef}>
        {skills.map((skill) => {
          const x = skill.radius * Math.cos(skill.angle);
          const y = skill.height;
          const z = skill.radius * Math.sin(skill.angle);
          const selected = selectedSkill === skill.name;
          const dimmed = activeCategory !== "All" && skill.category !== activeCategory;
          return (
            <mesh key={skill.name} position={[x, y, z]}
              onClick={(e) => { e.stopPropagation(); onSelect(skill.name); }}
              onPointerOver={(e) => { e.stopPropagation(); onHover(skill.name); }}
              onPointerOut={(e) => { e.stopPropagation(); onHover(null); }}>
              <sphereGeometry args={[selected ? 0.22 : 0.16, 20, 20]} />
              <meshStandardMaterial
                color={selected ? "#C8F312" : "#6a7a2a"}
                emissive="#C8F312"
                emissiveIntensity={selected ? 1.2 : 0.35}
                transparent opacity={dimmed ? 0.2 : 0.9}
                roughness={0.3} metalness={0.2}
              />
            </mesh>
          );
        })}
      </group>
      <Sparkles count={reduceMotion ? 0 : 40} scale={12} size={1.8} speed={0.15} color="#C8F312" opacity={0.25} />
    </group>
  );
}

export default function SkillsOrbit3D(props: SkillsOrbit3DProps) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const nodeRefs = useRef<Record<string, { outer: HTMLButtonElement | null; inner: HTMLSpanElement | null }>>({});
  const [ready, setReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const skills = useMemo(() => {
    const counts = [0, 0, 0];
    const countsByRing = [0, 0, 0];
    coreSkills.forEach((_, index) => { countsByRing[index % 3]++; });

    return coreSkills.map((skill, index) => {
      const tier = index % 3;
      const slot = counts[tier]++;
      return {
        name: skill.name,
        category: skill.category,
        radius: radii[tier],
        angle: (slot / countsByRing[tier]) * Math.PI * 2 + ringOffsets[tier],
        height: ((index % 5) - 2) * 0.22 + (tier - 1) * 0.28,
      };
    });
  }, []);

  useEffect(() => { setReady(true); }, []);

  return (
    <div className="skills-orbit-canvas" role="img" aria-label="Interactive 3D orbit of skills. Drag to rotate, hover or select a node.">
      <Canvas camera={{ position: [0, 11.2, 18.5], fov: 44 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <Scene
          skills={skills}
          {...props}
          hoveredSkill={hoveredSkill}
          reduceMotion={reduceMotion}
          onHover={setHoveredSkill}
          nodeRefs={nodeRefs}
        />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.8}
          rotateSpeed={0.48}
        />
      </Canvas>

      <div className="orbit-nodes-overlay" aria-hidden="false">
        {skills.map((skill) => (
          <button
            key={skill.name}
            ref={(el) => {
              nodeRefs.current[skill.name] = { ...(nodeRefs.current[skill.name] || { outer: null, inner: null }), outer: el };
            }}
            type="button"
            className="skill-node-pill"
            onClick={() => props.onSelect(skill.name)}
            onMouseEnter={() => setHoveredSkill(skill.name)}
            onMouseLeave={() => setHoveredSkill(null)}
            aria-pressed={props.selectedSkill === skill.name}
            aria-label={skill.name}
            style={{ opacity: ready ? undefined : 0 }}
          >
            <span
              className="skill-node-inner"
              ref={(el) => {
                nodeRefs.current[skill.name] = { ...(nodeRefs.current[skill.name] || { outer: null, inner: null }), inner: el };
              }}
            >
              <span className="skill-node-icon"><SkillIcon name={skill.name} size={26} /></span>
              <span className="skill-node-label">{skill.name}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}





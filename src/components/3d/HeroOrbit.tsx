"use client";

import { useEffect, useRef } from "react";
import { Cpu } from "lucide-react";
import { SiCplusplus, SiPython, SiReact } from "react-icons/si";

interface OrbitBadgeDef {
  id: string;
  name: string;
  ring: 0 | 1;
  phaseOffset: number;
  color: string;
  Icon: React.ComponentType<{ size?: number; color?: string; className?: string }>;
}

const ORBIT_BADGES: readonly OrbitBadgeDef[] = [
  // Ring 0
  { id: "cpp", name: "C++", ring: 0, phaseOffset: 0.4, color: "#00599C", Icon: SiCplusplus },
  { id: "react", name: "React", ring: 0, phaseOffset: 0.4 + Math.PI, color: "#61DAFB", Icon: SiReact },
  // Ring 1
  { id: "python", name: "Python", ring: 1, phaseOffset: 1.9, color: "#4B8BBE", Icon: SiPython },
  { id: "vhdl", name: "VHDL", ring: 1, phaseOffset: 1.9 + Math.PI, color: "#C8F312", Icon: Cpu },
];

interface GyroRingConfig {
  rxFactor: number;
  ryFactor: number;
  tiltZDeg: number;
  tiltXDeg: number;
  precessSpeed: number;
  orbitSpeed: number;
}

// Tall, vertically oriented gyroscope rings (ry > rx) that precess smoothly in 3D space
const GYRO_RINGS: readonly GyroRingConfig[] = [
  { rxFactor: 0.34, ryFactor: 0.5, tiltZDeg: -22, tiltXDeg: 18, precessSpeed: 0.22, orbitSpeed: 0.36 },
  { rxFactor: 0.36, ryFactor: 0.48, tiltZDeg: 24, tiltXDeg: -16, precessSpeed: -0.18, orbitSpeed: -0.31 },
];

function projectGyroPoint(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tiltZRad: number,
  tiltXRad: number,
  precessYRad: number,
  theta: number
) {
  // Base tall ellipse in XY plane
  const x0 = rx * Math.cos(theta);
  const y0 = ry * Math.sin(theta);

  // Rotate around Y axis (3D gyroscope precession)
  const cosP = Math.cos(precessYRad);
  const sinP = Math.sin(precessYRad);
  const x1 = x0 * cosP;
  const y1 = y0;
  const z1 = -x0 * sinP;

  // Tilt around X axis
  const cosX = Math.cos(tiltXRad);
  const sinX = Math.sin(tiltXRad);
  const x2 = x1;
  const y2 = y1 * cosX - z1 * sinX;
  const z2 = y1 * sinX + z1 * cosX;

  // Tilt around Z axis
  const cosZ = Math.cos(tiltZRad);
  const sinZ = Math.sin(tiltZRad);
  const x3 = x2 * cosZ - y2 * sinZ;
  const y3 = x2 * sinZ + y2 * cosZ;
  const z3 = z2;

  // Perspective projection
  const perspective = 900;
  const scale = perspective / (perspective - z3);
  const maxZ = Math.max(rx, ry, 1);

  return {
    x: cx + x3 * scale,
    y: cy + y3 * scale,
    zNorm: Math.max(-1, Math.min(1, z3 / maxZ)),
  };
}

function buildSplitRingPaths(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tiltZRad: number,
  tiltXRad: number,
  precessYRad: number,
  steps = 96
) {
  let frontD = "";
  let backD = "";
  let prevFront = false;
  let prevBack = false;

  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const pt = projectGyroPoint(cx, cy, rx, ry, tiltZRad, tiltXRad, precessYRad, theta);
    const cmd = `${pt.x.toFixed(1)},${pt.y.toFixed(1)} `;

    if (pt.zNorm >= 0) {
      frontD += (prevFront ? "L" : "M") + cmd;
      prevFront = true;
      prevBack = false;
    } else {
      backD += (prevBack ? "L" : "M") + cmd;
      prevBack = true;
      prevFront = false;
    }
  }

  return { frontD, backD };
}

export default function HeroOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sparkRefs = useRef<(SVGCircleElement | null)[]>([]);
  const backRingRefs = useRef<(SVGPathElement | null)[]>([]);
  const frontRingRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = container.clientWidth || 540;
    let height = container.clientHeight || 560;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (timeSec: number) => {
      const cx = width / 2;
      const cy = height / 2;
      const size = Math.min(width, height);

      // Update 3D gyroscope ring paths (front and back split)
      GYRO_RINGS.forEach((ring, idx) => {
        const rx = size * ring.rxFactor;
        const ry = size * ring.ryFactor;
        const tiltZRad = (ring.tiltZDeg * Math.PI) / 180;
        const tiltXRad = (ring.tiltXDeg * Math.PI) / 180;
        const precessYRad = 0.45 + timeSec * ring.precessSpeed;

        const { frontD, backD } = buildSplitRingPaths(
          cx,
          cy,
          rx,
          ry,
          tiltZRad,
          tiltXRad,
          precessYRad
        );

        backRingRefs.current[idx]?.setAttribute("d", backD);
        frontRingRefs.current[idx]?.setAttribute("d", frontD);
      });

      // Update orbiting technology badges
      ORBIT_BADGES.forEach((badge, i) => {
        const el = badgeRefs.current[i];
        if (!el) return;

        const ring = GYRO_RINGS[badge.ring];
        const rx = size * ring.rxFactor;
        const ry = size * ring.ryFactor;
        const tiltZRad = (ring.tiltZDeg * Math.PI) / 180;
        const tiltXRad = (ring.tiltXDeg * Math.PI) / 180;
        const precessYRad = 0.45 + timeSec * ring.precessSpeed;
        const theta = badge.phaseOffset + timeSec * ring.orbitSpeed;

        const pt = projectGyroPoint(cx, cy, rx, ry, tiltZRad, tiltXRad, precessYRad, theta);
        const depth01 = (pt.zNorm + 1) * 0.5;
        const scale = 0.85 + depth01 * 0.21;
        const opacity = 0.42 + depth01 * 0.58;
        const zIndex = pt.zNorm >= 0 ? 5 : 1;

        el.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      });

      // Update 1 minimal glowing particle per ring
      GYRO_RINGS.forEach((ring, r) => {
        const spark = sparkRefs.current[r];
        if (!spark) return;

        const rx = size * ring.rxFactor;
        const ry = size * ring.ryFactor;
        const tiltZRad = (ring.tiltZDeg * Math.PI) / 180;
        const tiltXRad = (ring.tiltXDeg * Math.PI) / 180;
        const precessYRad = 0.45 + timeSec * ring.precessSpeed;
        const theta = 1.1 + timeSec * ring.orbitSpeed * 1.4;

        const pt = projectGyroPoint(cx, cy, rx, ry, tiltZRad, tiltXRad, precessYRad, theta);
        spark.setAttribute("cx", pt.x.toFixed(1));
        spark.setAttribute("cy", pt.y.toFixed(1));
        spark.setAttribute("opacity", pt.zNorm >= 0 ? "0.85" : "0.2");
      });
    };

    renderFrame(0);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width || 540;
        height = entry.contentRect.height || 560;
      }
      renderFrame(elapsed);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) lastTime = performance.now();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    if (!reduceMotion) {
      const tick = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        if (isVisible) {
          elapsed += dt;
          renderFrame(elapsed);
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-gyro-orbit"
      aria-label="Gyroscope skill orbit featuring C++, React, Python, and VHDL"
    >
      {/* Back orbital layer (behind portrait arch z-index: 3) */}
      <svg className="hero-orbit-svg is-back" aria-hidden="true">
        {GYRO_RINGS.map((_, idx) => (
          <path
            key={`back-${idx}`}
            ref={(el) => {
              backRingRefs.current[idx] = el;
            }}
            fill="none"
            stroke="rgba(226, 232, 240, 0.16)"
            strokeWidth="1.15"
            strokeDasharray={idx === 1 ? "4 5" : undefined}
          />
        ))}
      </svg>

      {/* Front orbital layer (in front of portrait arch z-index: 3) */}
      <svg className="hero-orbit-svg is-front" aria-hidden="true">
        <defs>
          <filter id="gyroOrbitSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {GYRO_RINGS.map((_, idx) => (
          <path
            key={`front-${idx}`}
            ref={(el) => {
              frontRingRefs.current[idx] = el;
            }}
            fill="none"
            stroke="rgba(241, 245, 249, 0.46)"
            strokeWidth="1.35"
            filter="url(#gyroOrbitSoftGlow)"
          />
        ))}
        {GYRO_RINGS.map((_, sparkIdx) => (
          <circle
            key={`spark-${sparkIdx}`}
            ref={(el) => {
              sparkRefs.current[sparkIdx] = el;
            }}
            r="2.6"
            fill="#C8F312"
            filter="url(#gyroOrbitSoftGlow)"
          />
        ))}
      </svg>

      {/* Orbiting skill badges (4 badges total, dynamic z-index 1 or 5) */}
      {ORBIT_BADGES.map(({ id, name, color, Icon }, idx) => (
        <div
          key={id}
          ref={(el) => {
            badgeRefs.current[idx] = el;
          }}
          className="hero-orbit-pill"
          title={name}
          aria-label={name}
        >
          <Icon size={15} color={color} aria-hidden="true" />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

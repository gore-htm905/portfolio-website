"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!coarse.matches && !reduce.matches);
    update();
    coarse.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => { coarse.removeEventListener("change", update); reduce.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("custom-cursor-active", enabled);
    return () => document.body.classList.remove("custom-cursor-active");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let raf = 0;
    let visible = false;
    let mode: "default" | "link" | "media" = "default";
    let down = false;

    const render = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%) scale(${down ? 0.8 : 1})`;
      const ringScale = down ? 0.9 : 1;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${ringScale})`;
      const size = mode === "media" ? 72 : mode === "link" ? 56 : 36;
      ring.style.width = size + "px";
      ring.style.height = size + "px";
      ring.style.background = mode === "media" ? "var(--accent)" : mode === "link" ? "rgba(200,243,18,0.15)" : "transparent";
      ring.style.borderColor = "var(--accent)";
      label.style.opacity = mode === "media" ? "1" : "0";
      dot.style.opacity = visible ? (mode === "media" ? "0" : "1") : "0";
      ring.style.opacity = visible ? "1" : "0";
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY; visible = true;
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const media = t.closest("[data-cursor='media']");
      const link = t.closest("a, button, [role='button'], [data-cursor='link'], .skill-node-pill");
      const input = t.closest("input, textarea, select, [contenteditable='true']");
      if (input) { visible = false; mode = "default"; return; }
      if (media) mode = "media";
      else if (link) mode = "link";
      else mode = "default";
    };
    const onDown = () => { down = true; };
    const onUp = () => { down = false; };
    const onLeave = () => { visible = false; };
    const onEnter = () => { visible = true; };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label">View</span>
      </div>
    </>
  );
}

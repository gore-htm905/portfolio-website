"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MouseEvent } from "react";
import type { HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type GlassCardProps = Omit<HTMLMotionProps<"div">, "onMouseMove"> & {
  tilt?: boolean;
  delay?: number;
  reveal?: boolean;
  onMouseMove?: (event: MouseEvent<HTMLDivElement>) => void;
};

export function GlassCard({
  children,
  className,
  tilt = false,
  delay = 0,
  reveal = true,
  onMouseMove,
  ...props
}: GlassCardProps) {
  const reduceMotion = useReducedMotion();

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!reduceMotion && tilt) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      event.currentTarget.style.setProperty("--tilt-x", `${-y * 4}deg`);
      event.currentTarget.style.setProperty("--tilt-y", `${x * 4}deg`);
      event.currentTarget.style.setProperty("--shine-x", `${(x + 0.5) * 100}%`);
      event.currentTarget.style.setProperty("--shine-y", `${(y + 0.5) * 100}%`);
    }
    onMouseMove?.(event);
  };

  const resetTilt = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <motion.div
      initial={reduceMotion || !reveal ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion || !reveal ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className={cn("glass-card", tilt && "glass-card-tilt", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

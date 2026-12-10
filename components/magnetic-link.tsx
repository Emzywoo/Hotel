"use client";

import { type PointerEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function MagneticLink({ href, children, variant = "gold" }: {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 290, damping: 24 });
  const springY = useSpring(y, { stiffness: 290, damping: 24 });
  const reduceMotion = useReducedMotion();

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.15);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.23);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <Link href={href} className={`button button--${variant}`} onPointerMove={move} onPointerLeave={reset} onBlur={reset}>
      <motion.span className="button-content" style={{ x: springX, y: springY }}>
        {children}<ArrowUpRight size={16} strokeWidth={1.45} aria-hidden="true" />
      </motion.span>
    </Link>
  );
}

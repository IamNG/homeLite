"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export function HeroScene() {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 105, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 105, damping: 18 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(-y * 5);
    rotateY.set(x * 5);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className="hero-products"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
    >
      <motion.div
        className="hero-orbit hero-orbit-one"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity }}
      />
      <motion.div
        className="hero-orbit hero-orbit-two"
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 34, ease: "linear", repeat: Infinity }}
      />
      <div className="glow" />
      <motion.div
        className="hero-fan"
        initial={false}
        animate={reducedMotion ? undefined : { opacity: 1, scale: 1, rotate: [0, 1.5, 0], y: [0, -10, 0] }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], y: { duration: 5.8, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 7.5, repeat: Infinity, ease: "easeInOut" } }}
      >
        <Image src="/products/polo.webp" alt="Homelite Polo ceiling fan" width={620} height={620} priority />
      </motion.div>
      <motion.div
        className="hero-torch"
        initial={false}
        animate={reducedMotion ? undefined : { opacity: 1, x: 0, y: [0, 10, 0], rotate: [-5, -2, -5] }}
        transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1], y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 6.4, repeat: Infinity, ease: "easeInOut" } }}
      >
        <Image src="/products/pointer.webp" alt="Homelite Pointer torch" width={380} height={480} priority />
      </motion.div>
      <motion.span
        className="range-note"
        initial={false}
        animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        39 catalogue products<br />
        <b>One dependable range</b>
      </motion.span>
    </motion.div>
  );
}

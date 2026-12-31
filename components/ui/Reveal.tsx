"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  animateOnLoad?: boolean;
};

export default function Reveal({
  children,
  className,
  delay = 0,
  animateOnLoad = false,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      animate={animateOnLoad ? { opacity: 1, y: 0 } : undefined}
      whileInView={animateOnLoad ? undefined : { opacity: 1, y: 0 }}
      viewport={animateOnLoad ? undefined : { once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { clsx } from "clsx";

type ParallaxBlockProps = {
  children: React.ReactNode;
  className?: string;
  offset?: number;
};

export function ParallaxBlock({
  children,
  className,
  offset = 48,
}: ParallaxBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
  });
  const y = useTransform(smooth, [0, 1], reduce ? [0, 0] : [offset, -offset]);

  return (
    <motion.div ref={ref} className={clsx(className)} style={{ y }}>
      {children}
    </motion.div>
  );
}

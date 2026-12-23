"use client";

import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  blur = true,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={clsx(className)}
      initial={
        reduce
          ? false
          : {
              opacity: 0,
              y,
              filter: blur ? "blur(8px)" : "blur(0px)",
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

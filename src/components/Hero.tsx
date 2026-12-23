"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const TYPE_TEXT = "hello welcome to";

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [typed, setTyped] = useState(reduce ? TYPE_TEXT : "");
  const [foxTalk, setFoxTalk] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const cloudsY = useTransform(smooth, [0, 1], reduce ? [0, 0] : [0, -180]);
  const cloudsX = useTransform(smooth, [0, 1], reduce ? [0, 0] : [0, 70]);
  const cloudsScale = useTransform(smooth, [0, 1], reduce ? [1, 1] : [1, 1.12]);
  const cloudsOpacity = useTransform(smooth, [0, 0.75], reduce ? [1, 1] : [1, 0.35]);
  const copyY = useTransform(smooth, [0, 1], reduce ? [0, 0] : [0, -90]);
  const copyOpacity = useTransform(smooth, [0, 0.55], reduce ? [1, 1] : [1, 0]);
  const copyScale = useTransform(smooth, [0, 1], reduce ? [1, 1] : [1, 0.94]);
  const groundY = useTransform(smooth, [0, 1], reduce ? [0, 0] : [0, 56]);
  const indicatorOpacity = useTransform(smooth, [0, 0.25], reduce ? [1, 1] : [1, 0]);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(TYPE_TEXT.slice(0, i));
      if (i >= TYPE_TEXT.length) window.clearInterval(id);
    }, 55);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section ref={sectionRef} className="hero" aria-label="Hero">
      <div className="hero-clouds-slot" aria-hidden="true">
        <motion.div
          style={{ y: cloudsY, x: cloudsX, scale: cloudsScale, opacity: cloudsOpacity }}
        >
          <motion.img
            src="/pixel/clouds.svg"
            alt=""
            className="hero-clouds"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 8, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </motion.div>
      </div>

      <motion.div
        className="hero-copy"
        style={{ y: copyY, opacity: copyOpacity, scale: copyScale }}
      >
        <p className="hero-type">
          <span>{typed}</span>
          <span className="type-cursor" aria-hidden="true">
            |
          </span>
        </p>

        <motion.div
          className="hero-pill"
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          whileHover={
            reduce
              ? undefined
              : {
                  y: -8,
                  scale: 1.045,
                  rotate: -1.5,
                }
          }
          whileTap={reduce ? undefined : { scale: 0.98, rotate: 0 }}
          transition={{
            opacity: { delay: 0.45, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
            y: { type: "spring", stiffness: 320, damping: 18 },
            scale: { type: "spring", stiffness: 320, damping: 18 },
            rotate: { type: "spring", stiffness: 260, damping: 16 },
          }}
        >
          SHAMIK&apos;S LAB OF
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          CODE, VISION &amp; SYSTEMS
        </motion.h1>
      </motion.div>

      <motion.div className="hero-ground" style={{ y: groundY }}>
        <button
          type="button"
          className="fox-wrap"
          aria-label="Say hi to the fox"
          onClick={() => {
            setFoxTalk(true);
            window.setTimeout(() => setFoxTalk(false), 1600);
          }}
        >
          <span className={`fox-bubble ${foxTalk ? "show" : ""}`}>tap tap</span>
          <img src="/pixel/fox.svg" alt="" className="fox" />
        </button>
        <img src="/pixel/grass.svg" alt="" className="hero-grass" />
      </motion.div>

      <motion.div className="scroll-indicator" style={{ opacity: indicatorOpacity }}>
        <button
          type="button"
          aria-label="Scroll to content"
          onClick={() =>
            document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
            <path
              d="M1.5 1.5L7 6.5L12.5 1.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </motion.div>
    </section>
  );
}

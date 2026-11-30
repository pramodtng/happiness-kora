"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const reveal = { opacity: [0.92, 1], y: [8, 0] };
const viewport = { once: true, margin: "0px 0px 80px 0px" };
const easeOut = [0.22, 1, 0.36, 1];

export function Reveal({ as = "div", className, children, ...props }) {
  const Element = motion[as];

  return (
    <Element
      {...props}
      className={className ? `scroll-reveal ${className}` : "scroll-reveal"}
      initial={false}
      whileInView={reveal}
      transition={{ duration: 0.36, ease: easeOut }}
      viewport={viewport}
    >
      {children}
    </Element>
  );
}

export function HeroBackdrop({ children }) {
  const backdrop = useRef(null);
  const { scrollYProgress } = useScroll({
    target: backdrop,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <div ref={backdrop} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <motion.div className="absolute inset-0 motion-reduce:transform-none!" style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-10 h-0.5 origin-left bg-linear-to-r from-maroon to-gold motion-reduce:hidden"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

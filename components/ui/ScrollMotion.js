"use client";

import { motion, useAnimate, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const reveal = { opacity: [0.92, 1], y: [8, 0] };
const viewport = { once: true, margin: "0px 0px 80px 0px" };
const easeOut = [0.22, 1, 0.36, 1];

export function Reveal({ as = "div", className, children, onScreen = false, ...props }) {
  const [scope, animate] = useAnimate();
  const Element = motion[as];

  function revealOnEnter(entry) {
    if (!entry || (!onScreen && entry.boundingClientRect.top < window.innerHeight)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animate(entry.target, reveal, { duration: 0.36, ease: easeOut });
  }

  return (
    <Element
      {...props}
      ref={scope}
      className={className ? `scroll-reveal ${className}` : "scroll-reveal"}
      onViewportEnter={revealOnEnter}
      viewport={onScreen ? { once: true } : viewport}
    >
      {children}
    </Element>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="site-scroll-progress pointer-events-none fixed inset-x-0 top-0 z-10 h-0.5 origin-left bg-linear-to-r from-maroon to-gold motion-reduce:hidden"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

export function HeroParallax({ image, children }) {
  const target = useRef(null);
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <div ref={target} className="relative isolate overflow-hidden bg-ink text-white">
      <motion.div className="absolute inset-0 motion-safe:top-[-12%] motion-reduce:transform-none!" style={{ y }}>
        {image}
      </motion.div>
      {children}
    </div>
  );
}

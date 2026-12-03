"use client";

import { motion, useAnimate, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const reveal = { opacity: [0.94, 1] };
const viewport = { once: true, margin: "0px 0px 96px 0px" };
const easeOut = [0.22, 1, 0.36, 1];

export function Reveal({ as = "div", className, children, ...props }) {
  const [scope, animate] = useAnimate();
  const Element = motion[as];

  function revealOnEnter(entry) {
    if (!entry || entry.boundingClientRect.top < window.innerHeight) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animate(entry.target, reveal, { duration: 0.3, ease: easeOut });
  }

  return (
    <Element
      {...props}
      ref={scope}
      className={className ? `scroll-reveal ${className}` : "scroll-reveal"}
      onViewportEnter={revealOnEnter}
      viewport={viewport}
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
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);

  return (
    <div ref={target} className="relative isolate overflow-hidden bg-ink text-white">
      <motion.div className="absolute inset-0 isolate motion-safe:top-[-6%] motion-reduce:transform-none!" style={{ y }}>
        {image}
      </motion.div>
      {children}
    </div>
  );
}

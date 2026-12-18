"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import {
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { usePathname } from "next/navigation";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Provides Lenis smooth scrolling and global Framer Motion reduced-motion preferences.
 */
export function MotionProvider({ children }) {
  const lenisRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    const handleHashClick = (event) => {
      const target = event.target.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (el) {
        event.preventDefault();
        lenis.scrollTo(el, { offset: -88 });
      }
    };

    document.addEventListener("click", handleHashClick);

    return () => {
      document.removeEventListener("click", handleHashClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el && lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -88 });
      }
      return;
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Masks and reveals editorial display lines upward as they enter the viewport.
 */
export function RevealHeading({
  as = "h2",
  children,
  className = "",
  delay = 0,
  immediate = false,
}) {
  const Tag = motion[as] || motion.h2;

  if (immediate) {
    return (
      <div className="overflow-hidden">
        <Tag
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
          className={className}
        >
          {children}
        </Tag>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, delay, ease: EASE_EDITORIAL }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}

/**
 * Reveals headlines word-by-word with subtle vertical lift and staggered timing.
 */
export function WordReveal({
  text,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
}) {
  const words = text.split(" ");
  const Tag = as;

  const containerProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.2 },
      };

  return (
    <Tag className={className}>
      <motion.span
        className="inline"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: stagger,
              delayChildren: delay,
            },
          },
        }}
        {...containerProps}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
          >
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "105%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: { duration: 0.65, ease: EASE_EDITORIAL },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/**
 * Smoothly fades and lifts content blocks into view.
 */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  distance = 24,
  immediate = false,
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: distance }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: EASE_EDITORIAL }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Clips and scrolls an image smoothly within its frame for subtle architectural depth.
 */
export function ParallaxFrame({
  children,
  className = "",
  offset = 36,
  scaleRange = [1.06, 1],
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Editorial section eyebrow with hairline rule.
 */
export function SectionEyebrow({ children, light = false, className = "" }) {
  return (
    <FadeUp distance={12} className={`flex items-center gap-3 ${className}`}>
      <span className="eyebrow-rule" aria-hidden="true" />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
          light ? "text-champagne" : "text-forest"
        }`}
      >
        {children}
      </span>
    </FadeUp>
  );
}

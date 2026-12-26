"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "chars";
  direction?: "top" | "bottom";
  stepDuration?: number;
}

export default function BlurText({
  text,
  delay = 60,
  className = "",
  direction = "top",
  stepDuration = 0.3,
}: BlurTextProps) {
  const [inView, setInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    const id = window.setTimeout(() => setIsMobile(mobile), 0);

    const el = ref.current;
    if (!el) return () => window.clearTimeout(id);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    observer.observe(el);
    return () => {
      window.clearTimeout(id);
      observer.disconnect();
    };
  }, []);

  if (isMobile) {
    return (
      <motion.span
        ref={ref}
        className={`inline-block ${className}`}
        initial={{ opacity: 0, y: direction === "top" ? -12 : 16 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: direction === "top" ? -12 : 16 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>
    );
  }

  const words = text.split(" ");

  return (
    <span ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: direction === "top" ? -14 : 16 }}
          animate={
            inView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: direction === "top" ? -14 : 16 }
          }
          transition={{
            duration: stepDuration * 1.6,
            delay: Math.min(index * delay, 480) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {index < words.length - 1 && "\u00A0"}
        </motion.span>
      ))}
    </span>
  );
}

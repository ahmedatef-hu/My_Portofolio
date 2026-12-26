"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  delay = 80,
  className = "",
  animateBy = "words",
  direction = "top",
  stepDuration = 0.3,
}: BlurTextProps) {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const fromSnapshot = useMemo(
    () =>
      direction === "top"
        ? { filter: "blur(8px)", opacity: 0, y: -24 }
        : { filter: "blur(8px)", opacity: 0, y: 24 },
    [direction]
  );

  const animateKeyframes = useMemo(
    () => ({
      filter: ["blur(8px)", "blur(3px)", "blur(0px)"],
      opacity: [0, 0.65, 1],
      y: direction === "top" ? [-24, 3, 0] : [24, -3, 0],
    }),
    [direction]
  );

  return (
    <div ref={ref} className={`flex flex-wrap ${className}`}>
      {elements.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          className="inline-block will-change-[transform,filter,opacity]"
          initial={fromSnapshot}
          animate={inView ? animateKeyframes : fromSnapshot}
          transition={{
            duration: stepDuration * 2,
            times: [0, 0.5, 1],
            delay: (index * delay) / 1000,
          }}
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && index < elements.length - 1 && "\u00A0"}
        </motion.span>
      ))}
    </div>
  );
}

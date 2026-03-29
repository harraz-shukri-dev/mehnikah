"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  children: string;
  className?: string;
  type?: "chars" | "lines" | "words";
  delay?: number;
}

export default function SplitText({ children, className, type = "chars", delay = 0 }: SplitTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitType(textRef.current, { types: [type] });
    const target = type === "chars" ? split.chars : type === "lines" ? split.lines : split.words;

    gsap.fromTo(
      target,
      {
        y: 50,
        opacity: 0,
        filter: "blur(10px)",
      },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1,
        stagger: 0.05,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      split.revert();
    };
  }, [type, delay]);

  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  );
}

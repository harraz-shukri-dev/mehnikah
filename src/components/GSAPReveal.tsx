"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GSAPRevealProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}

export default function GSAPReveal({ children, direction = "up", delay = 0 }: GSAPRevealProps) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;

    let x = 0;
    let y = 0;

    if (direction === "up") y = 50;
    else if (direction === "down") y = -50;
    else if (direction === "left") x = 50;
    else if (direction === "right") x = -50;

    gsap.fromTo(element, 
      { 
        opacity: 0, 
        x: x, 
        y: y 
      }, 
      {
        opacity: 1,
        x: 0,
        y: 0,
        delay: delay,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none",
        }
      }
    );
  }, [direction, delay]);

  return (
    <div ref={revealRef} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}

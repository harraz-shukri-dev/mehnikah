"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HandDrawnIconProps {
  type: "ring" | "camera" | "heart";
  className?: string;
}

export default function HandDrawnIcons({ type, className }: HandDrawnIconProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const paths = svgRef.current.querySelectorAll("path");
    
    paths.forEach((path) => {
      const length = path.getTotalLength();
      
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 0,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: svgRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });
  }, [type]);

  const icons = {
    ring: (
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M50 30 C 30 30, 20 50, 20 65 C 20 80, 35 90, 50 90 C 65 90, 80 80, 80 65 C 80 50, 70 30, 50 30 Z" />
        <path d="M50 30 L 50 10 L 40 10 L 60 10" />
      </svg>
    ),
    camera: (
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M20 35 H 80 V 75 H 20 Z" />
        <path d="M40 35 L 45 25 H 55 L 60 35" />
        <path d="M50 40 A 15 15 0 1 0 50 70 A 15 15 0 1 0 50 40" />
        <path d="M72 42 H 74" />
      </svg>
    ),
    heart: (
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M50 85 C 50 85, 15 65, 15 40 C 15 20, 40 15, 50 35 C 60 15, 85 20, 85 40 C 85 65, 50 85, 50 85 Z" />
      </svg>
    ),
  };

  return icons[type];
}

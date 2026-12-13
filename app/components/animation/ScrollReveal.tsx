"use client";

import { useEffect, useRef, useState } from "react";

export interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  delayMs = 0,
  className = "",
}: ScrollRevealProps) {
  // Reference to the wrapper <div> DOM node so IntersectionObserver can track its visibility
  const containerRef = useRef<HTMLDivElement | null>(null);
  // Tracks whether the element has entered the viewport (starts hidden, flips true once)
  const [isVisible, setIsVisible] = useState(false);

  // Set up the viewport observer once after the component mounts
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    // doc: https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver
    // for better understanding "IntersectionObserver"
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          // Trigger fade-in-up transition and stop observing so it only animates once
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        // Trigger once at least 12% of the element is visible inside the viewport
        threshold: 0.12,
        // Shrink the bottom trigger line by 40px so elements reveal slightly after entering
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(element);

    // Clean up the observer if the component unmounts before revealing
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`
        duration-700 ease-out transition-all
        motion-reduce:opacity-100 motion-reduce:translate-none
        motion-reduce:transition-none
        ${isVisible ? "opacity-100 translate-none" : "opacity-0 translate-y-8"}
        ${className}
      `.trim()}
    >
      {children}
    </div>
  );
}

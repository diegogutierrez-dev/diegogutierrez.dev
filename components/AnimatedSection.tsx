"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fade" | "slideUp" | "slideLeft" | "slideRight" | "scale";
  delay?: number;
}

export function AnimatedSection({
  children,
  className,
  animation = "fade",
  delay = 0,
}: AnimatedSectionProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;

    let fromVars: gsap.TweenVars = {};
    let toVars: gsap.TweenVars = {
      opacity: 1,
      duration: 0.8,
      delay,
      ease: "power1.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    };

    switch (animation) {
      case "slideUp":
        fromVars = { opacity: 0, y: 30 };
        toVars = { ...toVars, y: 0 };
        break;
      case "slideLeft":
        fromVars = { opacity: 0, x: 30 };
        toVars = { ...toVars, x: 0 };
        break;
      case "slideRight":
        fromVars = { opacity: 0, x: -30 };
        toVars = { ...toVars, x: 0 };
        break;
      case "scale":
        fromVars = { opacity: 0, scale: 0.95 };
        toVars = { ...toVars, scale: 1 };
        break;
      case "fade":
      default:
        fromVars = { opacity: 0 };
        break;
    }

    gsap.fromTo(element, fromVars, toVars);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [animation, delay]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
}

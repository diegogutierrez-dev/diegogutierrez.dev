"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import gsap from "gsap";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Animate header on load
    gsap.from("header", {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-foreground/10 bg-background/80 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <a
          href="#"
          className="flex min-h-[44px] items-center gap-2 transition-opacity hover:opacity-70 active:opacity-70 sm:gap-3"
        >
          {/* DG Logo */}
          <Image
            src="/logo.png"
            alt="DG"
            width={30}
            height={30}
            className="h-6 w-6 object-contain sm:h-8 sm:w-8"
            priority
          />
          <span className="font-mono text-xs font-bold tracking-tight sm:text-sm">
            diegogutierrez.dev
          </span>
        </a>

        {/* Contact Link */}
        <a
          href="mailto:me@diegogutierrez.dev"
          className="inline-flex min-h-[44px] items-center font-mono text-xs font-medium transition-colors hover:text-accent active:text-accent sm:text-sm"
        >
          Contact me
        </a>
      </div>
    </header>
  );
}

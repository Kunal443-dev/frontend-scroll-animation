import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CanSvg from "./CanSvg";
import StatsRow from "./StatsRow";

gsap.registerPlugin(ScrollTrigger);

function SplitChars({ text, className }) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className={`word-char inline-block ${className ?? ""}`}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </>
  );
}

export default function HeroSection() {
  const heroRef = useRef(null);
  const canRef = useRef(null);
  const accentRef = useRef(null);
  const scrollHintRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(accentRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: 0.5,
        ease: "power3.out",
      });

      gsap.from(".word-char", {
        opacity: 0,
        y: 70,
        stagger: 0.035,
        duration: 0.85,
        delay: 0.85,
        ease: "power4.out",
      });

      gsap.to(".stat-item", {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        delay: 1.5,
        ease: "power3.out",
      });

      gsap.to(scrollHintRef.current, {
        opacity: 1,
        duration: 1,
        delay: 2.2,
      });

      gsap.from(canRef.current, {
        y: 90,
        opacity: 0,
        rotation: -10,
        duration: 1.5,
        delay: 0.7,
        ease: "power4.out",
      });

      gsap.to(canRef.current, {
        y: -130,
        rotation: 14,
        scale: 1.18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      const handleMouseMove = (e) => {
        const xPct = (e.clientX / window.innerWidth - 0.5) * 22;
        const yPct = (e.clientY / window.innerHeight - 0.5) * 14;
        gsap.to(canRef.current, {
          x: xPct,
          y: yPct,
          duration: 1.4,
          ease: "power2.out",
          overwrite: "auto",
        });
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex flex-col justify-center overflow-hidden"
    >
      <div className="bg-grid absolute inset-0 z-0" />

      <div className="absolute -top-[10vw] -right-[10vw] w-[60vw] h-[60vw] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, rgba(255,61,0,0.07) 0%, transparent 70%)" }}
      />

      <div className="absolute bottom-[5vh] left-[20vw] w-[30vw] h-[30vw] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, rgba(245,240,232,0.025) 0%, transparent 70%)" }}
      />

      <div
        ref={canRef}
        className="absolute right-[8vw] top-1/2 -translate-y-1/2 z-10 will-change-transform"
        style={{ width: "clamp(200px, 26vw, 400px)", height: "clamp(340px, 52vw, 660px)" }}
      >
        <CanSvg />
      </div>

      <div className="relative z-10 px-[6vw]">
        <p
          ref={accentRef}
          className="font-serif italic text-accent opacity-0 translate-y-5 mb-3"
          style={{ fontSize: "clamp(0.9rem, 2vw, 1.9rem)", letterSpacing: "0.08em" }}
        >
          — Pure Energy. Zero Compromise.
        </p>

        <h1
          className="font-display text-cream leading-none"
          style={{ fontSize: "clamp(3.5rem, 9.5vw, 10rem)", letterSpacing: "0.35em" }}
        >
          <SplitChars text="WELCOME" />
        </h1>

         <h1
          className="font-display text-cream leading-none"
          style={{ fontSize: "clamp(3.5rem, 9.5vw, 10rem)", letterSpacing: "0.35em" }}
        >
         <SplitChars text="ITZFIZZ" />
        </h1>
      </div>

      <StatsRow />

      <div
        ref={scrollHintRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 z-10"
      >
        <span className="text-muted text-[0.6rem] tracking-widest3 uppercase font-body">
          Scroll
        </span>
        <div className="w-px h-14 bg-gradient-to-b from-muted to-transparent animate-scroll-pulse" />
      </div>
    </section>
  );
}
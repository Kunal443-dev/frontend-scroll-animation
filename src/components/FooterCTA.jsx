import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FooterCTA() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: titleRef.current, start: "top 80%" },
      });
      gsap.from(btnRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: { trigger: btnRef.current, start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center overflow-hidden bg-cream"
      style={{ height: "80vh" }}
    >
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse at center, rgba(13,13,13,0.05) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 text-center">
        <p className="text-accent text-[0.7rem] tracking-widest uppercase font-body mb-4">
          Ready?
        </p>

        <h2
          ref={titleRef}
          className="font-display text-ink leading-none"
          style={{ fontSize: "clamp(4rem, 12vw, 13rem)", letterSpacing: "0.15em" }}
        >
          GET YOURS
        </h2>

        <button
          ref={btnRef}
          className="mt-10 px-10 py-4 bg-ink text-cream font-body text-[0.75rem] tracking-widest3 uppercase hover:bg-accent transition-colors duration-300"
        >
          Shop Now →
        </button>
      </div>
    </section>
  );
}
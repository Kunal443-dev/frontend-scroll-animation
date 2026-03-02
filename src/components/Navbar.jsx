import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const links = ["Products", "Story", "Labs", "Shop"];

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.to(navRef.current, { opacity: 1, duration: 1, delay: 0.3, ease: "power2.out" });
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-[6vw] py-6 opacity-0"
    >
     
      <span className="font-display text-cream tracking-widest3 text-xl">
        ITZFIZZ
      </span>

     
      <div className="flex items-center gap-8">
        {links.map((l) => (
          <a
            key={l}
            href="#"
            className="text-muted text-[0.7rem] tracking-widest uppercase font-body hover:text-cream transition-colors duration-300"
          >
            {l}
          </a>
        ))}
      </div>
    </nav>
  );
}
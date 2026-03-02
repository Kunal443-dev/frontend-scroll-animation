import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollSection({ tag, title, sub, titleColor, bg }) {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(tagRef.current, {
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: tagRef.current,
          start: "top 82%",
        },
      });

      gsap.to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 82%",
        },
      });

      gsap.to(subRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: subRef.current,
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`${bg} relative`} style={{ height: "200vh" }}>
     
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
       
        <div className="bg-grid absolute inset-0 z-0" />

        
        <div className="relative z-10 text-center px-[6vw] max-w-4xl mx-auto">
         
          <p
            ref={tagRef}
            className="text-accent text-[0.7rem] tracking-widest uppercase font-body mb-6 opacity-0"
          >
            {tag}
          </p>

   
          <h2
            ref={titleRef}
            className={`font-display ${titleColor} leading-none opacity-0 translate-y-10`}
            style={{ fontSize: "clamp(3rem, 8vw, 8.5rem)", letterSpacing: "0.1em" }}
          >
            {title.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>

    
          <p
            ref={subRef}
            className="text-muted font-body leading-relaxed max-w-sm mx-auto mt-6 opacity-0 translate-y-5"
            style={{ fontSize: "clamp(0.85rem, 1.1vw, 1rem)" }}
          >
            {sub}
          </p>
        </div>
      </div>
    </section>
  );
}
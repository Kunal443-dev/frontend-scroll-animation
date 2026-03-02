import React from "react";

const STATS = [
  { num: "98", unit: "%", label: "Natural Ingredients" },
  { num: "3X",  unit: "",  label: "Energy Boost" },
  { num: "0",  unit: "g", label: "Added Sugar" },
  { num: "12", unit: "h", label: "Sustained Focus" },
];

export default function StatsRow() {
  return (
    <div className="flex items-stretch gap-[4vw] px-[6vw] mt-[5vh] relative z-10">
      {STATS.map((s, i) => (
        <React.Fragment key={s.label}>
          {i > 0 && (
            <div className="w-px bg-cream/10 self-stretch" />
          )}
          <div className="stat-item opacity-0 translate-y-8">
            <p className="font-display text-cream leading-none" style={{ fontSize: "clamp(2.4rem, 4.5vw, 5rem)" }}>
              {s.num}
              <span className="text-accent">{s.unit}</span>
            </p>
            <p className="text-muted text-[0.7rem] tracking-widest uppercase mt-1 font-body">
              {s.label}
            </p>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
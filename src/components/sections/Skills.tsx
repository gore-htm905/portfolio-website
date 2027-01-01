"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SkillsOrbit3D = dynamic(() => import("@/components/3d/SkillsOrbit3D"), {
  ssr: false,
  loading: () => <div className="skills-orbit-loading" aria-hidden="true"><span /></div>,
});

export function Skills() {
  const [active, setActive] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const categories = ["All", ...PORTFOLIO_DATA.skills.map((category) => category.title)];

  return (
    <section className="section-pad section-tint" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" number="02" eyebrow="What I work with" title="Tools for" highlight="curious minds." description="Explore the technologies I use across software, data and electronics. Drag the orbit to explore and select a glowing node to highlight it." />
        <div className="filter-row skill-orbit-filters" role="group" aria-label="Filter skill categories">
          {categories.map((category) => (
            <button
              className={`filter-pill ${active === category ? "selected" : ""}`}
              type="button"
              key={category}
              onClick={() => {
                setActive(category);
                setSelectedSkill(null);
              }}
              aria-pressed={active === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skills-orbit-stage">
          <SkillsOrbit3D activeCategory={active} selectedSkill={selectedSkill} onSelect={setSelectedSkill} />
          <div className="skills-orbit-center-label" aria-hidden="true">VEDANT GORE<span>SKILLS ORBIT</span></div>
          <p className="skills-orbit-hint" aria-hidden="true">Drag to rotate <span>•</span> Select a glowing node</p>
        </div>
        <p className="skills-orbit-status" role="status" aria-live="polite">
          {selectedSkill ? `Selected: ${selectedSkill}` : "Choose a skill node to highlight it."}
        </p>
      </div>
    </section>
  );
}

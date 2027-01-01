"use client";

import { useState } from "react";
import { BriefcaseBusiness, CalendarDays, GraduationCap, MapPin, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Journey() {
  const [tab, setTab] = useState<"experience" | "leadership">("experience");
  const entries = tab === "experience" ? PORTFOLIO_DATA.experience : PORTFOLIO_DATA.leadership;
  return (
    <section className="section-pad section-tint" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading id="journey-title" number="04" eyebrow="Experience & learning" title="The work behind" highlight="the work." description="Internship and student leadership experiences, alongside the academic path that grounds my projects." />
        <div className="journey-layout">
          <div className="journey-main">
            <div className="tab-row" role="tablist" aria-label="Experience and leadership">
              <button id="tab-experience" className={`journey-tab ${tab === "experience" ? "active" : ""}`} role="tab" aria-selected={tab === "experience"} aria-controls="journey-panel" onClick={() => setTab("experience")}><BriefcaseBusiness size={16} /> Experience</button>
              <button id="tab-leadership" className={`journey-tab ${tab === "leadership" ? "active" : ""}`} role="tab" aria-selected={tab === "leadership"} aria-controls="journey-panel" onClick={() => setTab("leadership")}><Users size={16} /> ETSA leadership</button>
            </div>
            <div className="journey-timeline" id="journey-panel" role="tabpanel" aria-labelledby={tab === "experience" ? "tab-experience" : "tab-leadership"}>
              <AnimatePresence mode="wait">
                <motion.div key={tab} className="journey-list" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
                  {entries.map((entry, index) => (
                    <article className="journey-entry" key={`${entry.organization}-${entry.role}`}>
                      <span className={`timeline-marker ${tab === "leadership" ? "amber" : ""}`} aria-hidden="true">{tab === "experience" ? <BriefcaseBusiness size={14} /> : <Users size={14} />}</span>
                      <div className="journey-card glass-panel">
                        <div className="journey-card-top"><span className={`type-tag ${tab === "leadership" ? "tag-amber" : ""}`}>{"type" in entry ? entry.type : "Leadership"}</span><span className="journey-period"><CalendarDays size={13} />{entry.period}</span></div>
                        <h3>{entry.role}</h3><p className="journey-org">{entry.organization}</p>
                        {"location" in entry && <p className="journey-location"><MapPin size={13} />{entry.location}</p>}
                        <ul className="journey-points">{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
                      </div>
                      {index < entries.length - 1 && <span className="timeline-stem" aria-hidden="true" />}
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <aside className="education-panel">
            <div className="education-heading"><span className="icon-tile cyan"><GraduationCap size={18} /></span><div><span className="mini-label">ACADEMIC BACKGROUND</span><h3>Education</h3></div></div>
            <div className="education-list">
              {PORTFOLIO_DATA.education.map((item, index) => (
                <div className="education-item" key={item.degree}>
                  <span className="education-bullet">0{index + 1}</span>
                  <div><span className="edu-status">{item.status}</span><h4>{item.degree}</h4><p>{item.institution}</p><small>{item.period}</small></div>
                </div>
              ))}
            </div>
            <p className="education-note">Education details are included as supplied; add graduation years if you want them shown.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

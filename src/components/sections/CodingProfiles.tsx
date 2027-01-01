import { ArrowUpRight } from "lucide-react";
import { Icons } from "@/components/ui/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const profiles = [
  { label: "GitHub", detail: "Code, experiments & repositories", href: PORTFOLIO_DATA.personalInfo.socialLinks.github, icon: Icons.Github, tone: "indigo" },
  { label: "LinkedIn", detail: "Professional profile & updates", href: PORTFOLIO_DATA.personalInfo.socialLinks.linkedin, icon: Icons.Linkedin, tone: "cyan" },
  { label: "LeetCode", detail: "Problem-solving practice", href: PORTFOLIO_DATA.personalInfo.socialLinks.leetcode, icon: Icons.LeetCode, tone: "amber" },
  { label: "GeeksforGeeks", detail: "Practice profile", href: PORTFOLIO_DATA.personalInfo.socialLinks.geeksforgeeks, icon: Icons.GeeksForGeeks, tone: "violet" },
];

export function CodingProfiles() {
  return (
    <section className="section-pad profile-section" aria-labelledby="profiles-title">
      <div className="container">
        <SectionHeading id="profiles-title" number="05" eyebrow="Find me online" title="Coding profiles &" highlight="community." description="Follow along across engineering, professional and problem-solving platforms." />
        <div className="profile-grid">
          {profiles.map(({ label, detail, href, icon: Icon, tone }, index) => (
            <GlassCard className="profile-card" key={label} delay={index * 0.06}>
              <span className={`icon-tile ${tone}`}><Icon className="w-[19px] h-[19px]" /></span>
              <div className="profile-card-copy"><h3>{label}</h3><p>{detail}</p></div>
              <a href={href} target="_blank" rel="noreferrer" className="profile-arrow" aria-label={`Open ${label} profile`}><ArrowUpRight size={18} /></a>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

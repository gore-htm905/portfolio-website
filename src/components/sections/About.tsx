import { BookOpen, BrainCircuit, CircuitBoard, Code2, GraduationCap, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const focusAreas = [
  { icon: GraduationCap, title: "ENTC & Systems", text: "Studying B.Tech Electronics & Telecommunication Engineering at PCCOE, Pune, with a strong foundation in signals, control and digital systems.", tone: "indigo" },
  { icon: Code2, title: "Full-Stack Development", text: "Developing interactive web applications, REST APIs, and database-backed products with React, Next.js, Node.js, and Supabase.", tone: "violet" },
  { icon: BrainCircuit, title: "Agentic AI & RAG", text: "Exploring Large Language Models, LangChain, LangGraph, and Retrieval-Augmented Generation for reasoning and structured workflows.", tone: "cyan" },
  { icon: CircuitBoard, title: "Simulations & Hardware", text: "Building engineering simulations and digital hardware designs that bridge traditional engineering with modern software.", tone: "amber" },
];

export function About() {
  const { personalInfo, metrics, education } = PORTFOLIO_DATA;
  return (
    <section className="section-pad" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" number="01" eyebrow="A little about me" title="Engineering meets" highlight="intelligent software." description="Bridging Electronics & Telecommunication Engineering with full-stack development, Agentic AI, and practical problem-solving." />
        <div className="about-layout">
          <div className="about-story">
            <p className="about-lead">I am a B.Tech Electronics and Telecommunication Engineering student at <span>Pimpri Chinchwad College of Engineering, Pune</span>, with a strong interest in full-stack development, artificial intelligence and engineering innovation.</p>
            <p>My work involves developing interactive web applications, intelligent automation systems and engineering simulations that combine software with practical problem-solving.</p>
            <p>Alongside web development, I am exploring Agentic AI, Large Language Models, LangChain, LangGraph and Retrieval-Augmented Generation to build intelligent applications capable of reasoning, retrieving information and executing structured workflows. With a foundation in electronics, programming and analytical thinking, I aim to bridge traditional engineering with modern software and AI technologies.</p>
            <div className="about-place"><MapPin size={16} /><span>{personalInfo.location}</span><span className="place-divider" /> <BookOpen size={16} /><span>Currently pursuing B.Tech</span></div>
            <div className="education-mini">
              <div className="edu-symbol"><GraduationCap size={20} /></div>
              <div><span className="mini-label">EDUCATION</span><b>{education[0].degree}</b><small>{education[0].institution}</small></div>
              <span className="edu-status">{education[0].period}</span>
            </div>
          </div>
          <div className="focus-grid">
            {focusAreas.map(({ icon: Icon, title, text, tone }, index) => (
              <GlassCard className="focus-card" key={title} delay={index * 0.06}>
                <div className={`icon-tile ${tone}`}><Icon size={19} /></div>
                <h3>{title}</h3><p>{text}</p>
              </GlassCard>
            ))}
          </div>
        </div>
        <div className="metrics-row" aria-label="Portfolio highlights">
          {metrics.map((metric, index) => (
            <div className="metric" key={metric.label}>
              <span className={`metric-marker marker-${index}`} />
              <strong>{metric.value}</strong><span>{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="about-caption"><BrainCircuit size={16} /> Grounded in engineering. Driven to make useful things.</div>
      </div>
    </section>
  );
}

"use client";

import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Icons } from "@/components/ui/Icons";
import { motion, useReducedMotion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

import HeroOrbit from "@/components/3d/HeroOrbit";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { personalInfo } = PORTFOLIO_DATA;

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-wash" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div className="eyebrow-pill font-mono text-sm tracking-widest uppercase" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <span className="status-dot" /> HI, I AM VEDANT.
          </motion.div>
          <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.06 }}>
            ENTC Engineer, <span className="text-xabedLime">Full-Stack</span> Developer &amp; <span className="text-xabedLime">AI</span> Builder.
          </motion.h1>
          <motion.p className="hero-subtitle" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.14 }}>
            Electronics &amp; Telecommunication Engineering Student at <strong>PCCOE, Pune</strong><span className="subtitle-divider">•</span>AI Engineering Enthusiast
          </motion.p>
          <motion.p className="hero-description" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.22 }}>
            {personalInfo.bio}
          </motion.p>
          <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={17} /></a>
            <a className="button button-glass" href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">View resume <ArrowUpRight size={17} /></a>
            <a className="button button-glass" href={personalInfo.resumeUrl} download="Vedant_Gore_Resume.pdf" aria-label="Download Resume PDF">Download <Icons.Download size={17} /></a>
          </motion.div>
          <motion.div className="hero-social-row" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.42 }}>
            <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer"><Icons.Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
            <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer"><Icons.Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
            <a href={personalInfo.socialLinks.leetcode} target="_blank" rel="noreferrer"><Icons.LeetCode className="w-[17px] h-[17px] text-amber-500" /> LeetCode <ArrowUpRight size={13} /></a>
            <a href={personalInfo.socialLinks.geeksforgeeks} target="_blank" rel="noreferrer"><Icons.GeeksForGeeks className="w-[17px] h-[17px] text-emerald-600" /> GFG <ArrowUpRight size={13} /></a>
            <a href={`mailto:${personalInfo.email}`}><Icons.ExternalLink size={15} /> Email <ArrowUpRight size={13} /></a>
            <span className="hero-location"><Icons.Location size={15} /> {personalInfo.location}</span>
          </motion.div>
          <div className="hero-academic"><span className="academic-icon"><Sparkles size={14} /></span>{personalInfo.subtitle}</div>
        </div>

        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.14 }}>
          <div className="art-glow art-glow-one" aria-hidden="true" />
          <div className="art-glow art-glow-two" aria-hidden="true" />
          <div className="hero-portrait-wrap">
            <div className="hero-portrait-arch rounded-t-[140px] rounded-b-3xl border-2 border-xabedLime shadow-limeGlow bg-xabedCard/90">
              <div className="hero-portrait-inner rounded-t-[130px] rounded-b-2xl">
                <img
                  src={personalInfo.avatar}
                  alt="Vedant Gore"
                  width={400}
                  height={400}
                  decoding="async"
                  className="hero-portrait-image rounded-t-[130px] rounded-b-2xl"
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                />
              </div>
            </div>
            <HeroOrbit />
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span>Scroll to explore</span><ArrowDown size={15} /></a>
    </section>
  );
}

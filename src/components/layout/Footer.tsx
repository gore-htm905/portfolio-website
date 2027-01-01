import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { Icons } from "@/components/ui/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const footerLinks = [
  ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["journey", "Journey"], ["contact", "Contact"],
];

export function Footer() {
  const { personalInfo } = PORTFOLIO_DATA;
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <a className="brand" href="#home" aria-label="Back to home"><span className="brand-mark">VG</span><span className="brand-dot">.</span></a>
          <p>Building at the intersection of software, systems and engineering.</p>
          <div className="footer-socials">
            <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icons.Github size={18} /></a>
            <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icons.Linkedin size={18} /></a>
            <a href={personalInfo.socialLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Icons.LeetCode className="w-[18px] h-[18px]" /></a>
            <a href={personalInfo.socialLinks.geeksforgeeks} target="_blank" rel="noreferrer" aria-label="GeeksforGeeks"><Icons.GeeksForGeeks className="w-[18px] h-[18px]" /></a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <div className="footer-nav-block">
          <p className="footer-label">Explore</p>
          <div className="footer-links">
            {footerLinks.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </div>
        </div>
        <div className="footer-note">
          <p className="footer-label">Have a project in mind?</p>
          <p>Open to thoughtful collaborations and conversations about technology.</p>
          <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Vedant Gore</span>
        <span>Designed with curiosity · Built with Next.js</span>
        <a href="#home" className="back-top">Back to top <ArrowUp size={15} /></a>
      </div>
    </footer>
  );
}

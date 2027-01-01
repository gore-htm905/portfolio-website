"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { Icons } from "@/components/ui/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const { personalInfo } = PORTFOLIO_DATA;
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const subject = String(form.get("subject") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    if (!name || !email || !subject || !message) {
      setStatus("Please complete each field before opening your email draft.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }
    const body = `Name: ${name}\r\nEmail: ${email}\r\n\r\n${message}`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Email draft prepared for ${personalInfo.email}. Please send it from your email app.`);
  }

  return (
    <section className="section-pad contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" number="06" eyebrow="Start a conversation" title="Have an idea?" highlight="Let's make it real." description="I’m always glad to talk about engineering, software, collaborative projects and new ideas." />
        <div className="contact-layout">
          <div className="contact-copy">
            <div className="contact-callout"><span className="contact-orbit"><Mail size={24} /></span><div><h3>Say hello</h3><p>Share a little about what you have in mind. The form opens your email app; it does not send or store messages on this website.</p></div></div>
            <div className="contact-direct"><span className="direct-label">DIRECT CONTACT</span><a href={`mailto:${personalInfo.email}`}><Mail size={17} />{personalInfo.email}<ArrowUpRight size={15} /></a><span className="contact-location"><MapPin size={15} />{personalInfo.location}</span></div>
            <div className="contact-socials">
              <a href={personalInfo.socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icons.Github size={18} /></a>
              <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icons.Linkedin size={18} /></a>
              <a href={personalInfo.socialLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Icons.LeetCode className="w-[18px] h-[18px] text-amber-500" /></a>
              <a href={personalInfo.socialLinks.geeksforgeeks} target="_blank" rel="noreferrer" aria-label="GeeksforGeeks"><Icons.GeeksForGeeks className="w-[18px] h-[18px] text-emerald-600" /></a>
            </div>
          </div>
          <form className="contact-form glass-panel" onSubmit={handleSubmit}>
            <div className="form-two-col">
              <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="A project, a question, a hello..." required /></label>
            <label>Message<textarea name="message" rows={5} placeholder="Tell me a little about it..." required /></label>
            <button className="button button-primary send-button" type="submit">Open email draft <Send size={16} /></button>
            <p className="form-note" role="status" aria-live="polite">{status || "Your message stays in your email app until you choose to send it."}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

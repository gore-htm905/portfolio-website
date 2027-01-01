"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, Briefcase, Cpu } from "lucide-react";
import { Icons } from "@/components/ui/Icons";
import {
  PORTFOLIO_DATA,
  PROJECT_CATEGORIES,
  getCategoryProjectCount,
  getProjectsByPrimaryCategory,
  getTotalUniqueProjectsCount,
  type PrimaryProjectCategory,
  type Project,
  type ProjectCategoryMeta,
} from "@/data/portfolioData";
import { SectionHeading } from "@/components/ui/SectionHeading";

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function CategoryIcon({ icon, size = 22 }: { icon: ProjectCategoryMeta["icon"]; size?: number }) {
  switch (icon) {
    case "award":
      return <Award size={size} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase size={size} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={size} aria-hidden="true" />;
  }
}

function ProjectPlaceholder({ project }: { project: Project }) {
  const common = (
    <>
      <div className="ph-bar short" />
      <div className="ph-bar mid" />
      <div className="ph-line-lime" />
    </>
  );

  let visual: React.ReactNode;
  switch (project.id) {
    case "fiberverse":
      visual = (
        <div className="ph-block">
          <div className="ph-wave">
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 40 C 40 10, 60 10, 100 40 S 160 70, 200 40 S 260 10, 300 40 S 360 70, 400 40" fill="none" stroke="#C8F312" strokeWidth="2.5" />
              <path d="M0 52 C 40 22, 60 22, 100 52 S 160 82, 200 52 S 260 22, 300 52 S 360 82, 400 52" fill="none" stroke="rgba(200,243,18,0.35)" strokeWidth="1.5" />
            </svg>
          </div>
          <div style={{ height: 10 }} />
          <div className="ph-grid">
            <div className="ph-bar" />
            <div className="ph-bar" />
          </div>
        </div>
      );
      break;
    case "adaptive-pid":
      visual = (
        <div className="ph-block">
          <div className="ph-wave">
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 65 L 40 65 L 40 20 L 90 30 L 130 18 L 170 24 L 220 22 L 400 22" fill="none" stroke="#C8F312" strokeWidth="2.5" />
              <path d="M0 65 L 400 65" fill="none" stroke="#2A2A2A" strokeWidth="1" />
            </svg>
          </div>
          <div style={{ height: 10 }} />
          <div className="ph-grid">
            <div className="ph-bar" />
            <div className="ph-bar" />
          </div>
        </div>
      );
      break;
    case "ecotrack":
    case "finance-tracker":
      visual = (
        <div className="ph-block">
          <div className="ph-chart" aria-hidden="true">
            <span style={{ height: "35%" }} />
            <span style={{ height: "55%" }} className="hl" />
            <span style={{ height: "40%" }} />
            <span style={{ height: "75%" }} className="hl" />
            <span style={{ height: "50%" }} />
            <span style={{ height: "90%" }} className="hl" />
            <span style={{ height: "60%" }} />
          </div>
          <div style={{ height: 10 }} />
          <div className="ph-grid">
            <div className="ph-bar" />
            <div className="ph-bar" />
          </div>
        </div>
      );
      break;
    case "mhtcet-generator":
    case "techpath-domain-navigator":
    case "raweb":
      visual = (
        <div className="ph-block">
          <div className="ph-list-row" style={{ width: "100%" }} />
          <div className="ph-list-row" style={{ width: "92%" }} />
          <div className="ph-list-row" style={{ width: "96%" }} />
          <div className="ph-list-row" style={{ width: "84%" }} />
          <div className="ph-list-row" style={{ width: "90%" }} />
          <div className="ph-line-lime" style={{ marginTop: 10 }} />
        </div>
      );
      break;
    case "smart-network-monitor":
    case "ai-engineering-lab":
      visual = (
        <div className="ph-block">
          <div className="ph-wave">
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 50 L 50 50 L 70 22 L 95 62 L 130 35 L 175 45 L 210 18 L 245 58 L 290 30 L 340 42 L 400 28" fill="none" stroke="#C8F312" strokeWidth="2.2" />
            </svg>
          </div>
          <div style={{ height: 10 }} />
          <div className="ph-grid">
            <div className="ph-bar" />
            <div className="ph-bar" />
          </div>
        </div>
      );
      break;
    default:
      visual = (
        <div className="ph-block">
          <div className="ph-wave">
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 55 L 60 55 L 80 25 L 120 60 L 160 30 L 220 50 L 280 20 L 340 45 L 400 35" fill="none" stroke="#C8F312" strokeWidth="2" />
            </svg>
          </div>
          <div style={{ height: 10 }} />
          <div className="ph-grid">
            <div className="ph-bar" />
            <div className="ph-bar" />
          </div>
        </div>
      );
  }

  return (
    <div className="project-placeholder">
      {common}
      {visual}
      <div className="ph-label">{project.title} • {project.category}</div>
    </div>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  const [imgOk, setImgOk] = useState(true);
  const slug = slugify(project.title);
  const href = project.liveUrl || project.githubUrl;
  const label = project.liveUrl ? `Open ${project.title} live demo` : project.githubUrl ? `Open ${project.title} repository` : project.title;
  const displayUrl = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "")
    : project.githubUrl
      ? project.githubUrl.replace(/^https?:\/\//, "")
      : slug;
  const showImage = Boolean(project.image) && imgOk;

  const content = (
    <>
      <div className="browser-bar" aria-hidden="true">
        <span className="dot" /><span className="dot" /><span className="dot" />
        <span className="browser-url">{displayUrl}</span>
      </div>
      <div className="browser-viewport">
        {showImage ? (
          <img
            src={project.image}
            alt={project.imageAlt || `${project.title} preview`}
            width={project.imageWidth || 1600}
            height={project.imageHeight || 900}
            loading="lazy"
            decoding="async"
            className={project.imageFit === "contain" ? "is-contain" : "is-cover"}
            onError={() => setImgOk(false)}
          />
        ) : (
          <ProjectPlaceholder project={project} />
        )}
      </div>
    </>
  );

  if (!href) {
    return <div className="browser-frame is-static">{content}</div>;
  }

  return (
    <a className="browser-frame" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} data-cursor="media">
      {content}
    </a>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isEven = index % 2 === 1;
  const fromLeft = !isEven;
  const [distance, setDistance] = useState(120);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setDistance(mq.matches ? 40 : 120);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.45"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [fromLeft ? -distance : distance, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    [fromLeft ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)", "inset(0 0% 0 0%)"]
  );
  const detailsY = useTransform(scrollYProgress, [0.15, 1], [24, 0]);
  const detailsOpacity = useTransform(scrollYProgress, [0.15, 1], [0, 1]);

  const rowStyle = reduceMotion ? undefined : { x, opacity, scale };
  const mediaStyle = reduceMotion ? undefined : { clipPath };
  const detailStyle = reduceMotion ? undefined : { y: detailsY, opacity: detailsOpacity };

  return (
    <motion.article
      ref={ref}
      className={`project-row ${isEven ? "is-reversed" : ""}`}
      style={rowStyle}
    >
      <motion.div className="project-row-media" style={mediaStyle}>
        <ProjectMedia project={project} />
      </motion.div>
      <motion.div className="project-row-details" style={detailStyle}>
        <div className="project-row-badges">
          <span>{project.category}</span>
          {project.featured && <span>Featured</span>}
        </div>
        <span className="project-index">{String(index + 1).padStart(2, "0")}.</span>
        <h3 className="project-row-title">{project.title}</h3>
        <p className="project-row-desc">{project.description}</p>
        <div className="project-row-tags">
          {project.techStack.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
        <div className="project-row-links">
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              Repository <ArrowUpRight size={16} />
            </a>
          ) : (
            <span className="no-demo"><span /> Repository unavailable</span>
          )}
          {project.liveUrl ? (
            <a className="live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live demo <ArrowUpRight size={16} />
            </a>
          ) : (
            <span className="no-demo"><span /> Live demo unavailable</span>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<PrimaryProjectCategory>("flagship");
  const reduceMotion = useReducedMotion();
  const collectionRef = useRef<HTMLDivElement>(null);

  const totalProjectsCount = useMemo(() => getTotalUniqueProjectsCount(), []);
  const activeProjects = useMemo(
    () => getProjectsByPrimaryCategory(selectedCategory),
    [selectedCategory]
  );
  const activeCategoryMeta = useMemo(
    () => PROJECT_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? PROJECT_CATEGORIES[0],
    [selectedCategory]
  );
  const otherCategories = useMemo(
    () => PROJECT_CATEGORIES.filter((cat) => cat.id !== selectedCategory),
    [selectedCategory]
  );

  function handleSelectCategory(categoryId: PrimaryProjectCategory, scrollToCollection = false) {
    setSelectedCategory(categoryId);
    if (scrollToCollection && collectionRef.current) {
      collectionRef.current.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  return (
    <section className="section-pad projects-section-wrap" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects-header-row">
          <SectionHeading
            id="projects-title"
            number="03"
            eyebrow="Selected work"
            title="Projects built"
            highlight="to explore."
            description="A collection of software applications, intelligent systems, engineering simulations and real-world solutions built through experimentation and practical problem-solving."
          />
          <div className="projects-header-actions">
            <div className="projects-total-badge" aria-label={`${totalProjectsCount} unique projects across ${PROJECT_CATEGORIES.length} categories`}>
              <span className="total-dot" />
              <span><strong>{totalProjectsCount} Unique Projects</strong> Across {PROJECT_CATEGORIES.length} Categories</span>
            </div>
            <a
              className="button button-glass projects-github-link"
              href={PORTFOLIO_DATA.personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icons.Github size={16} /> View GitHub Profile <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="category-cards-grid" role="group" aria-label="Project categories">
          {PROJECT_CATEGORIES.map((category) => {
            const count = getCategoryProjectCount(category.id);
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                className={`category-card ${isActive ? "is-active" : "is-inactive"}`}
                aria-pressed={isActive}
                onClick={() => handleSelectCategory(category.id)}
              >
                <div className="category-card-top">
                  <span className="category-card-icon">
                    <CategoryIcon icon={category.icon} size={22} />
                  </span>
                  <span className="category-card-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="category-card-body">
                  <h3 className="category-card-title">{category.title}</h3>
                  <p className="category-card-tagline">{category.tagline}</p>
                </div>
                <div className="category-card-footer">
                  <span className="category-card-count">{count} {count === 1 ? "Project" : "Projects"}</span>
                  <span className="category-card-state">{isActive ? "Selected" : "Explore"}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div id="projects-collection" ref={collectionRef} className="category-selection-status" role="status" aria-live="polite">
          <span className="total-dot" />
          <span>
            <strong>{activeCategoryMeta.title}</strong> — Showing {activeProjects.length} of {totalProjectsCount} projects
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="projects-rows"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {activeProjects.map((project, index) => (
              <ProjectRow key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="explore-more-box">
          <div className="explore-more-copy">
            <span className="explore-more-eyebrow">Continue exploring</span>
            <h3>Explore more of my work</h3>
            <p>Switch categories to view additional web applications, collaborative builds, and engineering lab experiments.</p>
          </div>
          <div className="explore-more-actions">
            {otherCategories.map((category) => {
              const count = getCategoryProjectCount(category.id);
              return (
                <button
                  key={category.id}
                  type="button"
                  className="button button-glass explore-more-btn"
                  onClick={() => handleSelectCategory(category.id, true)}
                >
                  <CategoryIcon icon={category.icon} size={17} />
                  <span>{category.title}</span>
                  <span className="explore-count-pill">{count}</span>
                  <ArrowRight size={16} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

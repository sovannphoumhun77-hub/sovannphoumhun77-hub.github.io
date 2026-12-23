import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Code2,
  GraduationCap,
  HeartPulse,
  MapPin,
  RefreshCw,
  Smartphone,
  Trophy,
} from "lucide-react";
import { profileData } from "./data/profile";
import Navbar from "./components/Navbar";
import Lightbox from "./components/Lightbox";
import CamHealthModal from "./components/CamHealthModal";
import SkillsSection from "./components/SkillsSection";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [portraitIdx, setPortraitIdx] = useState(0);
  const [hackSlide, setHackSlide] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [camHealthOpen, setCamHealthOpen] = useState(false);

  const {
    personal,
    about,
    experience,
    achievements,
    exchange,
    skills,
    projectsResearch,
    business,
    contact,
  } = profileData;
  const activePortrait = personal.heroPortraits[portraitIdx];
  const activeHackPhoto = achievements.photos[hackSlide];

  // Unified lightbox list across all photos (shows original full scenes for hero portraits)
  const allPhotos = useMemo(
    () => [
      ...personal.heroPortraits.map((p) => ({
        ...p,
        src: p.fullSrc || p.src,
      })),
      experience.photo,
      ...achievements.photos,
      ...exchange.photos,
      ...projectsResearch.items
        .filter((item) => item.image)
        .map((item) => ({
          src: item.image,
          title: item.imageTitle || item.title,
          caption: item.subtitle,
        })),
    ],
    [
      personal.heroPortraits,
      experience.photo,
      achievements.photos,
      exchange.photos,
      projectsResearch.items,
    ]
  );

  const openLightboxBySrc = (src) => {
    const idx = allPhotos.findIndex((p) => p.src === src);
    if (idx !== -1) setLightboxIdx(idx);
  };

  useEffect(() => {
    const ids = [
      "hero",
      "about",
      "experience",
      "achievements",
      "exchange",
      "skills",
      "projects",
      "business",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const togglePortrait = () => {
    setPortraitIdx((prev) => (prev + 1) % personal.heroPortraits.length);
  };

  return (
    <>
      <Navbar fullName={personal.fullName} activeSection={activeSection} />

      {/* ================================================================
          SECTION 1: FULL-SCREEN WHITE HERO WITH EDITORIAL WAIST-UP CUTOUT
          Left: SOVANNPHOUM HUN | Center: Cutout + Blue Halo | Right: Blue HUD
         ================================================================ */}
      <section id="hero" className="hero-fullscreen">
        {/* Subtle Phnom Penh coordinates & rotating blue architectural telemetry ring */}
        <div className="hero-coords" aria-hidden="true">
          11.5564° N · 104.9282° E // PHNOM PENH
        </div>

        <svg
          className="hero-editorial-ring"
          viewBox="0 0 560 560"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="blueStudioGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="280" cy="280" r="250" fill="url(#blueStudioGlow)" />
          <g className="hero-ring-spin">
            <circle
              cx="280"
              cy="280"
              r="242"
              stroke="#1d4ed8"
              strokeOpacity="0.18"
              strokeWidth="1.2"
              strokeDasharray="6 10"
            />
            <circle
              cx="280"
              cy="280"
              r="198"
              stroke="#0284c7"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </g>
          {/* Precision HUD crosshair ticks */}
          <line x1="280" y1="22" x2="280" y2="42" stroke="#2563eb" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="280" y1="518" x2="280" y2="538" stroke="#2563eb" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="22" y1="280" x2="42" y2="280" stroke="#2563eb" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="518" y1="280" x2="538" y2="280" stroke="#2563eb" strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>

        {/* Waist-up transparent PNG cutout with silky bottom fade */}
        <div className="hero-cutout-stage">
          <AnimatePresence mode="wait">
            <motion.img
              key={activePortrait.src}
              src={activePortrait.src}
              alt={activePortrait.title}
              className={`hero-cutout-img ${activePortrait.variant === "bust" ? "bust" : ""}`}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openLightboxBySrc(activePortrait.fullSrc || activePortrait.src)}
            />
          </AnimatePresence>
        </div>

        <div className="container hero-foreground">
          <div className="hero-3col">
            {/* LEFT COLUMN: SOVANNPHOUM HUN + Metadata */}
            <motion.div
              className="hero-left"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-kicker">
                <span className="hero-kicker-line" />
                <span>PORTFOLIO // 2026</span>
              </div>

              <h1 className="hero-name">
                {personal.firstName}
                <span className="hero-name-accent">{personal.lastName}</span>
              </h1>

              <div className="hero-meta-list">
                <div className="hero-meta-item">
                  <span className="hero-meta-icon">
                    <MapPin size={15} />
                  </span>
                  <span>{personal.location}</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-icon">
                    <GraduationCap size={15} />
                  </span>
                  <span>{personal.studyLine}</span>
                </div>
                <div className="hero-meta-item">
                  <span className="hero-meta-icon">
                    <Code2 size={15} />
                  </span>
                  <span>{personal.focusLine}</span>
                </div>
              </div>
            </motion.div>

            {/* CENTER SPACER: Leaves full-height cutout completely clear */}
            <div className="hero-center" />

            {/* RIGHT COLUMN: 3 Stacked Crisp Light-Blue HUD Telemetry Cards */}
            <motion.div
              className="hero-right"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <a href="#experience" className="hud-box telemetry-card">
                <div className="telemetry-label">
                  <span>CURRENTLY</span>
                  <ArrowUpRight size={13} />
                </div>
                <div className="telemetry-title">{personal.telemetry.currentlyTitle}</div>
                <div className="telemetry-sub">{personal.telemetry.currentlySub}</div>
              </a>

              <a href="#achievements" className="hud-box telemetry-card">
                <div className="telemetry-label">
                  <span>FEATURED WIN</span>
                  <ArrowUpRight size={13} />
                </div>
                <div className="telemetry-title">{personal.telemetry.latestTitle}</div>
                <div className="telemetry-sub">{personal.telemetry.latestSub}</div>
                <svg className="sparkline-svg" viewBox="0 0 220 32" fill="none" aria-hidden="true">
                  <path
                    d="M2 26 L36 22 L68 24 L102 14 L138 17 L174 8 L218 4"
                    stroke="#2563eb"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="218" cy="4" r="3.5" fill="#0284c7" />
                </svg>
              </a>

              <div className="hud-box telemetry-card">
                <div className="telemetry-label">
                  <span>AT A GLANCE</span>
                </div>
                <div className="glance-grid">
                  {personal.telemetry.glance.map((g) => (
                    <div key={g.label}>
                      <div className="glance-num">{g.value}</div>
                      <div className="glance-label">{g.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* HERO BOTTOM BAR */}
          <div className="hero-bottom-bar">
            <button
              type="button"
              className="portrait-switch-btn"
              onClick={togglePortrait}
              aria-pressed={portraitIdx === 1}
            >
              <span className="switch-circle">
                <RefreshCw size={13} />
              </span>
              <span>SHOW {activePortrait.switchLabel}</span>
            </button>

            <a href="#experience" className="chamfer-btn chamfer-btn-primary">
              EXPLORE WORK <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: ABOUT (Dark Midnight Navy Bookend)
         ================================================================ */}
      <section id="about" className="section-dark band">
        <div className="container">
          <motion.div
            className="section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <h2 className="display-heading">ABOUT</h2>
            <div className="head-eyebrow">
              <div className="head-eyebrow-top">{about.eyebrow}</div>
              <div className="head-eyebrow-sub">{about.eyebrowSub}</div>
            </div>
          </motion.div>

          <motion.div
            className="about-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <div className="about-copy">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="about-facts-grid">
              {about.facts.map((fact) => (
                <div className="hud-box-dark fact-card" key={fact.label}>
                  <div className="fact-label">{fact.label}</div>
                  <div className="fact-value">{fact.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: EXPERIENCE — CAMBODIA ASIA BANK (Light Canvas)
         ================================================================ */}
      <section id="experience" className="section-light band">
        <div className="container">
          <motion.div
            className="section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <h2 className="display-heading">PROFESSIONAL WORK EXPERIENCE</h2>
            <div className="head-eyebrow">
              <div className="head-eyebrow-top">{experience.kicker}</div>
              <div className="head-eyebrow-sub">{experience.kickerRight}</div>
            </div>
          </motion.div>

          <motion.article
            className="hud-box feature-split"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <div>
              <div
                className="chamfer-photo-stage stage-3-2"
                onClick={() => openLightboxBySrc(experience.photo.src)}
              >
                <img src={experience.photo.src} alt={experience.photo.title} />
              </div>
            </div>

            <div>
              <div className="feature-eyebrow">{experience.period}</div>
              <h3 className="feature-title">{experience.organization}</h3>
              <div className="feature-sub">{experience.role}</div>

              <div className="desc-box">{experience.description}</div>

              <div className="meta-strip">
                <div>
                  <div className="meta-strip-label">PERIOD</div>
                  <div className="meta-strip-val">{experience.period}</div>
                </div>
                <div>
                  <div className="meta-strip-label">LOCATION</div>
                  <div className="meta-strip-val">{experience.location}</div>
                </div>
                <div>
                  <div className="meta-strip-label">FOCUS</div>
                  <div className="meta-strip-val">{experience.focus}</div>
                </div>
              </div>

              <div className="tag-row">
                {experience.tags.map((t) => (
                  <span className="hud-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: ACHIEVEMENTS — CAMDX HACKATHON 2026 (2-Photo Carousel)
         ================================================================ */}
      <section id="achievements" className="section-light band" style={{ paddingTop: 28 }}>
        <div className="container">
          <motion.div
            className="section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <h2 className="display-heading">ACHIEVEMENTS</h2>
            <div className="head-eyebrow">
              <div className="head-eyebrow-top">{achievements.kicker}</div>
              <div className="head-eyebrow-sub">{achievements.kickerRight}</div>
            </div>
          </motion.div>

          <motion.article
            className="hud-box achievement-split"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            {/* Adaptive Photo Stage: Portrait fills cleanly, Landscape fits 100% over matching blur */}
            <div className="achievement-photo-col">
              <div
                className="chamfer-photo-stage achievement-photo-stage"
                onClick={() => openLightboxBySrc(activeHackPhoto.src)}
              >
                {activeHackPhoto.orientation === "landscape" && (
                  <img
                    src={activeHackPhoto.src}
                    alt=""
                    aria-hidden="true"
                    className="slide-blur-bg"
                  />
                )}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeHackPhoto.src}
                    src={activeHackPhoto.src}
                    alt={activeHackPhoto.title}
                    className="slide-main-img"
                    style={{
                      objectFit: activeHackPhoto.orientation === "landscape" ? "contain" : "cover",
                      objectPosition:
                        activeHackPhoto.orientation === "landscape" ? "center center" : "center 36%",
                    }}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28 }}
                  />
                </AnimatePresence>

                <span className="award-badge">
                  <Trophy size={13} /> {achievements.badge} · {achievements.prize}
                </span>

                <div className="carousel-controls" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="carousel-arrow"
                    onClick={() =>
                      setHackSlide(
                        (prev) => (prev - 1 + achievements.photos.length) % achievements.photos.length
                      )
                    }
                    aria-label="Previous hackathon photo"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <div className="carousel-dots">
                    {achievements.photos.map((p, idx) => (
                      <button
                        key={p.src}
                        type="button"
                        className={`carousel-dot ${hackSlide === idx ? "active" : ""}`}
                        onClick={() => setHackSlide(idx)}
                        aria-label={`Photo ${idx + 1} of ${achievements.photos.length}`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    className="carousel-arrow"
                    onClick={() => setHackSlide((prev) => (prev + 1) % achievements.photos.length)}
                    aria-label="Next hackathon photo"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="caption-slot">
                <div className="caption-slot-title">
                  {activeHackPhoto.title} ({hackSlide + 1}/{achievements.photos.length})
                </div>
                <div className="caption-slot-text">{activeHackPhoto.caption}</div>
              </div>
            </div>

            <div className="achievement-content-col">
              <div className="feature-eyebrow">{achievements.eyebrow}</div>
              <h3 className="feature-title">
                {achievements.titleTop}
                <br />
                <span style={{ color: "var(--blue-primary)" }}>{achievements.titleSub}</span>
              </h3>
              <div className="feature-sub">{achievements.projectName}</div>

              <div className="desc-box">{achievements.description}</div>

              <div className="meta-strip">
                {achievements.meta.map((m) => (
                  <div key={m.label}>
                    <div className="meta-strip-label">{m.label}</div>
                    <div className="meta-strip-val">{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Direct Live Demo Launch Links (3 Clean Portals) */}
              <div className="live-links-block">
                <div className="live-links-label">LIVE PORTALS</div>
                <div className="live-links-grid live-links-3col">
                  <a
                    href={achievements.portals[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-link-chip"
                  >
                    <Smartphone size={14} />
                    <span>CamHealth App</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={achievements.portals[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-link-chip"
                  >
                    <Building2 size={14} />
                    <span>MoH Portal</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={achievements.portals[2].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-link-chip"
                  >
                    <HeartPulse size={14} />
                    <span>Hospital Portal</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              <div className="tag-row" style={{ marginBottom: 22 }}>
                {achievements.tags.map((t) => (
                  <span className="hud-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="achievement-actions">
                <button
                  type="button"
                  className="chamfer-btn chamfer-btn-primary"
                  onClick={() => setCamHealthOpen(true)}
                >
                  VIEW MORE <ArrowUpRight size={15} />
                </button>
                <a
                  href={achievements.portals[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chamfer-btn chamfer-btn-outline"
                >
                  LAUNCH APP <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: SINGAPORE SHORT EXCHANGE (3-Photo Chamfered Strip)
         ================================================================ */}
      <section id="exchange" className="section-light band" style={{ paddingTop: 28 }}>
        <div className="container">
          <motion.div
            className="section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <h2 className="display-heading">SINGAPORE EXCHANGE</h2>
            <div className="head-eyebrow">
              <div className="head-eyebrow-top">{exchange.kicker}</div>
              <div className="head-eyebrow-sub">{exchange.kickerRight}</div>
            </div>
          </motion.div>

          <motion.div
            className="hud-box exchange-header-box"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <div className="feature-eyebrow">{exchange.badge}</div>
            <h3 className="feature-title" style={{ marginBottom: 16 }}>
              {exchange.program} —{" "}
              <span style={{ color: "var(--blue-primary)" }}>{exchange.institution}</span>
            </h3>
            <div className="tag-row">
              {exchange.tags.map((t) => (
                <span className="hud-tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="exchange-strip">
            {exchange.photos.map((photo, idx) => (
              <motion.div
                key={photo.src}
                className="hud-box poster-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
                variants={reveal}
              >
                <div
                  className={`chamfer-photo-stage ${
                    idx === 1 ? "poster-stage-landscape" : "poster-stage"
                  }`}
                  onClick={() => openLightboxBySrc(photo.src)}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    style={{ objectPosition: idx === 0 ? "center 35%" : "center center" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: SKILLS (2x2 Tech & AI Pads + Bottom Business Pad)
         ================================================================ */}
      <SkillsSection skills={skills} />

      {/* ================================================================
          SECTION 7: PROJECTS & RESEARCH
         ================================================================ */}
      <section id="projects" className="section-light band" style={{ paddingTop: 28 }}>
        <div className="container">
          <motion.div
            className="section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <h2 className="display-heading">PROJECTS &amp; RESEARCH</h2>
            <div className="head-eyebrow">
              <div className="head-eyebrow-top">{projectsResearch.kicker}</div>
              <div className="head-eyebrow-sub">{projectsResearch.kickerRight}</div>
            </div>
          </motion.div>

          <div className="projects-2col">
            {projectsResearch.items.map((proj, idx) => (
              <motion.article
                key={proj.title}
                className={`hud-box project-card accent-top-${proj.accent}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, delay: idx * 0.07 },
                  },
                }}
              >
                {proj.image && (
                  <div
                    className={`chamfer-photo-stage project-preview-stage ${
                      proj.imageFit === "contain" ? "project-preview-contain" : ""
                    }`}
                    onClick={() => openLightboxBySrc(proj.image)}
                  >
                    <img src={proj.image} alt={proj.imageTitle || proj.title} />
                  </div>
                )}

                <div className="project-card-top">
                  <span className="project-num">{proj.num} // {proj.category}</span>
                  <span className="project-status">{proj.status}</span>
                </div>

                <h3 className="project-title">{proj.title}</h3>
                <div className="project-sub">{proj.subtitle}</div>
                <p className="project-desc">{proj.description}</p>

                <div
                  className="tag-row"
                  style={{
                    marginTop: "auto",
                    marginBottom: proj.liveUrl || proj.githubUrl || proj.openCamHealthModal ? 16 : 0,
                  }}
                >
                  {proj.tags.map((t) => (
                    <span className="hud-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                {(proj.openCamHealthModal || proj.liveUrl || proj.githubUrl) && (
                  <div className="project-links-row">
                    {proj.openCamHealthModal && (
                      <button
                        type="button"
                        className="project-action-link"
                        onClick={() => setCamHealthOpen(true)}
                      >
                        DETAILS <ArrowUpRight size={14} />
                      </button>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link project-action-primary"
                      >
                        LIVE SITE <ArrowUpRight size={14} />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-link"
                      >
                        GITHUB <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: BUSINESS & VENTURES
         ================================================================ */}
      <section id="business" className="section-light band" style={{ paddingTop: 28 }}>
        <div className="container">
          <motion.div
            className="section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <h2 className="display-heading">BUSINESS</h2>
            <div className="head-eyebrow">
              <div className="head-eyebrow-top">{business.kicker}</div>
              <div className="head-eyebrow-sub">{business.kickerRight}</div>
            </div>
          </motion.div>

          <div className="business-2col">
            {business.items.map((biz, idx) => (
              <motion.article
                key={biz.title}
                className="hud-box business-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08 }}
                variants={{
                  hidden: { opacity: 0, y: 22 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, delay: idx * 0.08 },
                  },
                }}
              >
                <div className="business-meta">
                  <span className="business-code">{biz.code}</span>
                  <span className="business-type">{biz.type}</span>
                </div>
                <h3 className="business-title">{biz.title}</h3>
                <p className="business-desc">{biz.description}</p>
                <div className="tag-row" style={{ marginTop: "auto" }}>
                  {biz.tags.map((t) => (
                    <span className="hud-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: CONTACT & FOOTER (Dark Midnight Navy Bookend)
         ================================================================ */}
      <section id="contact" className="section-dark band" style={{ paddingBottom: 0 }}>
        <div className="container">
          <motion.div
            className="contact-grid"
            style={{ paddingBottom: 80 }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={reveal}
          >
            <div>
              <h2 className="contact-display" style={{ marginBottom: contact.subtitle ? 20 : 0 }}>
                {contact.headlineTop}
                <span>{contact.headlineBottom}</span>
              </h2>
              {contact.subtitle && <p className="contact-sub">{contact.subtitle}</p>}
            </div>

            <div className="contact-stack">
              {contact.links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="hud-box-dark contact-row"
                >
                  <div>
                    <div className="contact-row-label">{item.label}</div>
                    <div className="contact-row-value">{item.value}</div>
                  </div>
                  <span className="contact-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          <footer className="site-footer">
            <span>{personal.fullName}</span>
            <span>BUILT WITH REACT IN PHNOM PENH</span>
          </footer>
        </div>
      </section>

      <CamHealthModal
        isOpen={camHealthOpen}
        onClose={() => setCamHealthOpen(false)}
        data={achievements}
        onOpenLightbox={(src) => {
          setCamHealthOpen(false);
          openLightboxBySrc(src);
        }}
      />

      <Lightbox
        photos={allPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </>
  );
}

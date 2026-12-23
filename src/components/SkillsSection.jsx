import { motion, useReducedMotion } from "framer-motion";
import { Bot, Briefcase, Calculator, LineChart, Scale, Sparkles, TrendingUp, Workflow } from "lucide-react";

function SkillIcon({ id }) {
  switch (id) {
    case "spring":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
            fill="#6DB33F"
            fillOpacity="0.16"
            stroke="#6DB33F"
            strokeWidth="1.8"
          />
          <path d="M12 7.2V12.5" stroke="#6DB33F" strokeWidth="2.1" strokeLinecap="round" />
          <path
            d="M8.6 9.4A4.6 4.6 0 1 0 15.4 9.4"
            stroke="#6DB33F"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "python":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5V6.6H12.1V7.3H7.2C7.2 7.3 5 7 5 10.4C5 13.8 6.9 13.7 6.9 13.7H8.1V11.8C8.1 11.8 8 9.9 10 9.9H13.3C13.3 9.9 15.1 9.9 15.1 8.1V4.9C15.1 4.9 15.4 3 11.9 3Z"
            fill="#3776AB"
          />
          <circle cx="10.2" cy="5.1" r="0.8" fill="#FFFFFF" />
          <path
            d="M12.1 21C15.5 21 15.2 19.5 15.2 19.5V17.4H11.9V16.7H16.8C16.8 16.7 19 17 19 13.6C19 10.2 17.1 10.3 17.1 10.3H15.9V12.2C15.9 12.2 16 14.1 14 14.1H10.7C10.7 14.1 8.9 14.1 8.9 15.9V19.1C8.9 19.1 8.6 21 12.1 21Z"
            fill="#FFD43B"
          />
          <circle cx="13.8" cy="18.9" r="0.8" fill="#FFFFFF" />
        </svg>
      );
    case "react":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.8"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.8"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "react-native":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#2563EB" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.8" stroke="#2563EB" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.8"
            stroke="#06B6D4"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.8"
            stroke="#2563EB"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "postgresql":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M17.5 6.2C16.2 4.6 14 4 12 4C8.4 4 6 6.4 6 9.8C6 12.2 7.2 14 9 14.8V18.5C9 19.6 9.9 20.5 11 20.5C12.1 20.5 13 19.6 13 18.5V15.4C13.7 15.5 14.6 15.4 15.5 15C17.8 14 19 11.4 18.6 8.8C18.4 7.8 18.1 6.9 17.5 6.2Z"
            fill="#336791"
            fillOpacity="0.18"
            stroke="#336791"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="9.2" r="1" fill="#336791" />
          <circle cx="14.2" cy="9.2" r="1" fill="#336791" />
          <path d="M12.2 11.5V17.8" stroke="#336791" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "sql":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.7" fill="#0284C7" fillOpacity="0.2" stroke="#0284C7" strokeWidth="1.7" />
          <path d="M5 6.2V17.8C5 19.3 8.1 20.5 12 20.5C15.9 20.5 19 19.3 19 17.8V6.2" stroke="#0284C7" strokeWidth="1.7" />
          <path d="M5 12C5 13.5 8.1 14.7 12 14.7C15.9 14.7 19 13.5 19 12" stroke="#0284C7" strokeWidth="1.6" />
        </svg>
      );
    case "swift":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#F05138" />
          <path
            d="M17.4 15.2C18.3 13.4 18 10.6 15.7 8.4C14.8 7.5 13.8 6.9 12.8 6.5C14.3 8.4 14.7 10.8 13.7 12.4C12.3 11.4 10.4 9.7 8.9 7.8C9.8 9.9 11.1 11.8 12.4 13C10.4 12.4 8.3 10.9 6.8 9.2C7.8 11.7 9.9 13.8 12.3 14.7C10.5 15.5 8.2 15.3 6.3 14.1C8.3 16.9 12.2 18.1 15.3 16.8C16.2 16.4 17 16.5 17.8 17.2C17.8 16.5 17.7 15.8 17.4 15.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "ai-agent":
      return <Bot size={16} color="#0284C7" strokeWidth={2.1} />;
    case "ai-workflow":
      return <Workflow size={16} color="#0284C7" strokeWidth={2.1} />;
    case "ai-spark":
      return <Sparkles size={16} color="#2563EB" strokeWidth={2.1} />;
    case "economics":
      return <TrendingUp size={16} color="#D97706" strokeWidth={2.1} />;
    case "micro":
      return <Scale size={16} color="#D97706" strokeWidth={2.1} />;
    case "macro":
      return <LineChart size={16} color="#D97706" strokeWidth={2.1} />;
    case "management":
      return <Briefcase size={16} color="#D97706" strokeWidth={2.1} />;
    case "accounting":
      return <Calculator size={16} color="#D97706" strokeWidth={2.1} />;
    default:
      return null;
  }
}

function SkillPad({ pad, index, fullWidth = false, reduced }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      className={`skill-pad accent-${pad.accent} ${fullWidth ? "skill-pad-full" : ""}`}
      onMouseMove={handleMouseMove}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* 4 Open Corner Brackets */}
      <span className="corner corner-tl" aria-hidden="true" />
      <span className="corner corner-tr" aria-hidden="true" />
      <span className="corner corner-bl" aria-hidden="true" />
      <span className="corner corner-br" aria-hidden="true" />

      {/* Cursor-following radial spotlight */}
      <span className="pad-spotlight" aria-hidden="true" />

      <div className={fullWidth ? "skill-pad-full-inner" : ""}>
        <div className="skill-pad-head">
          <div className="skill-pad-kicker">
            <span>{pad.num}</span>
            <span className="skill-pad-sep">//</span>
            <span>{pad.code}</span>
          </div>
          <h3 className="skill-pad-title">{pad.title}</h3>
          <p className="skill-pad-sub">{pad.subtitle}</p>
        </div>

        <div className="skill-icon-pills">
          {pad.items.map((item, i) => (
            <motion.div
              key={item.name}
              className="icon-skill-pill"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, delay: index * 0.06 + i * 0.04 }}
            >
              <span className="icon-skill-mark">
                <SkillIcon id={item.icon} />
              </span>
              <span className="icon-skill-label">{item.name}</span>
              <span className="icon-skill-underline" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsSection({ skills }) {
  const reduced = useReducedMotion();

  return (
    <section id="skills" className="section-light band" style={{ paddingTop: 28 }}>
      <div className="container">
        <motion.div
          className="section-head"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="display-heading">SKILLS</h2>
          <div className="head-eyebrow">
            <div className="head-eyebrow-top">{skills.kicker}</div>
            <div className="head-eyebrow-sub">{skills.kickerRight}</div>
          </div>
        </motion.div>

        {/* Top Grid: 2x2 Balanced Tech & AI Pads */}
        <div className="skills-pads-2col">
          {skills.techPads.map((pad, idx) => (
            <SkillPad key={pad.code} pad={pad} index={idx} reduced={reduced} />
          ))}
        </div>

        {/* Bottom Pad: Full-Width Business & Economics Pad */}
        <div className="skills-bottom-wrap">
          <SkillPad pad={skills.businessPad} index={4} fullWidth reduced={reduced} />
        </div>
      </div>
    </section>
  );
}

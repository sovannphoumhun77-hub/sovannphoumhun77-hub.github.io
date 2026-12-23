import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Building2,
  Cpu,
  ExternalLink,
  HeartPulse,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trophy,
  Users,
  X,
} from "lucide-react";

const TABS = [
  { id: "overview", label: "Overview & Impact" },
  { id: "features", label: "6 Core Features" },
  { id: "architecture", label: "System Architecture" },
  { id: "gallery", label: "Photos & Team" },
];

export default function CamHealthModal({ isOpen, onClose, data, onOpenLightbox }) {
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const portalIcons = [Smartphone, Building2, HeartPulse];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="case-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="case-modal"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Project CamHealth Details"
          >
            {/* Sticky Dark-Blue Modal Header */}
            <div className="case-header">
              <div>
                <div className="case-badges">
                  <span className="case-gold-pill">
                    <Trophy size={13} /> {data.badge} · {data.prize}
                  </span>
                  <span className="case-blue-pill">{data.event}</span>
                  <span className="case-blue-pill">{data.group}</span>
                </div>
                <h2 className="case-title">{data.projectName}</h2>
                <p className="case-subtitle">{data.topic}</p>
              </div>
              <button
                type="button"
                className="case-close-btn"
                onClick={onClose}
                aria-label="Close CamHealth details"
              >
                <X size={20} />
              </button>
            </div>

            {/* Live Interactive Demo Launchpad (Always Accessible at Top) */}
            <div className="case-launchpad">
              <div className="case-launchpad-label">
                <Sparkles size={13} /> LIVE DEPLOYED PROTOTYPES — CLICK TO LAUNCH
              </div>
              <div className="case-portal-grid">
                {data.portals.map((portal, idx) => {
                  const Icon = portalIcons[idx] || ExternalLink;
                  return (
                    <div className="case-portal-card" key={portal.name}>
                      <a
                        href={portal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-portal-main"
                      >
                        <div className="case-portal-top">
                          <span className="case-portal-icon">
                            <Icon size={17} />
                          </span>
                          <span className="case-portal-stack">{portal.stack}</span>
                          <ArrowUpRight size={16} className="case-portal-arrow" />
                        </div>
                        <div className="case-portal-name">{portal.name}</div>
                        <div className="case-portal-desc">{portal.description}</div>
                      </a>
                      {portal.quickDemo && (
                        <a
                          href={portal.quickDemo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-quick-demo"
                        >
                          <span>⚡ {portal.quickDemo.label}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Tab Bar */}
            <div className="case-tabs" role="tablist">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`case-tab ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Scrollable Body */}
            <div className="case-body">
              <AnimatePresence mode="wait">
                {activeTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="case-stat-banner">
                      <div>
                        <div className="case-stat-num">~8 Million</div>
                        <div className="case-stat-lbl">Citizens Covered (NSSF & IDPoor)</div>
                      </div>
                      <div>
                        <div className="case-stat-num">1,500+</div>
                        <div className="case-stat-lbl">Public Hospitals & Health Centers</div>
                      </div>
                      <div>
                        <div className="case-stat-num">80%+</div>
                        <div className="case-stat-lbl">National Coverage Goal by 2035</div>
                      </div>
                      <div>
                        <div className="case-stat-num">48 Hours</div>
                        <div className="case-stat-lbl">3 Live Apps Built & Deployed</div>
                      </div>
                    </div>

                    <h3 className="case-sec-heading">
                      <Activity size={16} /> Why Cambodia Needs Smarter Healthcare
                    </h3>
                    <div className="case-2col">
                      {data.problems.map((p) => (
                        <div className="case-info-card" key={p.title}>
                          <div className="case-info-title">{p.title}</div>
                          <p className="case-info-text">{p.detail}</p>
                        </div>
                      ))}
                    </div>

                    <h3 className="case-sec-heading" style={{ marginTop: 26 }}>
                      <Users size={16} /> Impact Across Cambodian Society
                    </h3>
                    <div className="case-2col">
                      {data.impacts.map((imp) => (
                        <div className="case-info-card case-info-accent" key={imp.title}>
                          <div className="case-info-title">{imp.title}</div>
                          <p className="case-info-text">{imp.detail}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "features" && (
                  <motion.div
                    key="features"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="case-sec-heading">
                      <Layers size={16} /> Six Core Citizen & Family Features
                    </h3>
                    <div className="case-3col">
                      {data.features.map((f) => (
                        <div className="case-feature-card" key={f.num}>
                          <span className="case-feature-num">{f.num}</span>
                          <div className="case-info-title">{f.title}</div>
                          <p className="case-info-text">{f.detail}</p>
                        </div>
                      ))}
                    </div>

                    <h3 className="case-sec-heading" style={{ marginTop: 26 }}>
                      <ShieldCheck size={16} /> Built for Every Person in Cambodia&apos;s Care Journey
                    </h3>
                    <div className="case-2col">
                      {data.targetUsers.map((u) => (
                        <div className="case-info-card" key={u.group}>
                          <div className="case-info-title">{u.group}</div>
                          <p className="case-info-text">{u.detail}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "architecture" && (
                  <motion.div
                    key="architecture"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="case-sec-heading">
                      <Cpu size={16} /> 3-Tier System Architecture via CamDX
                    </h3>
                    <div className="case-arch-grid">
                      <div className="case-arch-col">
                        <div className="case-arch-step">1. WEB & MOBILE APPS</div>
                        {data.architecture.apps.map((app) => (
                          <div className="case-arch-node" key={app.name}>
                            <strong>{app.name}</strong>
                            <span>{app.tech}</span>
                          </div>
                        ))}
                      </div>

                      <div className="case-arch-col case-arch-mid">
                        <div className="case-arch-step">2. EXCHANGE BACKEND</div>
                        <div className="case-arch-core">
                          <strong>{data.architecture.backend.name}</strong>
                          <span>{data.architecture.backend.tech}</span>
                          <p>{data.architecture.backend.role}</p>
                        </div>
                      </div>

                      <div className="case-arch-col">
                        <div className="case-arch-step">3. GOVERNMENT APIS VIA CAMDX</div>
                        {data.architecture.govApis.map((api) => (
                          <div className="case-arch-node" key={api.agency}>
                            <strong>{api.agency}</strong>
                            <code>{api.endpoints}</code>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginTop: 22 }}>
                      <div className="case-arch-step" style={{ marginBottom: 10 }}>
                        TECHNOLOGY STACK
                      </div>
                      <div className="tag-row">
                        {data.techStack.map((tech) => (
                          <span className="hud-tag" key={tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "gallery" && (
                  <motion.div
                    key="gallery"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="case-team-bar">
                      <div>
                        <div className="case-arch-step">TEAM MEMBERS ({data.group})</div>
                        <div className="case-team-names">{data.teamMembers.join("  ·  ")}</div>
                      </div>
                      <div>
                        <div className="case-arch-step">RESULT</div>
                        <div className="case-team-names" style={{ color: "var(--blue-primary)" }}>
                          {data.badge} ({data.prize})
                        </div>
                      </div>
                    </div>

                    <div className="case-gallery-grid">
                      {data.photos.map((photo) => (
                        <div
                          className="case-gallery-card"
                          key={photo.src}
                          onClick={() => onOpenLightbox(photo.src)}
                        >
                          <img src={photo.src} alt={photo.title} />
                          <div className="case-gallery-cap">
                            <strong>{photo.title}</strong>
                            <span>{photo.caption}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

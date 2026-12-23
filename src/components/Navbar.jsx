import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "business", label: "Business" },
];

export default function Navbar({ fullName, activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="nav-wrapper">
        <div className={`nav-bar-inner ${scrolled ? "scrolled" : ""}`}>
          {!scrolled ? (
            <motion.div
              layout
              className="nav-unified"
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
              <a href="#hero" className="nav-brand-inline">
                <span className="brand-dot" />
                <span>{fullName}</span>
              </a>

              <nav className="nav-links-row" aria-label="Primary Navigation">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                  >
                    {activeSection === item.id && (
                      <motion.span layoutId="nav-active-bg" className="nav-active-bg" />
                    )}
                    {item.label}
                  </a>
                ))}
              </nav>

              <a href="#contact" className="nav-cta">
                Contact <ArrowUpRight size={14} />
              </a>
            </motion.div>
          ) : (
            <>
              <motion.a
                layout
                href="#hero"
                className="nav-brand-pill"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className="brand-dot" />
                <span>{fullName}</span>
              </motion.a>

              <motion.nav
                layout
                className="nav-pill-group"
                aria-label="Primary Navigation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                  >
                    {activeSection === item.id && (
                      <motion.span layoutId="nav-active-bg" className="nav-active-bg" />
                    )}
                    {item.label}
                  </a>
                ))}
              </motion.nav>

              <motion.a
                layout
                href="#contact"
                className="nav-cta"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                Contact <ArrowUpRight size={14} />
              </motion.a>
            </>
          )}

          {/* Mobile Floating Header */}
          <div className="mobile-nav-bar">
            <a href="#hero" className="nav-brand-pill">
              <span className="brand-dot" />
              <span>{fullName}</span>
            </a>
            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    fontSize: "0.95rem",
                  }}
                >
                  {fullName}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "999px",
                    border: "1px solid rgba(56,189,248,0.3)",
                    color: "#ffffff",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mobile-overlay-links">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="mobile-overlay-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="chamfer-btn chamfer-btn-primary"
              style={{ justifyContent: "center", width: "100%", padding: "16px" }}
              onClick={() => setMobileOpen(false)}
            >
              Contact Me <ArrowUpRight size={18} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

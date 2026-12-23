import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Lightbox({ photos, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && photos[activeIndex];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % photos.length);
      if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-btn lightbox-close"
              onClick={onClose}
              aria-label="Close photo viewer"
            >
              <X size={20} />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-btn lightbox-prev"
                  onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  className="lightbox-btn lightbox-next"
                  onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                  aria-label="Next photo"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <div className="lightbox-stage">
              <img src={photos[activeIndex].src} alt={photos[activeIndex].title} />
            </div>

            <div className="lightbox-meta">
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.02rem" }}>
                  {photos[activeIndex].title}
                </div>
                <div style={{ fontSize: "0.86rem", color: "#9eb3d1", marginTop: 4 }}>
                  {photos[activeIndex].caption}
                </div>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  color: "#38bdf8",
                  flexShrink: 0,
                }}
              >
                {activeIndex + 1} / {photos.length}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

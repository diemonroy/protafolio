import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Target, User, Sparkles } from "lucide-react";
import { ProjectItem, ProjectOverlayLabels } from "@/types/project";
import { useModalFocusTrap } from "@/hooks/useModalFocusTrap";

interface ProjectModalProps {
  project: ProjectItem | null;
  coverUrl?: string;
  labels: ProjectOverlayLabels;
  onClose: () => void;
}

export function ProjectModal({
  project,
  coverUrl,
  labels,
  onClose,
}: ProjectModalProps) {
  const asideRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useModalFocusTrap({
    isOpen: project !== null,
    onClose,
    containerRef: asideRef,
    initialFocusRef: closeBtnRef,
  });

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          {/* Drawer container */}
          <motion.aside
            ref={asideRef}
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 24, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full md:max-w-[860px] overflow-y-auto"
            style={{ background: "#F7F7FD", color: "var(--text-on-light)" }}
          >
            <div className="p-8 md:p-12">
              <div className="flex justify-end mb-4">
                <button
                  ref={closeBtnRef}
                  onClick={onClose}
                  aria-label={labels.close}
                  className="rounded-full p-2 hover:bg-black/5 transition cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Banner visual */}
              {coverUrl && (
                <div
                  className="overlay-banner mb-8 overflow-hidden"
                  style={{
                    width: "100%",
                    height: 320,
                    borderRadius: 24,
                    border: "1px solid #E2E2E2",
                  }}
                >
                  <img
                    src={coverUrl}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p
                className="text-xs uppercase tracking-[0.2em] text-soft-light mb-3"
                style={{ letterSpacing: "0.2em", fontSize: 12 }}
              >
                {project.cat}
              </p>
              <h3 className="font-serif text-4xl md:text-5xl mb-5 leading-tight">
                {project.title}
              </h3>
              <p
                className="text-base md:text-[17px] leading-relaxed mb-8 text-soft-light"
                style={{ maxWidth: "62ch" }}
              >
                {project.desc}
              </p>

              {/* Grid: Challenge · My role */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
                initial="hidden"
                animate="show"
                variants={{
                  show: {
                    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
                  },
                }}
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.35 }}
                  className="overlay-card"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Target
                      size={16}
                      strokeWidth={1.5}
                      style={{ color: "#4B4CB8" }}
                    />
                    <p
                      className="font-semibold"
                      style={{
                        fontSize: 12,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(0,0,0,0.7)",
                      }}
                    >
                      {labels.challenge}
                    </p>
                  </div>
                  <p className="text-[15px] md:text-base leading-relaxed text-soft-light">
                    {project.challenge}
                  </p>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.35 }}
                  className="overlay-card"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <User
                      size={16}
                      strokeWidth={1.5}
                      style={{ color: "#4B4CB8" }}
                    />
                    <p
                      className="font-semibold"
                      style={{
                        fontSize: 12,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "rgba(0,0,0,0.7)",
                      }}
                    >
                      {labels.role}
                    </p>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-[15px] leading-relaxed text-soft-light">
                    {project.role.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>

              {/* Outcome highlight */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="overlay-outcome"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles
                    size={16}
                    strokeWidth={1.5}
                    style={{ color: "#4B4CB8" }}
                  />
                  <p
                    className="font-semibold"
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(0,0,0,0.7)",
                    }}
                  >
                    {labels.outcome}
                  </p>
                </div>
                <p className="text-[15px] md:text-[17px] leading-relaxed">
                  {project.outcome}
                </p>
              </motion.div>

              {/* Confidentiality note */}
              <div className="mt-10 pt-6 border-t border-black/10">
                <p className="text-[11px] uppercase tracking-[0.18em] text-soft-light mb-2">
                  {labels.confidentialityLabel}
                </p>
                <p className="text-xs md:text-sm leading-relaxed text-soft-light">
                  {labels.confidentiality}
                </p>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

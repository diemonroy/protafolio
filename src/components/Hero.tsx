import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import hero from "@/assets/hero-graphic.png";
import { ArrowRight, Download, ChevronDown } from "lucide-react";

export function Hero() {
  const { t } = useI18n();
  const words: string[] = t.hero.taglineWords;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % words.length), 2700);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <section id="home" className="section-dark section-pad relative pt-36 md:pt-44 overflow-hidden">
      {/* Focal light — Hero only */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 25% 40%, rgba(118,121,238,0.18), transparent 60%)" }}
        aria-hidden
      />
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-soft-dark uppercase tracking-[0.2em] mb-6"
            style={{ fontSize: "clamp(16px, 1.6vw, 26px)", fontWeight: 400 }}
          >
            {t.hero.role}
          </p>
          <h1 className="mb-8" style={{ fontSize: "clamp(64px, 10vw, 140px)", lineHeight: 1.05 }}>
            <span className="font-serif block">{t.hero.name}</span>
          </h1>

          {/* Animated tagline — only the last word changes */}
          <p
            className="text-soft-dark max-w-xl mb-4"
            style={{ fontSize: "clamp(20px, 2.4vw, 33px)", lineHeight: 1.4, fontWeight: 400 }}
          >
            {t.hero.taglinePrefix}{" "}
            <span className="relative inline-block align-baseline min-w-[8ch]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.35 }}
                  className="text-white font-medium"
                >
                  {words[idx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </p>

          {/* Dot indicator */}
          <div className="flex gap-1.5 mb-10" aria-hidden>
            {words.map((_, i) => (
              <span
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-white transition-opacity duration-300"
                style={{ opacity: i === idx ? 1 : 0.3 }}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 font-medium px-6 py-3 rounded-full"
            >
              {t.hero.primary} <ArrowRight size={18} />
            </a>
            <a
              href="/CV_2026.pdf"
              download="CV_2026.pdf"
              className="btn-secondary-dark inline-flex items-center gap-2 font-medium px-6 py-3 rounded-full"
            >
              <Download size={18} /> {t.hero.secondary}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center"
        >
          <img
            src={hero}
            alt=""
            className="animate-float select-none w-full"
            style={{ maxWidth: "608.57px" }}
            aria-hidden
          />
        </motion.div>
      </div>

      {/* Scroll indicator — moved up ~40px, text + arrow, subtle float */}
      <div
        className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-sm text-white/60 pointer-events-none select-none animate-scroll-float"
        style={{ bottom: "48px" }}
      >
        <span>{t.hero.scroll}</span>
        <ChevronDown size={18} strokeWidth={1.5} />
      </div>
    </section>
  );
}

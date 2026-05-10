import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import hero from "@/assets/hero-graphic.png";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="home" className="relative pt-36 md:pt-44 pb-20 md:pb-32 overflow-hidden">
      <div
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #7679EE 0%, transparent 70%)" }}
        aria-hidden
      />
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-secondary-dark text-body-sm uppercase tracking-[0.2em] mb-6">
            {t.hero.role}
          </p>
          <h1 className="text-h1 mb-6">
            <span className="block">{t.hero.name}</span>
          </h1>
          <p className="text-body-lg text-secondary-dark max-w-xl mb-10">
            {t.hero.tagline}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-gradient-brand text-white font-medium px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              {t.hero.primary} <ArrowRight size={18} />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 glass text-white font-medium px-6 py-3 rounded-full hover:bg-white/10 transition"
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
            className="w-[min(520px,100%)] animate-float select-none"
            aria-hidden
          />
        </motion.div>
      </div>
    </section>
  );
}

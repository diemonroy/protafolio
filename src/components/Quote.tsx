import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export function Quote() {
  const { t } = useI18n();
  return (
    <section id="quote" className="section-dark relative overflow-hidden">
      <div className="quote-band">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at 50% 50%, rgba(118,121,238,0.10), transparent 60%)" }}
          aria-hidden
        />
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="font-serif text-center px-6 mx-auto max-w-4xl relative"
          style={{ fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.1 }}
        >
          {t.quote.text}
        </motion.h2>
      </div>
    </section>
  );
}

import { useI18n } from "@/lib/i18n";
import { Mail, Linkedin, Phone } from "lucide-react";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer id="contact" className="section-dark relative pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-6">
        <div
          className="rounded-[2rem] p-10 md:p-16 text-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
          }}
        >
          <h2 className="text-h2 mb-3">
            <span className="font-serif">{t.footer.title}</span>{" "}
            <span className="font-serif text-gradient-brand">{t.footer.titleAccent}</span>
          </h2>
          <p className="text-soft-dark text-body-lg max-w-xl mx-auto mb-10">{t.footer.sub}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="mailto:hola@valentinahernandez.com" className="btn-primary inline-flex items-center gap-2 font-medium px-5 py-3 rounded-full">
              <Mail size={18} /> {t.footer.email}
            </a>
            <a href="#" className="btn-secondary-dark inline-flex items-center gap-2 px-5 py-3 rounded-full">
              <Linkedin size={18} /> {t.footer.linkedin}
            </a>
            <a href="tel:+0000000000" className="btn-secondary-dark inline-flex items-center gap-2 px-5 py-3 rounded-full">
              <Phone size={18} /> {t.footer.phone}
            </a>
          </div>
        </div>
        <p className="text-soft-dark text-body-sm text-center mt-10">
          © {new Date().getFullYear()} Valentina Hernández. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

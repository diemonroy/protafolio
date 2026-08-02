import { useI18n } from "@/lib/i18n";
import { PortfolioService } from "@/services/portfolioService";
import { Mail, Linkedin, Phone } from "lucide-react";

export function Footer() {
  const { lang } = useI18n();
  const footerData = PortfolioService.getFooter(lang);

  return (
    <footer id="contact" className="section-dark section-pad relative overflow-hidden">
      <div className="container mx-auto">
        <div
          className="rounded-[2rem] p-10 md:p-16 text-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
          }}
        >
          <h2 className="text-h2 mb-3">
            <span className="font-serif">{footerData.title}</span>{" "}
            <span className="font-serif text-gradient-brand">
              {footerData.titleAccent}
            </span>
          </h2>
          <p className="text-soft-dark text-body-lg max-w-xl mx-auto mb-10">
            {footerData.sub}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${footerData.email}`}
              className="btn-primary inline-flex items-center gap-2 font-medium px-5 py-3 rounded-full"
            >
              <Mail size={18} /> {footerData.email}
            </a>
            <a
              href="https://www.linkedin.com/in/valentina-hernandez-b/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark inline-flex items-center gap-2 px-5 py-3 rounded-full"
            >
              <Linkedin size={18} /> {footerData.linkedin}
            </a>
            <a
              href={`tel:${footerData.phone.replace(/\s+/g, "")}`}
              className="btn-secondary-dark inline-flex items-center gap-2 px-5 py-3 rounded-full"
            >
              <Phone size={18} /> {footerData.phone}
            </a>
          </div>
        </div>
        <p className="text-soft-dark text-body-sm text-center mt-10">
          © {new Date().getFullYear()} Valentina Hernández. {footerData.rights}
        </p>
      </div>
    </footer>
  );
}

import { Lang } from "@/lib/i18n";
import { dictionary } from "@/content";
import { ProjectsSectionData } from "@/types/project";
import { AboutSectionData, HowSectionData, FooterData } from "@/types/profile";

export class PortfolioService {
  static getProjects(lang: Lang): ProjectsSectionData {
    return dictionary[lang].projects;
  }

  static getAbout(lang: Lang): AboutSectionData {
    return dictionary[lang].about;
  }

  static getHow(lang: Lang): HowSectionData {
    return dictionary[lang].how;
  }

  static getFooter(lang: Lang): FooterData {
    return dictionary[lang].footer;
  }
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  role: string;
  company: string;
  period: string;
  desc?: string;
}

export interface AboutTabsData {
  exp: string;
  edu: string;
  skills: string;
  tools: string;
  labels: {
    responsibilities: string;
    achievements: string;
    tools: string;
    extra: string;
  };
  expItems: ExperienceItem[];
  eduItems: EducationItem[];
  skillItems: string[];
  toolItems: string[];
}

export interface AboutSectionData {
  eyebrow: string;
  title: string;
  p1: string;
  p2: string;
  p3: string;
  tabs: AboutTabsData;
}

export interface HowItem {
  title: string;
  desc: string;
}

export interface HowSectionData {
  eyebrow: string;
  title: string;
  items: HowItem[];
}

export interface FooterData {
  title: string;
  titleAccent: string;
  sub: string;
  email: string;
  linkedin: string;
  phone: string;
  rights: string;
}

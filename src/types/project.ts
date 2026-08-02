export type ProjectSize = "large" | "medium";

export interface ProjectOverlayLabels {
  close: string;
  challenge: string;
  role: string;
  outcome: string;
  confidentialityLabel: string;
  confidentiality: string;
}

export interface ProjectItem {
  key: string;
  size: ProjectSize;
  cat: string;
  title: string;
  desc: string;
  challenge: string;
  role: string[];
  outcome: string;
}

export interface ProjectsSectionData {
  eyebrow: string;
  title: string;
  desc: string;
  more: string;
  items: ProjectItem[];
  overlay: ProjectOverlayLabels;
}

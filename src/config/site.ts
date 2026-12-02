import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import type { ImpactStat, SocialLink } from "@/types";

/**
 * Single source of truth for personal details. Update this file (and the
 * files in src/data) to change what the site shows — no component changes needed.
 */
export const site = {
  name: "Krishnendu Patra",
  shortName: "Krishnendu",
  role: "Software Engineer II",
  company: "American Express",
  headline: "Backend & AI Engineer",
  pitch:
    "I build distributed systems that move hundreds of millions of records behind real-time payments — and LLM-powered tools, built on RAG pipelines, that make engineering teams faster.",
  /** First day as a professional engineer; drives the "years of experience" figure. */
  careerStart: "2021-04",
  email: "krishdu.p@gmail.com",
  /** Optional: a public link to your résumé (PDF). Shows a "Résumé" button when set. */
  resumeUrl: undefined as string | undefined,
  mediumHandle: "krishnendupatra",
  githubUser: "krishdu",
  socials: [
    { label: "GitHub", url: "https://github.com/krishdu", icon: FaGithub },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/krishnendu-patra/", icon: FaLinkedin },
    { label: "Medium", url: "https://medium.com/@krishnendupatra", icon: FaMedium },
    { label: "Email", url: "mailto:krishdu.p@gmail.com", icon: FiMail },
  ] satisfies SocialLink[],
} as const;

/** Headline numbers shown under the hero — the first thing a recruiter scans. */
export const impactStats: ImpactStat[] = [
  { value: "550M+", label: "records in distributed data pipelines" },
  { value: "50×", label: "throughput gain on bulk data operations" },
  { value: "~50%", label: "less manual code review with an LLM tool" },
];

/** Sections of the one-page home, in display order. */
export const sections = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

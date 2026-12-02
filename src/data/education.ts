import technoMain from "@/assets/images/logos/techno-main.webp";
import vidyasagar from "@/assets/images/logos/vidyasagar-vidyapith.webp";
import type { Achievement, Education } from "@/types";

export const education: Education[] = [
  {
    institute: "Techno Main Salt Lake",
    degree: "B.Tech, Information Technology",
    period: "2017 – 2021",
    location: "Kolkata, India",
    grade: "CGPA 8.64 / 10",
    logo: technoMain,
    focus: ["Data Structures & Algorithms", "Operating Systems", "Machine Learning", "Web Development"],
  },
  {
    institute: "Vidyasagar Vidyapith",
    degree: "Higher Secondary (10+2), Science",
    period: "2016 – 2017",
    logo: vidyasagar,
    focus: ["Mathematics", "Physics", "Chemistry"],
  },
];

/** Most relevant first. */
export const certifications: Achievement[] = [
  {
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    description: "Cloud concepts, Azure core services, security and governance.",
    meta: "Microsoft",
  },
  {
    title: "NAGP Member — Nagarro",
    description: "Selected for the Nagarro Accelerated Growth Program for high-performing engineers.",
    meta: "Nagarro",
  },
  {
    title: "Machine Learning Internship — Ardent Computech",
    description: "Hands-on ML training; built a car-price prediction model as the capstone project.",
    meta: "2020",
  },
  {
    title: "NPTEL — Introduction to Programming in C",
    description: "Qualified with the Elite certificate.",
    meta: "2018",
  },
];

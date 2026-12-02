import type { Project } from "@/types";

import writeopiaLogo from "@/assets/images/projects/writeopia/writeopia-logo.webp";
import writeopiaDemo from "@/assets/images/projects/writeopia/writeopia-gif-v1.webp";
import examrigLogo from "@/assets/images/projects/examrig/erLogo.webp";
import examrigDemo from "@/assets/images/projects/examrig/examRig1.webp";
import blinkLogo from "@/assets/images/projects/0-bb/bb-logo.webp";
import blinkDemo from "@/assets/images/projects/0-bb/bb-1.webp";
import happyTummyLogo from "@/assets/images/projects/ht/htLogo.webp";
import happyTummyDemo from "@/assets/images/projects/ht/ht-1.gif";
import candyLogo from "@/assets/images/projects/cg/cgLogo.webp";
import candyDemo from "@/assets/images/projects/cg/cg1.webp";
import yourPenLogo from "@/assets/images/projects/1-yp/your-pen-logo.webp";
import yourPenDemo from "@/assets/images/projects/1-yp/your-pen-4.gif";
import measureMeLogo from "@/assets/images/projects/mm/mmLogo.webp";
import measureMeDemo from "@/assets/images/projects/mm/mm-1.webp";
import passwordLogo from "@/assets/images/projects/pg/pgLogo.webp";
import passwordDemo from "@/assets/images/projects/pg/pg1.webp";
import numberGameLogo from "@/assets/images/projects/ngg/nggLogo.webp";
import numberGameDemo from "@/assets/images/projects/ngg/ngg1.webp";
import todolyLogo from "@/assets/images/projects/todoly/todolyLogo.webp";
import todolyDemo from "@/assets/images/projects/todoly/todoly1.webp";

/** Newest / most relevant first. `featured` projects appear on the home page. */
export const projects: Project[] = [
  {
    slug: "writeopia",
    title: "Writeopia",
    year: "2023",
    tagline: "A social blogging platform — write, follow your favourite writers and connect.",
    description:
      "Writeopia is a full-stack blogging and social-writing platform. Readers can follow writers, connect with other users and publish their own posts, backed by a relational data model in MySQL.",
    highlights: [
      "Spring Boot REST API with Spring Data JPA and MySQL",
      "Social graph: follow writers and connect with other users",
      "React single-page front-end",
    ],
    stack: ["Spring Boot", "Spring Data JPA", "React", "MySQL"],
    logo: writeopiaLogo,
    demo: writeopiaDemo,
    githubUrl: "https://github.com/krishdu/Writeopia",
    featured: true,
  },
  {
    slug: "examrig",
    title: "ExamRig",
    year: "2022",
    tagline: "Online exam portal — admins publish MCQ papers, students take tests and get instant results.",
    description:
      "ExamRig is a full-stack online examination platform. Administrators create and manage multiple-choice question papers; students sign in, attempt tests and get their results immediately.",
    highlights: [
      "Layered Spring Boot service using dependency injection and JPA entity-relationship mapping",
      "Role-based flows for admins and students",
      "Dockerised backend for reproducible deployments",
    ],
    stack: ["Spring Boot", "Spring Data JPA", "React", "MySQL", "Docker"],
    logo: examrigLogo,
    demo: examrigDemo,
    githubUrl: "https://github.com/krishdu/ExamRig-online-exam-portal-svc",
    liveUrl: "https://examrig-online-exam-portal.vercel.app/",
    featured: true,
  },
  {
    slug: "blink-and-buy",
    title: "Blink&Buy",
    year: "2022",
    tagline: "Full-stack MERN e-commerce application, deployed and live.",
    description:
      "Blink&Buy is an end-to-end e-commerce application on the MERN stack, built to master a complete JavaScript full-stack — from REST APIs in Express to state management with Redux.",
    highlights: [
      "Express + MongoDB REST API",
      "React front-end with Redux state management",
      "Deployed and live on Render",
    ],
    stack: ["Node.js", "Express", "React & Redux", "MongoDB"],
    logo: blinkLogo,
    demo: blinkDemo,
    githubUrl: "https://github.com/krishdu/Blink-and-Buy",
    liveUrl: "https://blink-and-buy.onrender.com/",
    featured: true,
  },
  {
    slug: "happy-tummy",
    title: "Happy Tummy",
    year: "2021",
    tagline: "Food-ordering web app built with React and Firebase.",
    description:
      "Happy Tummy is a food-ordering web application built with React and Firebase — my first end-to-end React project.",
    highlights: ["Component-driven React UI", "Firebase backend", "Deployed on Netlify"],
    stack: ["React", "Firebase"],
    logo: happyTummyLogo,
    demo: happyTummyDemo,
    githubUrl: "https://github.com/krishdu/Happy-Tummy",
    liveUrl: "https://krish-happy-tummy-1e3785.netlify.app",
    featured: true,
  },
  {
    slug: "candy-game",
    title: "Candy Game",
    year: "2021",
    tagline: "A fast-paced in-browser maths game built with React.",
    description:
      "Pick candies whose numbers — alone or as a sum of two or three — match the target. Cover every number from 1 to 9 before the timer runs out to win.",
    highlights: ["Game-state logic and timers in React hooks", "Hosted on GitHub Pages"],
    stack: ["React"],
    logo: candyLogo,
    demo: candyDemo,
    githubUrl: "https://github.com/krishdu/candy-game",
    liveUrl: "https://krishdu.github.io/candy-game/",
    featured: true,
  },
  {
    slug: "your-pen",
    title: "Your-Pen",
    year: "2022",
    tagline: "A personal quotes & thoughts journal that lives in your browser.",
    description:
      "Your-Pen lets you capture quotes and thoughts and keeps them in the browser's local storage — no account or server required.",
    highlights: ["Offline-first persistence with localStorage", "Hosted on GitHub Pages"],
    stack: ["React"],
    logo: yourPenLogo,
    demo: yourPenDemo,
    githubUrl: "https://github.com/krishdu/Your-Pen",
    liveUrl: "https://krishdu.github.io/your-pen/",
    featured: true,
  },
  {
    slug: "measure-me",
    title: "MeasureMe",
    year: "2021",
    tagline: "Server-rendered Node.js app built with Express and EJS.",
    description: "MeasureMe is a server-rendered web application built while learning the Express.js ecosystem.",
    highlights: ["Express routing and EJS templating", "Deployed on Render"],
    stack: ["Node.js", "Express", "EJS"],
    logo: measureMeLogo,
    demo: measureMeDemo,
    githubUrl: "https://github.com/krishdu/MeasureMe",
    liveUrl: "https://measure-me.onrender.com/",
    featured: false,
  },
  {
    slug: "password-generator",
    title: "Password Generator",
    year: "2018",
    tagline: "Configurable strong-password generator in vanilla JavaScript.",
    description:
      "Generates passwords from the character sets you choose and copies them to the clipboard in one click.",
    highlights: ["Async Clipboard API", "Self-dismissing alerts with timers", "No framework — plain DOM APIs"],
    stack: ["HTML", "CSS", "JavaScript"],
    logo: passwordLogo,
    demo: passwordDemo,
    githubUrl: "https://github.com/krishdu/Password-Generator",
    liveUrl: "https://krishdu.github.io/Password-Generator/",
    featured: false,
  },
  {
    slug: "number-guessing-game",
    title: "Number Guessing Game",
    year: "2018",
    tagline: "A classic guess-the-number game in vanilla JavaScript.",
    description: "A small browser game built with plain HTML, CSS and JavaScript.",
    highlights: ["DOM events and game state without a framework"],
    stack: ["HTML", "CSS", "JavaScript"],
    logo: numberGameLogo,
    demo: numberGameDemo,
    githubUrl: "https://github.com/krishdu/Number-Guessing-Game",
    liveUrl: "https://krishdu.github.io/Number-Guessing-Game/",
    featured: false,
  },
  {
    slug: "todoly",
    title: "Todoly",
    year: "2018",
    tagline: "A lightweight to-do list built with vanilla JavaScript.",
    description: "Add, complete and remove tasks — an exercise in creating and removing DOM elements dynamically.",
    highlights: ["Dynamic DOM creation and removal", "Parent–child event handling"],
    stack: ["HTML", "CSS", "JavaScript"],
    logo: todolyLogo,
    demo: todolyDemo,
    githubUrl: "https://github.com/krishdu/Todoly",
    liveUrl: "https://krishdu.github.io/Todoly/",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/** Numeric ids used by the previous version of the site, kept so old shared links still resolve. */
const legacyIds: Record<string, string> = {
  "65": "writeopia",
  "70": "examrig",
  "101": "blink-and-buy",
  "201": "happy-tummy",
  "301": "candy-game",
  "401": "your-pen",
  "501": "measure-me",
  "601": "password-generator",
  "701": "number-guessing-game",
  "801": "todoly",
};

export const findProject = (slugOrId: string | undefined) => {
  if (!slugOrId) return undefined;
  const slug = legacyIds[slugOrId] ?? slugOrId;
  return projects.find((p) => p.slug === slug);
};

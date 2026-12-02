import type { SkillGroup } from "@/types";

/** Ordered for today's market: AI first, then the backend depth that makes it production-grade. */
export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Generative AI",
    caption: "Building LLM-powered tools that ship to real teams",
    skills: [
      "Large Language Models (LLMs)",
      "RAG Pipelines",
      "Vector Databases",
      "Transformers",
      "NLP",
      "Neural Networks",
      "Machine Learning",
      "AI-assisted Code Review",
    ],
    featured: true,
  },
  {
    title: "Backend & Distributed Systems",
    caption: "Production experience at payment-network scale",
    skills: ["Java", "Spring Boot", "Spring Data JPA", "Vert.x", "Microservices", "Event-driven Architecture", "REST APIs", "Node.js"],
  },
  {
    title: "Data & Streaming",
    caption: "Moving and processing hundreds of millions of records",
    skills: ["Kafka", "Apache Spark", "Couchbase", "Cassandra", "MySQL", "AWS SQS"],
  },
  {
    title: "Cloud & DevOps",
    caption: "From commit to production",
    skills: ["Kubernetes", "Docker", "AWS", "Azure", "Jenkins", "GitHub Actions", "CI/CD", "Git"],
  },
  {
    title: "Languages & Frontend",
    caption: "Full-stack when the product needs it",
    skills: ["Java", "Python", "JavaScript", "React"],
  },
];

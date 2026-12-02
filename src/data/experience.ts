import amex from "@/assets/images/logos/amex.webp";
import nykaa from "@/assets/images/logos/nykaa.webp";
import nagarro from "@/assets/images/logos/nagarro.webp";
import type { Experience } from "@/types";

/**
 * Most recent first. Lead each point with the result; put key numbers and tech in **bold**.
 * Public site: no internal project names, system names or confidential details.
 */
export const experience: Experience[] = [
  {
    company: "American Express",
    companyFull: "American Express",
    role: "Software Engineer II",
    location: "Bengaluru, India",
    start: "2024-09",
    logo: amex,
    highlights: [
      "Designed a distributed data-refresh architecture with **Kafka, Spark and Kubernetes** jobs that reprocesses **550M+ records**, keeping data consistent across the services behind real-time card transactions.",
      "Re-engineered bulk deletes on **90M+ Couchbase records** through query redesign and indexing — from 5 min per 100K to 1 min per 1M records, a **50× throughput gain**.",
      "Brought Spark card-processing time for 1M records down from 43 to 5 minutes (**88% faster**) using Cassandra batch writes.",
      "Created an **LLM-powered pull-request assistant** (hackathon project) that uses a **RAG pipeline** in GitHub Actions to detect and auto-fix style violations and failing tests — adopted by multiple teams, **cutting manual review effort by ~50%**.",
      "Delivered **12 B2B REST APIs** on Vert.x and Couchbase that let partner businesses raise and manage payment disputes, with region-specific infrastructure for **RBI compliance** and data localisation.",
    ],
    stack: ["Java", "Vert.x", "Kafka", "Spark", "Kubernetes", "LLMs", "RAG"],
  },
  {
    company: "Nykaa",
    companyFull: "Nykaa",
    role: "Software Engineer I",
    location: "Gurugram, India",
    start: "2023-08",
    end: "2024-09",
    logo: nykaa,
    highlights: [
      "Rebuilt the order-ingestion and payout-calculation service with Spring JPA batch processing and multi-threading — **25% faster end to end** and **35% less database ingestion** of order deltas.",
      "Set up **CI/CD with Jenkins** on GitHub with automated test-validation checks, and automated the payout workflow with a dedicated **Jenkins pipeline**.",
      "Offloaded time-consuming processes to **AWS SQS** for asynchronous handling, improving responsiveness for users.",
    ],
    stack: ["Spring Boot", "Spring Data JPA", "AWS SQS", "Jenkins"],
  },
  {
    company: "Nagarro",
    companyFull: "Nagarro",
    role: "Engineer",
    progression: ["Trainee", "Associate Engineer", "Engineer"],
    location: "Gurugram, India",
    start: "2021-04",
    end: "2023-08",
    logo: nagarro,
    highlights: [
      "Contributed to migrating a customer-data enrichment platform from a **monolith to event-driven microservices** on Spring Boot and Azure, automating multi-stage data verification with a **React dashboard** showing the status at each stage.",
      "Played a key role building a **conversational chatbot** with Node.js and React, working closely with cloud and DevOps teams and following **PWA** best practices.",
      "Applied **SOLID principles**, design patterns and clean-code practices, backed by unit and integration tests, and worked hands-on with Docker and Kubernetes.",
    ],
    stack: ["Spring Boot", "Azure", "Node.js", "React", "Docker"],
  },
];

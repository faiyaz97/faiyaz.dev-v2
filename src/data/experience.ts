import type { ExperienceItem } from "@/types/content";

export const experience: ExperienceItem[] = [
  {
    company: "ION Group",
    role: "Software Engineer",
    location: "Milan, Italy",
    dates: "Dec 2024 - Present",
    bullets: [
      "Contribute to a compliance and risk management product for regulatory, trading, transaction, and operational risk requirements.",
      "Modernised authentication by upgrading Apereo CAS from Java 8 to Java 21, adapting legacy SSO, OAuth, OIDC, MFA, and JWT flows.",
      "Refactor GUI-layer database calls into backend APIs, improving separation of concerns, maintainability, and scalability.",
      "Tune complex Oracle SQL queries and remediate third-party penetration testing findings across the product."
    ],
    stack: ["Java", "Spring Boot", "Java 21", "Oracle SQL", "ExtJS", "Apereo CAS"]
  },
  {
    company: "Goldsmiths, University of London",
    role: "BSc Computer Science, First Class Honours",
    location: "London, UK",
    dates: "First-Class Honours",
    bullets: [
      "Studied algorithms and data structures, web development, artificial intelligence, machine learning, databases, and problem solving for computer science."
    ],
    stack: ["Computer Science", "AI", "Machine Learning", "Databases"]
  }
];

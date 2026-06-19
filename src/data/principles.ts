import type { EngineeringPrinciple } from "@/types/content";

export const engineeringPrinciples: EngineeringPrinciple[] = [
  {
    title: "Clean Architecture",
    description: "Keep domain logic clear, testable, and separated from delivery details."
  },
  {
    title: "Maintainable Code",
    description:
      "Prefer simple interfaces, readable names, and changes future teams can trust."
  },
  {
    title: "Reliable Systems",
    description:
      "Design for predictable behaviour, controlled failure modes, and observability."
  },
  {
    title: "Automation-First Workflows",
    description:
      "Remove manual repetition through scripts, pipelines, and practical tooling."
  },
  {
    title: "Secure By Design",
    description:
      "Treat authentication, authorization, data flow, and dependencies as core design work."
  },
  {
    title: "Performance Awareness",
    description:
      "Measure bottlenecks, tune expensive paths, and avoid accidental complexity."
  },
  {
    title: "Clear Documentation",
    description: "Write context that shortens onboarding and makes trade-offs visible."
  }
];

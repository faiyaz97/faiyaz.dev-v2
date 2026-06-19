import type { SocialLink } from "@/types/content";

export const site = {
  name: "Farhan Uddin Faiyaz",
  shortName: "Faiyaz",
  role: "Software Engineer",
  location: "Milan, Italy",
  email: "faiyaz.f.uddin@gmail.com",
  url: "https://faiyaz.dev",
  tagline:
    "I build clean, reliable, and maintainable software systems with a focus on backend engineering, automation, and fintech-grade reliability.",
  description:
    "Portfolio of Farhan Uddin Faiyaz, a software engineer in fintech focused on backend engineering, automation, clean architecture, and reliable full-stack delivery."
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/faiyaz97",
    external: true
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/faiyaz-fu/",
    external: true
  },
  {
    label: "Email",
    href: `mailto:${site.email}`
  }
];

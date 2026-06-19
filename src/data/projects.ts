import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    title: "AffittoCheck",
    slug: "affittocheck",
    type: "AI SaaS MVP",
    description:
      "Full-stack AI-powered SaaS MVP for Italian rental contract analysis, with clause classification, multilingual PDF reports, Stripe payment unlocking, encrypted temporary storage, and automated 24-hour data deletion.",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI API", "Stripe"],
    links: [{ label: "affittocheck.com", href: "https://affittocheck.com" }]
  },
  {
    title: "GlobeSnap",
    slug: "globesnap",
    type: "Travel Social Network",
    description:
      "Travel social network with image and location posts, follow, like, and comment features, plus a map-based profile showing countries from user activity.",
    stack: [
      "React",
      "MUI",
      "Redux Toolkit",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Image Uploads"
    ],
    links: [
      { label: "GitHub", href: "https://github.com/faiyaz97/GlobeSnap" },
      {
        label: "Demo video",
        href: "https://www.youtube.com/watch?v=_duGhBK7y9k"
      },
      {
        label: "Live demo",
        href: "https://couple-journey-frontend.onrender.com/"
      }
    ],
    image: {
      src: "/assets/projects/globesnap.png",
      alt: "GlobeSnap dark social feed interface with profile card and travel post"
    }
  },
  {
    title: "Footy Plan",
    slug: "footy-plan",
    type: "Tournament Management",
    description:
      "Football tournament management application with authentication, image and data storage, REST APIs, and Redux-based state management.",
    stack: [
      "React",
      "Redux",
      "Material UI",
      "Node",
      "Firebase Cloud Functions",
      "Firebase"
    ],
    links: [{ label: "GitHub", href: "https://github.com/faiyaz97/footy-plan" }],
    image: {
      src: "/assets/projects/footy-plan.png",
      alt: "Footy Plan tournament details dashboard in a green and white interface"
    }
  },
  {
    title: "Jobd",
    slug: "jobd",
    type: "Android Marketplace",
    description:
      "Android application connecting local customers with workers through authenticated accounts, job creation, open task browsing, media upload, and completion workflows.",
    stack: [
      "Android",
      "Java",
      "Firebase Auth",
      "Firebase Database",
      "Firebase Storage",
      "Picasso"
    ],
    links: [{ label: "GitHub", href: "https://github.com/faiyaz97/Jobd" }],
    image: {
      src: "/assets/projects/jobd.png",
      alt: "Jobd Android application screens for creating and finding work"
    }
  },
  {
    title: "Fashion MNIST AI",
    slug: "fashion-mnist-ai",
    type: "Machine Learning",
    description:
      "Dense and ConvNet models for multiclass Fashion-MNIST image classification, comparing model performance with training visualisations and roughly 90% validation accuracy.",
    stack: ["Python", "TensorFlow", "Keras", "NumPy", "Matplotlib", "CNN"],
    links: [{ label: "GitHub", href: "https://github.com/faiyaz97/fashion-MNIST-AI" }],
    image: {
      src: "/assets/projects/fashion-mnist.png",
      alt: "Fashion MNIST prediction grid showing clothing categories and model outputs"
    }
  }
];

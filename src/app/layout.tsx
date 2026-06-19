import type { Metadata, Viewport } from "next";
import { Architects_Daughter } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const sketchFont = Architects_Daughter({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`
  },
  description: site.description,
  applicationName: "Faiyaz.dev",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Farhan Uddin Faiyaz",
    "Faiyaz",
    "Software Engineer",
    "Backend Engineer",
    "FinTech",
    "Java",
    "Spring",
    "TypeScript",
    "React",
    "Next.js"
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: "Faiyaz.dev",
    title: `${site.name} | ${site.role}`,
    description: site.description
  },
  twitter: {
    card: "summary",
    title: `${site.name} | ${site.role}`,
    description: site.description
  }
};

export const viewport: Viewport = {
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sketchFont.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}

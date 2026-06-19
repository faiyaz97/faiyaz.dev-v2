import Image from "next/image";
import {
  SketchDivider,
  SketchFrame,
  WireArrow,
  WireBrowserBar,
  WireImageCross,
  WireLines,
  WireSquiggle
} from "@/components/ui/wireframe";
import { experience } from "@/data/experience";
import { engineeringPrinciples } from "@/data/principles";
import { aboutCopy, contactCopy, heroMetadata } from "@/data/profile";
import { projects } from "@/data/projects";
import { navigation, site, socialLinks } from "@/data/site";
import { skillGroups } from "@/data/skills";
import type { Project } from "@/types/content";

const contactLinks = socialLinks.filter((link) =>
  ["Email", "GitHub", "LinkedIn"].includes(link.label)
);

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="m22.59,13.83c-.78,0-1.41.63-1.41,1.41v3.73c0,.96-.52,1.57-.88,1.57H3.7c-.36,0-.88-.61-.88-1.57v-3.73c0-.78-.63-1.41-1.41-1.41s-1.41.63-1.41,1.41v3.73c0,2.42,1.66,4.39,3.7,4.39h16.59c2.04,0,3.7-1.97,3.7-4.39v-3.73c0-.78-.63-1.41-1.41-1.41Z" />
      <path d="m1.41,3.59h6.05c.33,0,.59.26.59.59v2.98c-.19-.02-.39-.04-.59-.04h-3.17c-.75,0-1.41.57-1.46,1.32-.05.82.6,1.51,1.41,1.51h3.22c.14,0,.27.01.37.03.13.02.22.13.22.26v5.02c0,.75.57,1.41,1.32,1.46.82.05,1.51-.6,1.51-1.41V4.18c0-1.88-1.53-3.41-3.41-3.41H1.46c-.75,0-1.41.57-1.46,1.32-.05.82.6,1.51,1.41,1.51Z" />
      <path d="m14.64,16.72c.75-.05,1.32-.71,1.32-1.46v-5.02c0-.13.09-.24.22-.26.1-.02.23-.03.37-.03h3.17c.75,0,1.41-.57,1.46-1.32.05-.82-.6-1.51-1.41-1.51h-3.22c-.2,0-.4.01-.59.04v-2.98c0-.33.26-.59.59-.59h6c.75,0,1.41-.57,1.46-1.32.05-.82-.6-1.51-1.41-1.51h-6.05c-1.88,0-3.41,1.53-3.41,3.41v11.13c0,.81.68,1.46,1.51,1.41Z" />
    </svg>
  );
}

function SketchText({
  children,
  className = "",
  lineClassName = ""
}: {
  children: React.ReactNode;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <WireSquiggle
        className={`sketch-underline absolute -bottom-3 left-0 h-4 w-full text-line-art opacity-55 ${lineClassName}`}
      />
    </span>
  );
}

function ExternalLink({
  href,
  children,
  className = ""
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const isExternal = href.startsWith("http");

  return (
    <a
      className={`focus-ring sketch-hover relative inline-block text-foreground ${className}`}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      <SketchText>{children}</SketchText>
    </a>
  );
}

function SketchPanel({
  children,
  className = "",
  innerClassName = "",
  animated = false
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  animated?: boolean;
}) {
  return (
    <div className={`relative ${animated ? "sketch-panel-hover" : ""} ${className}`}>
      <SketchFrame className="text-line-art opacity-70" />
      <div className={`relative ${innerClassName}`}>{children}</div>
    </div>
  );
}

function Section({
  id,
  title,
  children
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-24 py-14 md:py-20">
      <SketchDivider className="absolute left-0 top-0 h-8 w-full text-line-art opacity-45" />
      <div className="grid gap-8 pt-10 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <div>
          <h2 className="font-sketch text-4xl leading-none text-foreground md:text-5xl">
            <SketchText>{title}</SketchText>
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3" aria-label="Technologies">
      {items.map((item) => (
        <li
          className="sketch-hover relative px-3 py-1 font-mono text-[0.72rem] uppercase text-muted"
          key={item}
        >
          <SketchFrame className="text-line-art opacity-40" />
          <span className="relative">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SketchButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      className="focus-ring sketch-hover relative px-5 py-3 font-sketch text-xl leading-none text-foreground"
      href={href}
    >
      <SketchFrame className="text-line-art opacity-70" />
      <SketchText className="relative">{children}</SketchText>
    </a>
  );
}

function HeroStoryboard() {
  return (
    <div className="relative min-h-[20rem] md:min-h-[30rem]">
      <div className="absolute left-0 top-0 w-[86%] rotate-[-1deg]">
        <SketchPanel animated innerClassName="p-4">
          <WireBrowserBar className="h-10 w-full text-line-art opacity-80" />
          <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_0.8fr]">
            <div className="relative min-h-40">
              <WireImageCross className="text-line-art opacity-65" />
            </div>
            <WireLines className="h-36 w-full text-line-art opacity-55" />
          </div>
        </SketchPanel>
      </div>

      <div className="absolute bottom-4 right-0 w-[76%] rotate-[1.4deg] md:bottom-10 md:w-[68%]">
        <SketchPanel animated innerClassName="space-y-3 p-4">
          {heroMetadata.map((item) => (
            <div className="relative" key={item.label}>
              <p className="font-mono text-[0.65rem] uppercase text-subtle">
                {item.label}
              </p>
              <p className="mt-1 font-sketch text-2xl leading-none text-foreground">
                {item.value}
              </p>
              <WireSquiggle className="mt-1 h-3 w-28 text-line-art opacity-45" />
            </div>
          ))}
        </SketchPanel>
      </div>

      <WireArrow className="absolute bottom-0 left-7 h-16 w-40 rotate-[-7deg] text-line-art opacity-55" />
    </div>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="sketch-image-hover sketch-panel-hover relative min-h-64 p-4">
      <SketchFrame className="text-line-art opacity-65" />
      <WireBrowserBar className="relative h-10 w-full text-line-art opacity-70" />
      <div className="relative mt-3 aspect-[4/3] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            loading="eager"
            sizes="(min-width: 1024px) 360px, 100vw"
            className="object-cover opacity-40 grayscale contrast-125"
          />
        ) : null}
        <WireImageCross className="sketch-cross text-line-art opacity-70" />
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="relative py-10 md:py-14">
      {index > 0 ? (
        <SketchDivider className="absolute left-0 top-0 h-7 w-full text-line-art opacity-35" />
      ) : null}
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(17rem,23rem)] md:items-center">
        <SketchPanel animated innerClassName="p-6">
          <p className="font-mono text-xs uppercase text-subtle">{project.type}</p>
          <h3 className="mt-4 font-sketch text-4xl leading-none text-foreground">
            <SketchText>{project.title}</SketchText>
          </h3>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
            {project.description}
          </p>
          <div className="mt-6">
            <TagList items={project.stack} />
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-4 font-mono text-xs uppercase">
            {project.links.map((link) => (
              <ExternalLink href={link.href} key={`${project.slug}-${link.href}`}>
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </SketchPanel>
        <ProjectPreview project={project} />
      </div>
    </article>
  );
}

export function MinimalPortfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-6xl px-4 py-4 md:px-8 md:py-8">
        <header className="relative mb-8 px-4 py-4">
          <SketchFrame className="text-line-art opacity-75" />
          <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <a
              className="focus-ring sketch-hover inline-flex w-fit items-center gap-3 py-2"
              href="#top"
              aria-label="Farhan Uddin Faiyaz home"
            >
              <LogoMark className="h-6 w-6 text-foreground" />
              <span className="font-sketch text-2xl leading-none text-foreground">
                Faiyaz.dev
              </span>
            </a>
            <nav
              className="relative flex flex-wrap gap-x-5 gap-y-3 font-sketch text-xl leading-none text-muted"
              aria-label="Primary navigation"
            >
              {navigation.map((item) => (
                <a
                  className="focus-ring sketch-hover relative"
                  href={item.href}
                  key={item.href}
                >
                  <SketchText>{item.label}</SketchText>
                </a>
              ))}
            </nav>
          </div>
        </header>

        <section id="top" className="py-10 md:py-16">
          <SketchPanel animated innerClassName="p-5 md:p-8 lg:p-10">
            <WireBrowserBar className="h-10 w-full text-line-art opacity-70" />
            <div className="grid gap-8 pt-6 md:grid-cols-[minmax(0,1fr)_18rem] md:items-center md:gap-10 md:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,25rem)]">
              <div>
                <p className="font-mono text-xs uppercase text-subtle">
                  <SketchText>{site.role}</SketchText>
                </p>
                <h1 className="mt-6 max-w-5xl break-words font-sketch text-5xl leading-none text-foreground md:mt-8 md:text-7xl lg:text-9xl">
                  {site.name}
                </h1>
                <WireSquiggle className="mt-4 h-8 w-80 max-w-full text-line-art opacity-70 md:mt-5" />
                <p className="mt-6 max-w-2xl text-lg leading-8 text-muted md:mt-8 md:text-xl md:leading-9">
                  {site.tagline}
                </p>
                <div className="mt-8 flex flex-wrap gap-4 md:mt-10">
                  <SketchButton href="#projects">View Projects</SketchButton>
                  <SketchButton href="#contact">Contact Me</SketchButton>
                </div>
              </div>
              <HeroStoryboard />
            </div>
          </SketchPanel>
        </section>

        <Section id="about" title="About">
          <SketchPanel animated innerClassName="space-y-6 p-6 md:p-8">
            {aboutCopy.map((paragraph) => (
              <p className="text-base leading-8 text-muted" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </SketchPanel>
        </Section>

        <Section id="projects" title="Projects">
          <div>
            {projects.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.slug} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <SketchPanel animated innerClassName="p-5" key={group.title}>
                <h3 className="font-sketch text-3xl leading-none text-foreground">
                  <SketchText>{group.title}</SketchText>
                </h3>
                <div className="mt-6">
                  <TagList items={group.skills} />
                </div>
              </SketchPanel>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="space-y-7">
            {experience.map((item) => (
              <SketchPanel
                animated
                innerClassName="p-6"
                key={`${item.company}-${item.role}`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-sketch text-3xl leading-none text-foreground">
                    <SketchText>{item.role}</SketchText>
                  </h3>
                  <p className="font-mono text-xs uppercase text-subtle">{item.dates}</p>
                </div>
                <p className="mt-3 text-sm text-muted">
                  {item.company} / {item.location}
                </p>
                <ul className="mt-5 space-y-3">
                  {item.bullets.map((bullet) => (
                    <li className="leading-7 text-muted" key={bullet}>
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TagList items={item.stack} />
                </div>
              </SketchPanel>
            ))}
          </div>
        </Section>

        <Section id="principles" title="Principles">
          <div className="grid gap-6 md:grid-cols-2">
            {engineeringPrinciples.map((principle) => (
              <SketchPanel animated innerClassName="p-5" key={principle.title}>
                <h3 className="font-sketch text-3xl leading-none text-foreground">
                  <SketchText>{principle.title}</SketchText>
                </h3>
                <WireLines className="mt-4 h-12 w-full text-line-art opacity-30" />
                <p className="mt-3 leading-7 text-muted">{principle.description}</p>
              </SketchPanel>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(18rem,1fr)]">
            <SketchPanel animated innerClassName="p-6 md:p-8">
              <h3 className="font-sketch text-4xl leading-none text-foreground md:text-5xl">
                <SketchText>{contactCopy.title}</SketchText>
              </h3>
              <p className="mt-7 max-w-xl leading-8 text-muted">{contactCopy.body}</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 font-mono text-xs uppercase">
                {contactLinks.map((link) => (
                  <ExternalLink href={link.href} key={link.href}>
                    {link.label}
                  </ExternalLink>
                ))}
              </div>
            </SketchPanel>

            <SketchPanel animated>
              <form
                action={`mailto:${site.email}`}
                method="post"
                encType="text/plain"
                className="relative grid gap-5 p-6"
              >
                <label className="grid gap-2">
                  <span className="font-sketch text-2xl leading-none text-subtle">
                    Name
                  </span>
                  <input
                    className="border-b border-border bg-transparent px-0 py-3 text-sm text-foreground outline-none transition placeholder:text-subtle focus:border-border-strong"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="font-sketch text-2xl leading-none text-subtle">
                    Email
                  </span>
                  <input
                    className="border-b border-border bg-transparent px-0 py-3 text-sm text-foreground outline-none transition placeholder:text-subtle focus:border-border-strong"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="font-sketch text-2xl leading-none text-subtle">
                    Message
                  </span>
                  <textarea
                    className="min-h-36 resize-y border-b border-border bg-transparent px-0 py-3 text-sm text-foreground outline-none transition placeholder:text-subtle focus:border-border-strong"
                    name="message"
                    required
                    placeholder="Tell me what you are building."
                  />
                </label>
                <button
                  className="focus-ring sketch-hover relative mt-2 justify-self-start px-5 py-3 font-sketch text-xl leading-none text-foreground"
                  type="submit"
                >
                  <SketchFrame className="text-line-art opacity-70" />
                  <SketchText className="relative">Send Email</SketchText>
                </button>
              </form>
            </SketchPanel>
          </div>
        </Section>

        <footer className="relative px-4 py-8 text-sm text-muted">
          <SketchDivider className="absolute left-0 top-0 h-8 w-full text-line-art opacity-40" />
          <p className="relative">Designed and built by {site.name}.</p>
        </footer>
      </main>
    </div>
  );
}

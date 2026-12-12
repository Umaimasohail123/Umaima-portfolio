import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Github,
  KeyRound,
  Linkedin,
  ScanLine,
  ShieldCheck,
  Sparkle,
} from "lucide-react";

import { Hero } from "@/components/portfolio/Hero";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { TiltCard } from "@/components/portfolio/TiltCard";
import { Button } from "@/components/ui/button";
import {
  certifications,
  contact,
  education,
  learning,
  profile,
  projects,
  sampleLabel,
  siteText,
} from "@/lib/site-content";

const title = "Umaima Sohail | BS Cyber Security Student Portfolio";
const description =
  "Portfolio of Umaima Sohail, a first-semester BS Cyber Security student at Air University: education, student projects, and public contact links.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const shell = "mx-auto max-w-6xl px-5 sm:px-8";
const section = "scroll-mt-24 py-16 sm:py-20";
const projectIcons = [ShieldCheck, KeyRound, ScanLine];

function Index() {
  return (
    <>
      <a href="#main" className="skip-link">
        {siteText.skip}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <section id="about" aria-labelledby="about-title" className={section}>
          <div className={shell}>
            <SectionHeading id="about-title" {...siteText.about} />
            <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
              <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
                {profile.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div>
                <h3 className="eyebrow text-primary">{siteText.about.interests}</h3>
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {profile.interests.map((interest) => (
                    <li key={interest} className="py-4 text-lg text-muted-foreground">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          id="education"
          aria-labelledby="education-title"
          className={`${section} border-t border-border`}
        >
          <div className={shell}>
            <SectionHeading id="education-title" {...siteText.education} />
            <ol className="divide-y divide-border border-y border-border">
              {education.map((item, index) => (
                <li
                  key={item.title}
                  className="grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline"
                >
                  <span className="font-mono text-sm text-pop" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-1 text-muted-foreground">
                      {item.place} · {item.detail}
                    </p>
                  </div>
                  <p className="eyebrow text-muted-foreground">{item.year}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="skills"
          aria-labelledby="skills-title"
          className={`${section} border-t border-border`}
        >
          <div className={shell}>
            <SectionHeading id="skills-title" {...siteText.skills} />
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {siteText.skills.description}
            </p>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {learning.map((group) => (
                <div key={group.group} className="border-t border-border pt-5">
                  <h3 className="eyebrow text-primary">{group.group}</h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted-foreground">
                        <Sparkle aria-hidden="true" className="mt-1.5 size-3 shrink-0 text-pop" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          aria-labelledby="projects-title"
          className={`${section} navy-band border-y border-border`}
        >
          <div className={shell}>
            <SectionHeading id="projects-title" {...siteText.projects} />
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => {
                const Icon = projectIcons[index % projectIcons.length] ?? ShieldCheck;
                return (
                  <li key={project.title}>
                    <TiltCard>
                      <article className="flex h-full flex-col p-6 sm:p-8">
                        <div className="tilt-lift flex items-center justify-between border-b border-border pb-6">
                          <Icon
                            aria-hidden="true"
                            className="size-9 text-primary"
                            strokeWidth={1.3}
                          />
                          <span
                            className="font-mono text-xs text-muted-foreground"
                            aria-hidden="true"
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="tilt-lift mt-6 break-words font-display text-3xl font-semibold">
                          {project.title}
                        </h3>
                        <p className="mt-3 leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                        {project.features && (
                          <div className="mt-6">
                            <h4 className="eyebrow text-primary">{siteText.projects.features}</h4>
                            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                              {project.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {project.tags && (
                          <div className="mt-6">
                            <h4 className="eyebrow text-primary">{siteText.projects.tags}</h4>
                            <ul className="mt-3 flex flex-wrap gap-2">
                              {project.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs text-primary"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="mt-6 mb-8">
                          <h4 className="eyebrow text-primary">{siteText.projects.tools}</h4>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {project.tools.map((tool) => (
                              <li
                                key={tool}
                                className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
                              >
                                {tool}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="mt-auto border-t border-border pt-5">
                          {project.link ? (
                            <Button asChild variant="link" className="min-h-11 px-0">
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${siteText.projects.view}: ${project.title} (opens in a new tab)`}
                              >
                                {siteText.projects.view}
                                <ArrowUpRight aria-hidden="true" />
                              </a>
                            </Button>
                          ) : (
                            <>
                              <p className="text-sm text-muted-foreground">
                                {siteText.projects.pending}
                              </p>
                              <Button asChild variant="link" className="mt-2 min-h-11 px-0">
                                <a
                                  href="#contact"
                                  aria-label={`${siteText.projects.discuss}: ${project.title}`}
                                >
                                  {siteText.projects.discuss}
                                  <ArrowUpRight aria-hidden="true" />
                                </a>
                              </Button>
                            </>
                          )}
                        </div>
                      </article>
                    </TiltCard>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="certifications" aria-labelledby="certifications-title" className={section}>
          <div className={shell}>
            <SectionHeading id="certifications-title" {...siteText.certifications} />
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {siteText.certifications.description}
            </p>
            <ul className="grid gap-6 md:grid-cols-3">
              {certifications.map((item) => (
                <li key={item.title}>
                  <article className="glass flex h-full flex-col border-dashed p-6">
                    <p className="self-start rounded-md border border-primary/40 bg-primary/10 px-3 py-2 font-mono text-xs leading-relaxed text-primary">
                      {sampleLabel}
                    </p>
                    <h3 className="mt-6 font-display text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className={`${section} navy-band border-t border-border`}
        >
          <div className={shell}>
            <SectionHeading id="contact-title" {...siteText.contact} />
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h3 className="eyebrow text-primary">{siteText.contact.profile}</h3>
                <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                  {[
                    [siteText.contact.name, profile.name],
                    [siteText.program, profile.program],
                    [siteText.status, profile.status],
                    [siteText.university, profile.university],
                    [siteText.contact.interests, profile.interests.join(", ")],
                    [
                      siteText.contact.learning,
                      learning.flatMap((group) => group.items).join(", "),
                    ],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-sm text-muted-foreground">{label}</dt>
                      <dd className="mt-1">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="min-w-0">
                <h3 className="eyebrow text-primary">{siteText.contact.links}</h3>
                <ul className="mt-5 divide-y divide-border border-y border-border">
                  <li className="py-3">
                    <a
                      href={contact.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline flex min-h-11 items-center gap-3"
                      aria-label={`${profile.name} on LinkedIn (opens in a new tab)`}
                    >
                      <Linkedin aria-hidden="true" className="size-5 shrink-0 text-primary" />
                      <span className="min-w-0 break-words">{siteText.contact.linkedin}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="ml-auto size-4 shrink-0 text-primary"
                      />
                    </a>
                  </li>
                  <li className="flex min-h-16 items-center gap-3 py-3 text-muted-foreground">
                    <Github aria-hidden="true" className="size-5 shrink-0" />
                    <span>{contact.github.label}</span>
                  </li>
                </ul>
                <p className="mt-5 text-sm text-muted-foreground">{siteText.contact.privacy}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="navy-band border-t border-border py-6">
        <p className={`${shell} text-sm text-muted-foreground`}>
          © {profile.year} {profile.name}. {siteText.footer}
        </p>
      </footer>
    </>
  );
}

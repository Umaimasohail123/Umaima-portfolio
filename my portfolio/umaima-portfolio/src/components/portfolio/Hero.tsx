import { profile, siteText } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { RibbonCanvas } from "./RibbonCanvas";

// Front page: introduction and academic facts, with light ribbons behind.
export function Hero() {
  const facts = [
    { label: siteText.program, value: profile.program },
    { label: siteText.university, value: profile.university },
    { label: siteText.status, value: profile.status },
  ];

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative scroll-mt-16 overflow-hidden border-b border-border"
    >
      <RibbonCanvas className="ribbon-fade pointer-events-none absolute inset-y-0 right-0 h-full w-full opacity-20 lg:w-[62%] lg:opacity-50" />

      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-12 sm:px-8 lg:pt-20 lg:pb-16">
        <p className="pill">
          <span className="pill-dot" aria-hidden="true" />
          {profile.status} · {profile.university}
        </p>
        <h1
          id="home-title"
          className="mt-7 font-display text-5xl leading-[1.05] font-medium sm:text-7xl lg:text-8xl"
        >
          {profile.name.split(" ")[0]}{" "}
          <em className="accent-word">{profile.name.split(" ").slice(1).join(" ")}.</em>
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed sm:text-xl">{profile.intro}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild size="lg" className="min-h-11 rounded-md px-6">
            <a href="#projects">
              {siteText.viewProjects}
              <ArrowDownRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="min-h-11 rounded-md px-6">
            <a href="#contact">
              {siteText.contactMe}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-5 sm:mt-12 sm:gap-6 sm:pt-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="eyebrow text-muted-foreground">{fact.label}</dt>
              <dd className="mt-2 text-sm font-medium sm:text-lg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

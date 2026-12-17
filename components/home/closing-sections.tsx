import { Section, SectionHeading } from "@/components/ui/section";
import { QuoteButton, buttonVariants } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/icons";
import { BeamRain } from "@/components/motion/beam-rain";
import { SplitReveal } from "@/components/motion/split-reveal";
import { mission, whyUs } from "@/data/site";
import { accentVars } from "@/lib/accent";

const CYAN = { "--accent": "var(--cyan)", "--accent-text": "var(--cyan)" } as React.CSSProperties;
const whyAccent = (a: (typeof whyUs)[number]["accent"]) => (a === "cyan" ? CYAN : accentVars(a));

export function WhyPrenishQ() {
  return (
    <Section labelledBy="why-title" className="border-t border-line">
      <div className="container-x">
        <SectionHeading id="why-title" eyebrow="Why PrenishQ" title="Built in India, for the optical table." align="center" />
        {/* Phones: each card spans three rows of the parent grid (subgrid), so icons, titles and
            descriptions line up across a row without reserving space for lines that aren't there. */}
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <li
              key={w.title}
              className="why-card glow-card reveal group relative flex flex-col overflow-hidden p-3.5 max-sm:row-span-3 max-sm:grid max-sm:grid-rows-subgrid max-sm:gap-y-0 sm:p-6 lg:p-7"
              style={{ ...whyAccent(w.accent), ["--i" as string]: i }}
            >
              {/* Laser line along the top edge + soft glow behind the icon, in the card's wavelength */}
              <span aria-hidden className="why-beam absolute inset-x-0 top-0 h-px" />
              <span aria-hidden className="glow-spot pointer-events-none absolute -left-16 -top-16 size-56 opacity-40" />
              <div className="relative flex items-start justify-between">
                <span className="why-icon grid size-9 place-items-center rounded-lg sm:size-14 sm:rounded-xl">
                  <Icon name={w.icon} className="size-5 text-fg sm:size-7" />
                </span>
                <span aria-hidden className="font-mono text-[11px] tracking-[0.14em] text-fg-2/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="relative mt-3 text-[0.95rem] font-medium leading-snug sm:mt-7 sm:text-xl">{w.title}</h3>
              <p className="relative mt-1.5 text-[0.78rem] leading-[1.45] text-fg-2 sm:mt-3 sm:text-[0.95rem] sm:leading-relaxed">{w.text}</p>
              <p className="relative mt-auto hidden items-center gap-2 pt-5 font-mono sm:flex text-[10px] uppercase tracking-[0.16em] sm:pt-7 sm:text-[11px]" style={{ color: "var(--accent-text)" }}>
                <span aria-hidden className="h-px w-4 bg-current" />
                {w.tag}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

const PILLAR_ICONS: IconName[] = ["gear", "chart", "infinity", "leaf"];

export function MissionVision({ id }: { id?: string }) {
  return (
    <Section id={id} labelledBy="mission-title" className="border-t border-line">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow reveal mb-4">Mission & vision</p>
          <h2 id="mission-title" className="reveal text-3xl font-medium leading-tight sm:text-[2.6rem]" style={{ ["--i" as string]: 1 }}>
            {mission.mission}
          </h2>
          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-fg-2" style={{ ["--i" as string]: 2 }}>
            We envision {mission.vision.charAt(0).toLowerCase() + mission.vision.slice(1)}
          </p>
          <p className="reveal mt-4 max-w-xl leading-relaxed text-fg-2" style={{ ["--i" as string]: 3 }}>
            {mission.longTerm}
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-px self-end overflow-hidden rounded-lg border border-line bg-line lg:col-span-5">
          {mission.pillars.map((p, i) => (
            <li key={p.title} className="reveal flex flex-col gap-6 bg-bg p-5 sm:p-6" style={{ ["--i" as string]: i }}>
              <Icon name={PILLAR_ICONS[i]} className="size-7 text-cyan" />
              <div>
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 text-sm text-fg-2">{p.sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="cv-auto relative overflow-hidden border-t border-line py-20 sm:py-28">
      <BeamRain count={18} fall={720} className="[mask-image:radial-gradient(ellipse_42%_62%_at_50%_48%,transparent_55%,#000_80%)]" />
      <div aria-hidden className="glow-spot absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 -translate-y-1/2" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      <div aria-hidden className="beam-line absolute inset-x-0 top-0" data-observe />
      <div className="container-x relative text-center">
        <p className="eyebrow reveal mb-4">Start a conversation</p>
        <SplitReveal id="cta-title" text="Tell us your wavelength. We’ll recommend the laser." className="mx-auto max-w-3xl text-3xl font-medium leading-tight sm:text-5xl" />
        <p className="reveal mx-auto mt-5 max-w-xl text-lg text-fg-2" style={{ ["--i" as string]: 2 }}>
          Share your application, power and linewidth requirements and our team will suggest a configuration and lead time.
        </p>
        <div className="reveal mt-9 flex flex-wrap justify-center gap-3" style={{ ["--i" as string]: 3 }}>
          <span data-magnet className="inline-flex">
            <QuoteButton size="lg" />
          </span>
          <span data-magnet className="inline-flex">
            <a href="/datasheets/prenishq-catalogue.pdf" download className={`${buttonVariants({ variant: "secondary", size: "lg" })} moving-border`}>
              Download catalogue <Icon name="download" />
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}

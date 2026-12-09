import { useRef, useState, type KeyboardEvent } from "react";
import Section from "./Section";
import { Reveal } from "./fx";
import { Briefcase, Check, Pin } from "./icons";
import { experience } from "@/data/profile";

/** Tabbed experience: pick a role on the left, read the details on the right. All panels stay in the HTML. */
const Experience = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + experience.length) % experience.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section id="experience" eyebrow="Experience" title="Work" accent="experience" intro="Hands-on experience looking after customers, keeping orders moving and reporting results. Select a role to see the details.">
      <Reveal className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div role="tablist" aria-label="Roles" aria-orientation="vertical" className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {experience.map((job, i) => {
            const on = i === active;
            return (
              <button
                key={job.company}
                ref={(el) => (tabs.current[i] = el)}
                role="tab"
                id={`tab-${i}`}
                aria-selected={on}
                aria-controls={`panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKey}
                className={`relative min-w-[240px] rounded-3xl border p-5 text-left transition-all duration-300 ${
                  on
                    ? "border-primary/40 bg-card shadow-soft"
                    : "border-border/70 bg-card/40 hover:border-primary/30 hover:bg-card/70"
                }`}
              >
                <span className={`absolute left-0 top-5 h-10 w-1 rounded-r-full bg-gradient-to-b from-primary to-accent transition-opacity ${on ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
                <span className="block text-[12px] font-medium uppercase tracking-[0.12em] text-muted-foreground">{job.period}</span>
                <span className={`mt-1 block font-display text-xl font-semibold leading-snug ${on ? "text-primary" : ""}`}>{job.role}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{job.company}</span>
              </button>
            );
          })}
        </div>

        {experience.map((job, i) => (
          <article
            key={job.company}
            role="tabpanel"
            id={`panel-${i}`}
            aria-labelledby={`tab-${i}`}
            hidden={i !== active}
            className="card relative overflow-hidden p-7 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-primary/15 to-accent/10 blur-2xl" aria-hidden="true" />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-3xl sm:text-4xl">{job.role}</h3>
                <p className="mt-1 inline-flex items-center gap-2 text-lg text-primary">
                  <Briefcase width={18} height={18} /> {job.company}
                </p>
              </div>
              <div className="text-sm text-muted-foreground sm:text-right">
                <p className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground">{job.period}</p>
                <p className="mt-2 inline-flex items-center gap-1.5"><Pin width={14} height={14} /> {job.location}</p>
              </div>
            </div>
            <ul className="relative mt-7 space-y-3.5">
              {job.points.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] text-foreground/85">
                  <Check className="mt-1 shrink-0 text-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Reveal>
    </Section>
  );
};

export default Experience;

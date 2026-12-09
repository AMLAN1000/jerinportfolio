import { useState } from "react";
import Section from "./Section";
import { Reveal } from "./fx";
import { skillGroups } from "@/data/profile";

/** Skill chips with category filters. Non-matching chips fade rather than disappear, so the layout stays calm. */
const Skills = () => {
  const [filter, setFilter] = useState<string>("All");
  const filters = ["All", ...skillGroups.map((g) => g.title)];

  return (
    <Section id="skills" eyebrow="Skills" title="Skills for" accent="client-facing roles" intro="Choose a category to highlight the matching skills.">
      <Reveal>
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter skills">
          {filters.map((f) => {
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-300 ${
                  on
                    ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-glow"
                    : "border border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={100} className="card mx-auto mt-10 max-w-4xl p-6 sm:p-10">
        <ul className="flex flex-wrap justify-center gap-3">
          {skillGroups.flatMap((g) =>
            g.items.map((it) => {
              const dim = filter !== "All" && filter !== g.title;
              return (
                <li
                  key={it}
                  title={g.title}
                  className={`cursor-default rounded-full border px-4 py-2 text-[15px] transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-soft ${
                    dim ? "scale-95 border-border/50 opacity-30" : "border-primary/20 bg-secondary/60"
                  } ${!dim && filter !== "All" ? "border-primary/50 text-primary shadow-soft" : ""}`}
                >
                  {it}
                </li>
              );
            }),
          )}
        </ul>
      </Reveal>
    </Section>
  );
};

export default Skills;

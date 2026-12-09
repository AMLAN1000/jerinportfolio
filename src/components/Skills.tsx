import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Section from "./Section";
import { Reveal } from "./fx";
import { skillGroups } from "@/data/profile";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Skills in editorial columns, with a tab bar (sliding underline) that highlights one group at a time. */
const Skills = () => {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...skillGroups.map((g) => g.title)];
  const bar = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ left: 0, width: 0 });

  useIsoLayoutEffect(() => {
    const place = () => {
      const btn = bar.current?.querySelector<HTMLButtonElement>(`[data-f="${filter}"]`);
      if (btn) setInd({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [filter]);

  return (
    <Section id="skills" eyebrow="Skills" title="Skills &" accent="strengths" intro="Select a category to focus on it.">
      <Reveal>
        <div ref={bar} role="group" aria-label="Filter skills" className="relative flex gap-7 overflow-x-auto border-b border-border">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              data-f={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap py-3 text-[15px] transition-colors ${filter === f ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {f}
            </button>
          ))}
          <span
            className="absolute bottom-0 h-[2px] bg-primary transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)]"
            style={{ left: ind.left, width: ind.width }}
            aria-hidden="true"
          />
        </div>
      </Reveal>

      <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
        {skillGroups.map((g, i) => {
          const on = filter === "All" || filter === g.title;
          return (
            <Reveal key={g.title} delay={i * 70}>
              <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-25"}`}>
                <div className="relative h-px bg-border">
                  <div className={`absolute inset-0 origin-left bg-primary transition-transform duration-700 ${filter === g.title ? "scale-x-100" : "scale-x-0"}`} />
                </div>
                <h3 className="mt-5 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-primary">{g.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="cursor-default text-[16px] transition-all duration-300 hover:translate-x-1 hover:text-primary">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
};

export default Skills;

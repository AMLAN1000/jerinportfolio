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
        <div ref={bar} role="group" aria-label="Filter skills" className="relative -mx-5 flex gap-6 overflow-x-auto border-b border-border px-5 [scrollbar-width:none] sm:mx-0 sm:gap-7 sm:px-0 [&::-webkit-scrollbar]:hidden">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              data-f={f}
              aria-pressed={filter === f}
              onClick={(e) => {
                setFilter(f);
                e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
              }}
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

      <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-12 sm:gap-x-10 sm:gap-y-12 md:grid-cols-3 lg:grid-cols-5">
        {skillGroups.map((g, i) => {
          const on = filter === "All" || filter === g.title;
          return (
            <Reveal key={g.title} delay={i * 70}>
              <div className={`transition-opacity duration-500 ${on ? "opacity-100" : "opacity-25"}`}>
                <div className="relative h-px bg-border">
                  <div className={`absolute inset-0 origin-left bg-primary transition-transform duration-700 ${filter === g.title ? "scale-x-100" : "scale-x-0"}`} />
                </div>
                <h3 className="mt-4 font-sans text-[11.5px] font-medium uppercase leading-snug tracking-[0.14em] text-primary sm:mt-5 sm:text-[12px] sm:tracking-[0.16em]">{g.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="cursor-default text-[15px] leading-snug transition-all sm:text-[16px] duration-300 hover:translate-x-1 hover:text-primary">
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

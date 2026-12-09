import { useEffect, useRef } from "react";
import Section from "./Section";
import { Reveal } from "./fx";
import { experience } from "@/data/profile";

/** Vertical timeline. The line fills as the reader scrolls; each dot fills when its role comes into view. */
const Experience = () => {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = wrap.current;
      if (!el || !fill.current) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      fill.current.style.transform = `scaleY(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Work"
      accent="experience"
      intro="Hands-on experience looking after customers, keeping orders moving and reporting results."
    >
      <div ref={wrap} className="relative">
        {/* the line: grey track + primary fill */}
        <div className="absolute bottom-2 left-[5px] top-2 w-px bg-border md:left-[244px]" aria-hidden="true">
          <div ref={fill} className="h-full w-px origin-top scale-y-0 bg-primary" />
        </div>

        <ol>
          {experience.map((job) => (
            <Reveal
              as="li"
              key={job.company}
              className="relative grid gap-3 pb-12 pl-9 last:pb-2 sm:pb-16 md:grid-cols-[210px_minmax(0,1fr)] md:gap-[70px] md:pl-0"
            >
              <span
                className="tl-dot absolute left-0 top-[9px] h-[11px] w-[11px] rounded-full border-2 border-primary bg-background md:left-[239px]"
                aria-hidden="true"
              />
              <div className="md:pt-1 md:text-right">
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-primary">{job.period}</p>
                <p className="mt-1 text-sm text-muted-foreground">{job.location}</p>
              </div>
              <div>
                <h3 className="text-[1.7rem] leading-tight sm:text-[2.2rem]">{job.role}</h3>
                <p className="mt-1 text-[16px] font-medium text-foreground/75">{job.company}</p>
                <ul className="mt-5 space-y-3 sm:mt-6">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-6 text-[15.5px] leading-relaxed sm:text-[16px] text-foreground/85">
                      <span className="absolute left-0 top-[0.8em] h-px w-3 bg-primary/70" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Experience;

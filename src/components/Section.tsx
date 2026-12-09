import type { ReactNode } from "react";
import { Reveal } from "./fx";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

/** Editorial section header: eyebrow + masked title on the left, intro on the right, a hairline rule that draws in. */
const Section = ({ id, eyebrow, title, accent, intro, children, className = "" }: Props) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`relative py-14 sm:py-24 lg:py-28 ${className}`}>
    <div className="wrap">
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 id={`${id}-title`} className="mt-4 text-[2.4rem] leading-[1.04] sm:mt-5 sm:text-[3.6rem]">
              <span className="mask">
                <span>
                  {title} {accent && <em className="accent-text pr-1 font-medium">{accent}</em>}
                </span>
              </span>
            </h2>
          </div>
          {intro && <p className="text-[16px] text-muted-foreground lg:pb-2">{intro}</p>}
        </div>
        <div className="rule mt-8 h-px bg-border sm:mt-10" aria-hidden="true" />
      </Reveal>
      <div className="mt-10 sm:mt-14">{children}</div>
    </div>
  </section>
);

export default Section;

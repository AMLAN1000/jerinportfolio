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

/** Centered section heading: small pill, serif title with an italic gradient word, optional intro. */
const Section = ({ id, eyebrow, title, accent, intro, children, className = "" }: Props) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className}`}>
    <div className="wrap">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">
          <span className="h-px w-6 bg-primary/50" aria-hidden="true" />
          {eyebrow}
          <span className="h-px w-6 bg-primary/50" aria-hidden="true" />
        </p>
        <h2 id={`${id}-title`} className="mt-5 text-4xl leading-[1.08] sm:text-[3.4rem]">
          {title} {accent && <em className="accent-text pr-1 font-medium">{accent}</em>}
        </h2>
        {intro && <p className="mt-4 text-muted-foreground">{intro}</p>}
      </Reveal>
      <div className="mt-14">{children}</div>
    </div>
  </section>
);

export default Section;

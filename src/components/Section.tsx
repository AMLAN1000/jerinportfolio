import type { ReactNode } from "react";
import { Reveal } from "./fx";

type Props = { id: string; num: string; label: string; title?: string; children: ReactNode };

const Section = ({ id, num, label, title, children }: Props) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border py-16 sm:py-24">
    <div className="wrap grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
      <p className="label lg:sticky lg:top-24 lg:self-start">
        <span className="mr-3 text-primary">{num}</span>
        {label}
      </p>
      <div>
        <Reveal>
          <h2 id={`${id}-title`} className={title ? "max-w-3xl text-4xl leading-[1.08] sm:text-5xl" : "sr-only"}>
            {title ?? label}
          </h2>
        </Reveal>
        <div className={title ? "mt-12" : ""}>{children}</div>
      </div>
    </div>
  </section>
);

export default Section;

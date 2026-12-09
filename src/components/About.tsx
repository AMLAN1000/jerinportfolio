import Section from "./Section";
import { Reveal } from "./fx";
import { facts, profile, strengths } from "@/data/profile";

// Lead with the first sentence of the summary, set in the serif.
const [lead, ...rest] = profile.summary.split(/(?<=\.)\s+/);

const About = () => (
  <Section id="about" eyebrow="About" title="A little" accent="about me">
    <div className="grid gap-10 sm:gap-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-20">
      <Reveal>
        <p className="font-display text-[1.45rem] font-medium leading-[1.38] sm:text-[2rem]">{lead}</p>
        <p className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-muted-foreground">{rest.join(" ")}</p>
        <p className="mt-6 font-script text-4xl text-primary sm:mt-8">Jerin</p>
      </Reveal>

      <Reveal delay={120}>
        <dl>
          {facts.map((f, i) => (
            <div
              key={f.k}
              className={`group grid grid-cols-[112px_minmax(0,1fr)] items-baseline gap-4 py-3.5 sm:grid-cols-[130px_minmax(0,1fr)] sm:py-4 ${i ? "border-t border-border" : ""}`}
            >
              <dt className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">{f.k}</dt>
              <dd className="font-display text-[1.3rem] font-semibold leading-snug transition-transform duration-300 group-hover:translate-x-1">{f.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>

    <Reveal className="mt-16 sm:mt-24">
      <div className="flex items-baseline justify-between gap-6">
        <h3 className="text-3xl sm:text-4xl">
          What I <em className="accent-text font-medium">bring</em>
        </h3>
        <p className="hidden text-sm text-muted-foreground sm:block">Strengths I rely on in every client-facing role</p>
      </div>
      <ol className="mt-8 grid md:grid-cols-3">
        {strengths.map((s, i) => (
          <li key={s.title} className={`group relative pb-7 pt-6 md:pb-8 md:pt-7 md:pr-10 ${i ? "md:border-l md:border-border md:pl-10" : ""}`}>
            <div className="rule absolute inset-x-0 top-0 h-px bg-border" aria-hidden="true" />
            <div
              className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100"
              aria-hidden="true"
            />
            <span className="text-[13px] font-medium tabular-nums tracking-[0.14em] text-primary">0{i + 1}</span>
            <h4 className="mt-4 font-display text-[1.65rem] font-semibold">{s.title}</h4>
            <p className="mt-2 text-[15.5px] leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  </Section>
);

export default About;

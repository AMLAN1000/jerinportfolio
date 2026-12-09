import Section from "./Section";
import { CountUp, Reveal } from "./fx";
import { education, profile } from "@/data/profile";

const Education = () => (
  <Section id="education" eyebrow="Education" title="Education &" accent="languages">
    <div className="grid gap-12 md:grid-cols-2 md:gap-16">
      {education.map((e, i) => {
        const [label, score, out] = e.result.match(/^(\S+) ([\d.]+) \/ ([\d.]+)$/)!.slice(1);
        return (
          <Reveal as="article" key={e.school} delay={i * 100} className="group">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-primary">{e.period}</p>
              <p className="text-sm text-muted-foreground">{e.location}</p>
            </div>
            <h3 className="mt-3 text-[1.75rem] leading-tight sm:mt-4 sm:text-[2rem]">{e.degree}</h3>
            <p className="mt-1 text-[16px] font-medium text-foreground/75">{e.school}</p>
            <div className="relative mt-8 h-px bg-border">
              <div className="rule absolute inset-0 bg-primary/60" />
            </div>
            <p className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-5xl font-medium leading-none tabular-nums sm:text-6xl">
                <CountUp value={parseFloat(score)} />
              </span>
              <span className="text-muted-foreground">
                / {out} {label}
              </span>
            </p>
          </Reveal>
        );
      })}
    </div>

    <Reveal className="mt-14 grid gap-5 border-t border-border pt-7 sm:mt-20 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-6 sm:pt-8">
      <p className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground sm:pt-2">Languages</p>
      <div className="grid grid-cols-2 gap-6">
        {profile.languages.map((l) => (
          <p key={l.name}>
            <span className="font-display text-[1.6rem] font-semibold">{l.name}</span>
            <span className="block text-[15px] text-muted-foreground">{l.level}</span>
          </p>
        ))}
      </div>
    </Reveal>
  </Section>
);

export default Education;

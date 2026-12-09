import Section from "./Section";
import { CountUp, Reveal, Tilt } from "./fx";
import { Cap, Globe } from "./icons";
import { education, profile } from "@/data/profile";

const Education = () => (
  <Section id="education" eyebrow="Education" title="Learning &" accent="languages">
    <div className="grid gap-6 md:grid-cols-2">
      {education.map((e, i) => {
        const [label, score, out] = e.result.match(/^(\S+) ([\d.]+) \/ ([\d.]+)$/)!.slice(1);
        return (
          <Reveal as="article" key={e.school} delay={i * 90}>
            <Tilt className="card h-full p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                  <Cap />
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-[13px] font-medium text-secondary-foreground">{e.period}</span>
              </div>
              <h3 className="mt-6 text-3xl">{e.degree}</h3>
              <p className="mt-1 text-primary">{e.school}</p>
              <p className="text-sm text-muted-foreground">{e.location}</p>
              <p className="mt-7 flex items-baseline gap-2 border-t border-border pt-5">
                <span className="font-display text-5xl font-semibold">
                  <span className="grad-text"><CountUp value={parseFloat(score)} /></span>
                </span>
                <span className="text-muted-foreground">/ {out} {label}</span>
              </p>
            </Tilt>
          </Reveal>
        );
      })}
    </div>

    <Reveal delay={150} className="card mt-6 flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:justify-center sm:gap-10 sm:text-left">
      <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
        <Globe className="text-primary" /> Languages
      </span>
      {profile.languages.map((l) => (
        <span key={l.name}>
          <span className="font-medium">{l.name}</span> <span className="text-muted-foreground">· {l.level}</span>
        </span>
      ))}
    </Reveal>
  </Section>
);

export default Education;

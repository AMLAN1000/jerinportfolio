import Section from "./Section";
import { Reveal } from "./fx";
import { education } from "@/data/profile";

const Education = () => (
  <Section id="education" num="04" label="Education" title="Education.">
    <div className="grid gap-14 border-t border-border pt-9 md:grid-cols-2">
      {education.map((e, i) => (
        <Reveal as="article" key={e.school} delay={i * 80}>
          <p className="label">{e.period}</p>
          <h3 className="mt-3 text-3xl">{e.school}</h3>
          <p className="mt-1">{e.degree}</p>
          <p className="mt-1 text-muted-foreground">{e.location} · {e.result}</p>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Education;

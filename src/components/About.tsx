import Section from "./Section";
import { Reveal } from "./fx";
import { profile, strengths } from "@/data/profile";

const About = () => (
  <Section id="about" num="01" label="About" title="About me.">
    <Reveal>
      <p className="max-w-2xl text-lg leading-relaxed text-foreground/85">{profile.summary}</p>
    </Reveal>
    <ul className="mt-14 grid gap-x-10 gap-y-8 border-t border-border pt-8 md:grid-cols-3">
      {strengths.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 80}>
          <h3 className="text-2xl">{s.title}</h3>
          <p className="mt-2 text-[15px] text-muted-foreground">{s.text}</p>
        </Reveal>
      ))}
    </ul>
  </Section>
);

export default About;

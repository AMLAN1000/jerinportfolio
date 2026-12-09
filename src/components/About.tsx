import Section from "./Section";
import { Reveal, Tilt } from "./fx";
import { Chat, Flow, Heart } from "./icons";
import { facts, profile, strengths } from "@/data/profile";

const icons = { heart: Heart, flow: Flow, chat: Chat };

const About = () => (
  <Section id="about" eyebrow="About me" title="A little" accent="about me">
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <Reveal className="card relative overflow-hidden p-8 sm:p-10">
        <span className="pointer-events-none absolute -right-4 -top-10 font-display text-[11rem] italic leading-none text-primary/[0.07]" aria-hidden="true">
          “
        </span>
        <p className="relative text-[17.5px] leading-relaxed text-foreground/85">{profile.summary}</p>
        <p className="relative mt-6 font-script text-3xl text-primary">— Jerin</p>
      </Reveal>

      <Reveal delay={100}>
        <dl className="grid h-full grid-cols-2 gap-4">
          {facts.map((f) => (
            <div key={f.k} className="card flex flex-col justify-center p-5 transition-colors hover:border-primary/40">
              <dt className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted-foreground">{f.k}</dt>
              <dd className="mt-2 font-display text-xl font-semibold leading-snug">{f.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>

    <Reveal className="mt-16 text-center">
      <h3 className="text-3xl sm:text-4xl">What I <em className="accent-text pr-1 font-medium">bring</em></h3>
      <p className="mt-2 text-muted-foreground">The strengths I rely on in every client-facing role.</p>
    </Reveal>
    <ul className="mt-8 grid gap-6 md:grid-cols-3">
      {strengths.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <Reveal as="li" key={s.title} delay={i * 90}>
            <Tilt className="card h-full p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Icon />
              </span>
              <h3 className="mt-5 text-2xl">{s.title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{s.text}</p>
            </Tilt>
          </Reveal>
        );
      })}
    </ul>
  </Section>
);

export default About;

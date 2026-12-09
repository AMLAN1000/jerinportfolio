import Section from "./Section";
import { Reveal } from "./fx";
import { experience } from "@/data/profile";

const Experience = () => (
  <Section id="experience" num="02" label="Experience" title="Recent roles.">
    <ol className="border-t border-border">
      {experience.map((job) => (
        <Reveal as="li" key={job.company} className="grid gap-4 border-b border-border py-9 md:grid-cols-[190px_minmax(0,1fr)] md:gap-10">
          <div className="label leading-relaxed">
            <p>{job.period}</p>
            <p className="mt-1 normal-case tracking-normal">{job.location}</p>
          </div>
          <div>
            <h3 className="text-3xl">{job.role}</h3>
            <p className="mt-1 text-primary">{job.company}</p>
            <ul className="mt-5 space-y-2.5 text-[15.5px] text-foreground/85">
              {job.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="text-muted-foreground" aria-hidden="true">–</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </ol>
  </Section>
);

export default Experience;

import { Fragment } from "react";
import Section from "./Section";
import { Reveal } from "./fx";
import { skillGroups } from "@/data/profile";

const Skills = () => (
  <Section id="skills" num="03" label="Skills" title="What I bring to a team.">
    <dl className="border-t border-border">
      {skillGroups.map((g) => (
        <Reveal key={g.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
          <dt className="label pt-1.5">{g.title}</dt>
          <dd className="text-lg leading-relaxed sm:text-xl">
            {g.items.map((it, i) => (
              <Fragment key={it}>
                <span className="whitespace-nowrap">
                  {it}
                  {i < g.items.length - 1 && (<>{" "}<span className="text-primary" aria-hidden="true">/</span></>)}
                  <span className="sr-only">, </span>
                </span>{" "}
              </Fragment>
            ))}
          </dd>
        </Reveal>
      ))}
    </dl>
  </Section>
);

export default Skills;

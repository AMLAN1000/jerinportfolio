import { facts, links, profile } from "@/data/profile";

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="pt-24 sm:pt-28">
    <div className="wrap">
      <p className="label flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        {profile.availability}
      </p>
      <h1 id="hero-title" className="mt-6 whitespace-nowrap text-[min(9.6vw,7.6rem,15vh)] leading-[1] tracking-[-0.03em]">
        {profile.firstNames} <span className="italic text-primary">{profile.lastName}</span>
        <span className="sr-only"> — {profile.role}</span>
      </h1>

      <div className="mt-10 sm:mt-12">
        <div className="max-w-3xl">
          <p className="font-display text-2xl leading-snug sm:text-3xl lg:text-5xl">{profile.headline}</p>
          <p className="mt-5 max-w-2xl text-[15.5px] text-muted-foreground sm:text-base">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">Email me</a>
            <a href={profile.cv} download className="btn btn-outline">Download CV ↓</a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer me" className="ulink text-[15px] font-medium sm:ml-2">LinkedIn ↗</a>
          </div>
        </div>
      </div>

      <dl className="mt-16 grid gap-x-8 gap-y-6 border-t border-border pb-12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.k}>
            <dt className="label">{f.k}</dt>
            <dd className="mt-1.5 text-[15px]">{f.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;

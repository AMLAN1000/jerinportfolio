import { education, experience, links, profile } from "@/data/profile";
import { Magnetic } from "./fx";
import { openQuickView } from "./QuickView";
import { ArrowRight, Download, Linkedin, Mail } from "./icons";

const job = experience[0];
const degree = education[0];

const facts = [
  { k: "Most recent", v: job.role.replace(/ \(.*\)/, ""), sub: job.company },
  { k: "Education", v: degree.degree, sub: degree.school },
  { k: "Languages", v: profile.languages.map((l) => l.name).join(" & "), sub: "Fluent · Native" },
];

/**
 * Hero fits one screen: name on a single line (sized by both width and height),
 * a drawn rule, then the intro + actions on the left and three key facts on the right.
 */
const Hero = () => (
  <section
    id="top"
    aria-labelledby="hero-title"
    className="relative isolate flex flex-col overflow-hidden pb-14 pt-28 sm:pt-32 lg:min-h-[100svh] lg:justify-center lg:pb-16 [@media(min-height:781px)]:lg:pb-28"
  >
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="texture absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] animate-float-slow rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="absolute -right-32 top-24 h-[460px] w-[460px] animate-float rounded-full bg-accent/[0.08] blur-3xl" />
    </div>

    <div className="wrap">
      <p className="eyebrow rise">
        <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
        <span>
          {profile.role}
          <span className="hidden sm:inline"> · {profile.location}</span>
        </span>
      </p>

      {/* Full name on one line; capped by width and height so it never wraps or pushes the actions off-screen. */}
      <h1
        id="hero-title"
        className="mt-5 whitespace-nowrap text-[clamp(1.9rem,min(8.6vw,15vh),8rem)] leading-none tracking-[-0.01em]"
      >
        <span className="mask mask-rise">
          <span>
            {profile.firstNames} <em className="accent-text font-medium">{profile.lastName}</em>
          </span>
        </span>
      </h1>
      <div className="line-in mt-[clamp(1.25rem,3vh,2rem)] h-px w-full bg-border" aria-hidden="true" />

      <div className="mt-[clamp(1.75rem,5vh,3.25rem)] grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-24">
        <div className="rise" style={{ animationDelay: ".3s" }}>
          <p className="max-w-xl text-balance font-display text-[1.6rem] font-medium italic leading-snug text-foreground/85 sm:text-[1.9rem]">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted-foreground">{profile.intro}</p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <Magnetic className="[&>a]:w-full sm:[&>a]:w-auto">
              <a href="#contact" className="btn-primary !px-4 sm:!px-6">
                <Mail width={18} height={18} /> Get in touch
              </a>
            </Magnetic>
            <a href={profile.cv} download className="btn-ghost !px-4 sm:!px-6">
              <Download width={18} height={18} /> Download CV
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="LinkedIn profile"
              className="hidden h-12 w-12 place-items-center rounded-full border border-foreground/15 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary sm:grid"
            >
              <Linkedin />
            </a>
          </div>
        </div>

        <div>
          <dl className="border-t border-border lg:border-t-0">
            {facts.map((f, i) => (
              <div key={f.k} className="rise grid grid-cols-[112px_minmax(0,1fr)] gap-x-4 border-t border-border py-3 first:border-t-0 lg:block lg:first:pt-0" style={{ animationDelay: `${0.45 + i * 0.12}s` }}>
                <dt className="row-span-2 pt-1 text-[11.5px] font-medium uppercase tracking-[0.18em] text-primary lg:pt-0">{f.k}</dt>
                <dd className="font-display text-[1.2rem] font-semibold leading-tight lg:mt-1 lg:text-[1.3rem]">{f.v}</dd>
                <dd className="text-[14px] text-muted-foreground">{f.sub}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={openQuickView}
            className="rise group mt-3 inline-flex items-center lg:mt-2 gap-2 text-[14.5px] font-medium text-foreground/80 transition-colors hover:text-primary"
            style={{ animationDelay: ".85s" }}
          >
            <span className="uline">Profile at a glance</span>
            <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>

    {/* Scroll cue */}
    <a
      href="#about"
      aria-label="Scroll to About"
      className="rise absolute inset-x-0 bottom-6 mx-auto hidden w-fit flex-col [@media(max-height:780px)]:!hidden items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-primary sm:flex"
      style={{ animationDelay: "1.1s" }}
    >
      Scroll
      <span className="relative block h-10 w-px overflow-hidden bg-border">
        <span className="scroll-cue absolute inset-x-0 top-0 h-4 bg-primary" />
      </span>
    </a>
  </section>
);

export default Hero;

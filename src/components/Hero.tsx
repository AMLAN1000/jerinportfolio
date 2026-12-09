import { education, experience, links, profile } from "@/data/profile";
import { Magnetic } from "./fx";
import { openQuickView } from "./QuickView";
import { ArrowRight, Download, Linkedin, Mail } from "./icons";

/** Fine-line botanical sprig. Each path draws itself in on load (see .draw in index.css). */
export const Sprig = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 260" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" className={`draw ${className}`} aria-hidden="true">
    <path pathLength={1} d="M100 252C95 190 110 130 96 18" />
    <path pathLength={1} d="M98 204C70 194 55 174 52 152C75 160 92 178 98 204Z" />
    <path pathLength={1} d="M100 172C128 162 142 142 146 120C122 128 106 146 100 172Z" />
    <path pathLength={1} d="M99 132C76 120 66 102 66 82C86 92 97 110 99 132Z" />
    <path pathLength={1} d="M98 96C118 87 128 71 130 54C112 62 100 77 98 96Z" />
    <path pathLength={1} d="M97 56C84 47 80 35 82 22C93 30 98 42 97 56Z" />
    <path pathLength={1} d="M52 152C62 166 78 180 98 204M146 120C134 134 118 150 100 172M66 82C76 96 88 112 99 132M130 54C118 66 106 80 98 96" />
  </svg>
);

const job = experience[0];
const degree = education[0];

const rows = [
  { k: "Most recent", v: `${job.role.replace(/ \(.*\)/, "")}, ${job.company}` },
  { k: "Education", v: `${degree.degree}, ${degree.school}` },
  { k: "Languages", v: profile.languages.map((l) => l.name).join(" & ") },
  { k: "Based in", v: profile.location },
];

/** Flat profile panel: label/value rows separated by hairlines, like the header block of a printed CV. */
const ProfileCard = () => (
  <div className="rise relative mx-auto w-full max-w-[430px] lg:mx-0 lg:ml-auto" style={{ animationDelay: ".45s" }}>
    <Sprig className="absolute -right-6 -top-24 h-56 w-44 rotate-[18deg] text-primary/35" />
    <div className="relative rounded-xl border border-border bg-card/90 px-7 py-6 backdrop-blur-sm sm:px-8">
      <div className="flex items-center justify-between gap-3 pb-5">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Profile</p>
        <p className="inline-flex items-center gap-2 text-[13px] text-muted-foreground">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </p>
      </div>

      <dl>
        {rows.map(({ k, v }, i) => (
          <div key={k} className="rise grid grid-cols-[104px_minmax(0,1fr)] gap-4 border-t border-border py-3.5" style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
            <dt className="pt-0.5 text-[12px] uppercase tracking-[0.12em] text-muted-foreground">{k}</dt>
            <dd className="text-[15px] leading-snug">{v}</dd>
          </div>
        ))}
      </dl>

      <button
        type="button"
        onClick={openQuickView}
        className="group/btn flex w-full items-center justify-between border-t border-border pt-5 text-[15px] font-medium transition-colors hover:text-primary"
      >
        <span className="uline">Profile at a glance</span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-border transition-all duration-300 group-hover/btn:border-primary group-hover/btn:bg-primary group-hover/btn:text-primary-foreground">
          <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
        </span>
      </button>
    </div>
  </div>
);

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pb-20 pt-32 sm:pt-40">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="texture absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] animate-float-slow rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="absolute -right-32 top-24 h-[460px] w-[460px] animate-float rounded-full bg-accent/[0.08] blur-3xl" />
    </div>

    <div className="wrap">
      <p className="eyebrow rise">
        <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
        <span>{profile.role}<span className="hidden sm:inline"> · {profile.location}</span></span>
      </p>
      {/* Full name on a single line, sized to the viewport so it never wraps. */}
      <h1 id="hero-title" className="mt-6 whitespace-nowrap text-[clamp(1.9rem,8.6vw,8rem)] leading-none tracking-[-0.01em]">
        <span className="mask mask-rise">
          <span>
            {profile.firstNames} <em className="accent-text font-medium">{profile.lastName}</em>
          </span>
        </span>
      </h1>
      <div className="line-in mt-8 h-px w-full bg-gradient-to-r from-border via-border to-transparent" aria-hidden="true" />

      <div className="mt-12 grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_430px] lg:gap-20">
        <div className="rise" style={{ animationDelay: ".3s" }}>
          <p className="max-w-xl font-display text-[1.75rem] font-medium italic leading-snug text-foreground/85 sm:text-[2.1rem]">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-xl text-[16.5px] text-muted-foreground">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#contact" className="btn-primary">
                <Mail width={18} height={18} /> Get in touch
              </a>
            </Magnetic>
            <a href={profile.cv} download className="btn-ghost">
              <Download width={18} height={18} /> Download CV
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="LinkedIn profile"
              className="hidden h-12 w-12 place-items-center rounded-full border border-foreground/15 transition-all sm:grid hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
            >
              <Linkedin />
            </a>
          </div>
        </div>

        <ProfileCard />
      </div>
    </div>
  </section>
);

export default Hero;

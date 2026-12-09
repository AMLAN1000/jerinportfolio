import { highlights, links, profile } from "@/data/profile";
import { Magnetic, Rotator } from "./fx";
import { openQuickView } from "./QuickView";
import { Download, Linkedin, Mail, Pin, Sparkle } from "./icons";

const ringText = "CLIENT RELATIONS ✦ CUSTOMER CARE ✦ COORDINATION ✦ ";

/** Monogram with a slowly spinning ring of text and floating badges. */
const Monogram = () => (
  <div className="relative mx-auto aspect-square w-[min(78vw,400px)]">
    <div className="absolute inset-[12%] rounded-full bg-gradient-to-br from-primary/25 via-accent/20 to-transparent blur-2xl" aria-hidden="true" />
    <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full animate-spin-slow text-primary/70" aria-hidden="true">
      <defs>
        <path id="ring" d="M150,150 m-128,0 a128,128 0 1,1 256,0 a128,128 0 1,1 -256,0" />
      </defs>
      <text className="fill-current text-[12px] font-medium tracking-[0.2em]">
        <textPath href="#ring" textLength="802" lengthAdjust="spacing">{ringText}</textPath>
      </text>
    </svg>
    <div className="absolute inset-[18%] grid place-items-center rounded-full border border-primary/20 bg-card/80 shadow-soft backdrop-blur">
      <div className="absolute inset-3 rounded-full border border-dashed border-primary/25" aria-hidden="true" />
      <span className="font-display text-[clamp(5rem,16vw,8.5rem)] font-medium italic leading-none">
        <span className="grad-text pr-2">JF</span>
      </span>
    </div>
    {highlights.map((h, i) => (
      <span
        key={h}
        className={`card absolute hidden animate-bob sm:flex items-center gap-2 whitespace-nowrap !rounded-full px-4 py-2 text-[13px] font-medium ${
          ["left-[-4%] top-[14%]", "right-[-6%] top-[44%]", "bottom-[8%] left-[4%]"][i]
        }`}
        style={{ animationDelay: `${i * 1.2}s` }}
      >
        <Sparkle width={12} height={12} className="text-primary" />
        {h}
      </span>
    ))}
  </div>
);

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-40">
    {/* soft background blobs */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="texture absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -left-32 -top-24 h-[480px] w-[480px] animate-float rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-24 top-40 h-[420px] w-[420px] animate-float-slow rounded-full bg-accent/20 blur-3xl" />
    </div>

    <div className="wrap grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
      <div className="text-center lg:text-left">
        <p className="eyebrow">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          {profile.availability}
        </p>

        <p className="mt-7 font-script text-3xl text-primary sm:text-4xl">Hello, I'm</p>
        <h1 id="hero-title" className="mt-1 text-[clamp(2.9rem,7.4vw,5.6rem)] leading-[0.98]">
          {profile.firstNames} <em className="grad-text pr-2 font-medium">{profile.lastName}</em>
          <span className="sr-only"> — {profile.role}</span>
        </h1>

        <p className="mt-6 text-xl font-medium sm:text-2xl">
          <span className="text-muted-foreground">Ready to support your team in </span>
          <span className="sr-only">{profile.roles.join(", ")}</span>
          <Rotator words={profile.roles} />
        </p>

        <p className="mx-auto mt-6 max-w-xl text-[16.5px] text-muted-foreground lg:mx-0">{profile.intro}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <Magnetic>
            <a href="#contact" className="btn-primary">
              <Mail width={18} height={18} /> Hire me
            </a>
          </Magnetic>
          <Magnetic>
            <button type="button" onClick={openQuickView} className="btn-ghost">
              <Sparkle width={16} height={16} className="text-primary" /> 30-second summary
            </button>
          </Magnetic>
          <a href={profile.cv} download className="btn-ghost">
            <Download width={18} height={18} /> CV
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="LinkedIn profile"
            className="grid h-12 w-12 place-items-center rounded-full border border-foreground/15 bg-card/60 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
          >
            <Linkedin />
          </a>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Pin width={16} height={16} className="text-primary" /> {profile.location}
        </p>
      </div>

      <Monogram />
    </div>
  </section>
);

export default Hero;

import { useEffect, useState, type MouseEvent } from "react";
import { links, navItems, profile } from "@/data/profile";
import { sparkleBurst } from "./fx";
import { ArrowUp, Check, Copy, Download, Linkedin, Mail } from "./icons";

/** Live local time in Dhaka. Rendered only after mount so the prerendered HTML stays stable. */
const DhakaTime = () => {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{now ?? "--:--"}</span>;
};

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const copy = async (e: MouseEvent) => {
    const { clientX, clientY } = e;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      sparkleBurst(clientX, clientY);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="relative isolate mt-10 overflow-hidden border-t border-border bg-secondary/40">
      <div className="wrap pt-14 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <a href="#top" className="font-script text-5xl leading-none text-primary">Jerin</a>
            <p className="mt-4 max-w-sm font-display text-[1.4rem] font-medium italic leading-snug sm:text-2xl">
              Thank you for stopping by. I'd love to hear from you.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a href={`mailto:${profile.email}`} className="uline break-all text-[15.5px] font-medium hover:text-primary">{profile.email}</a>
              <button
                type="button"
                onClick={copy}
                aria-label="Copy email address"
                className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-card hover:text-primary"
              >
                {copied ? <Check width={16} height={16} /> : <Copy width={15} height={15} />}
              </button>
              <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Navigate</p>
            <ul className="mt-5 space-y-2.5">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="uline text-[15.5px] hover:text-primary">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Connect</p>
            <ul className="mt-5 space-y-2.5 text-[15.5px]">
              <li><a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-2.5 hover:text-primary"><Mail width={17} height={17} className="transition-transform group-hover:-translate-y-0.5" /> <span className="uline">Email</span></a></li>
              <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer me" className="group inline-flex items-center gap-2.5 hover:text-primary"><Linkedin width={17} height={17} className="transition-transform group-hover:-translate-y-0.5" /> <span className="uline">LinkedIn</span></a></li>
              <li><a href={profile.cv} download className="group inline-flex items-center gap-2.5 hover:text-primary"><Download width={17} height={17} className="transition-transform group-hover:translate-y-0.5" /> <span className="uline">Download CV</span></a></li>
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card/70 px-3 py-1.5 text-[12.5px] text-muted-foreground sm:px-3.5 sm:text-[13px]">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              Dhaka · <DhakaTime /><span className="hidden sm:inline"> local time</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border py-7 text-center text-[13px] text-muted-foreground sm:mt-14 sm:flex-row sm:text-left sm:text-[13.5px]">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#top" className="group inline-flex items-center gap-2 hover:text-primary">
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-border transition-all group-hover:-translate-y-0.5 group-hover:border-primary/50">
              <ArrowUp width={15} height={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

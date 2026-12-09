import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import Section from "./Section";
import { Reveal, sparkleBurst } from "./fx";
import { openQuickView } from "./QuickView";
import { ArrowRight, Check, Copy, Send } from "./icons";
import { links, openTo, profile } from "@/data/profile";

const Contact = () => {
  const [toast, setToast] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const copy = async (e: MouseEvent) => {
    const { clientX, clientY } = e;
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast("Email address copied");
      sparkleBurst(clientX, clientY);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name.trim()}${company.trim() ? `, ${company.trim()}` : ""}`);
    const body = encodeURIComponent(`Hi Jerin,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}${company.trim() ? `\n${company.trim()}` : ""}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setToast("Opening your email app…");
  };

  const rows = [
    { k: "LinkedIn", v: "View profile", href: links.linkedin, external: true },
    { k: "CV", v: "Download PDF", href: profile.cv, download: true },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's"
      accent="connect"
      intro="Whether you have a role in mind or a question about my experience, I'd be glad to hear from you."
    >
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-24">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">Email</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="uline break-all font-display text-[clamp(1.7rem,3.6vw,2.6rem)] font-medium leading-tight hover:text-primary">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address"
              className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {toast === "Email address copied" ? <Check width={18} height={18} /> : <Copy width={16} height={16} />}
            </button>
          </div>

          <ul className="mt-10 sm:mt-12">
            {rows.map((r) => (
              <li key={r.k} className="border-t border-border">
                <a
                  href={r.href}
                  {...(r.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer me" })}
                  className="group grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4 py-4 transition-colors hover:text-primary sm:grid-cols-[110px_minmax(0,1fr)_auto]"
                >
                  <span className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">{r.k}</span>
                  <span className="text-[16.5px]">{r.v}</span>
                  <ArrowRight width={18} height={18} className="-translate-x-1 opacity-50 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </a>
              </li>
            ))}
            <li className="border-t border-border">
              <button
                type="button"
                onClick={openQuickView}
                className="group grid w-full grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4 py-4 text-left sm:grid-cols-[110px_minmax(0,1fr)_auto] transition-colors hover:text-primary"
              >
                <span className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">Summary</span>
                <span className="text-[16.5px]">Profile at a glance</span>
                <ArrowRight width={18} height={18} className="-translate-x-1 opacity-50 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </button>
            </li>
            <li className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-y border-border py-4 sm:grid-cols-[110px_minmax(0,1fr)]">
              <span className="pt-0.5 text-[12px] uppercase tracking-[0.16em] text-muted-foreground">Interests</span>
              <span className="text-[15.5px] leading-relaxed text-foreground/85">{openTo.join(" · ")}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={send} className="space-y-7">
            <p className="font-display text-[1.7rem] font-semibold">Send a message</p>
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">Name</label>
                <input id="c-name" className="line-field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="c-company" className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">Company <span className="normal-case tracking-normal">(optional)</span></label>
                <input id="c-company" className="line-field" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" autoComplete="organization" />
              </div>
            </div>
            <div>
              <label htmlFor="c-msg" className="text-[12px] uppercase tracking-[0.16em] text-muted-foreground">Message</label>
              <textarea id="c-msg" className="line-field min-h-[120px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can I help?" required />
            </div>
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-center text-xs text-muted-foreground sm:text-left">Opens your email app with the message ready to send.</p>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                <Send width={17} height={17} /> Send message
              </button>
            </div>
          </form>
        </Reveal>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 animate-toast rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-soft">
          {toast}
        </div>
      )}
    </Section>
  );
};

export default Contact;

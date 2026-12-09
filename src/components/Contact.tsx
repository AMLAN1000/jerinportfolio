import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import Section from "./Section";
import { Magnetic, Reveal, sparkleBurst } from "./fx";
import { openQuickView } from "./QuickView";
import { Check, Copy, Download, Linkedin, Mail, Send, Sparkle } from "./icons";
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
    const r = e.currentTarget.querySelector("button[type=submit]")!.getBoundingClientRect();
    sparkleBurst(r.left + r.width / 2, r.top + r.height / 2);
    const subject = encodeURIComponent(`Job opportunity${company.trim() ? ` at ${company.trim()}` : ""}`);
    const body = encodeURIComponent(`Hi Jerin,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}${company.trim() ? `\n${company.trim()}` : ""}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setToast("Opening your email app…");
  };

  return (
    <Section
      id="contact"
      eyebrow="Hiring?"
      title="Looking for a"
      accent="client-facing hire?"
      intro="I'm actively looking for a full-time role in customer relations, client service or coordination, in Dhaka or remote. I'd be glad to talk about how I can support your team."
    >
      <Reveal className="relative mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-br from-primary/40 via-accent/30 to-primary/20 p-px shadow-soft">
        <div className="grid gap-10 rounded-[calc(2rem-1px)] bg-card/95 p-7 backdrop-blur sm:p-10 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl">Roles I'm open to</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {openTo.map((r) => (
                <li key={r} className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-secondary/70 px-3.5 py-1.5 text-[14px]">
                  <Sparkle width={11} height={11} className="text-primary" /> {r}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm font-medium">Email me directly</p>
            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-border bg-background/60 p-2 pl-4">
              <Mail className="shrink-0 text-primary" />
              <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate font-medium hover:text-primary">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                aria-label="Copy email address"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary transition-transform hover:scale-105"
              >
                {toast === "Email address copied" ? <Check /> : <Copy width={18} height={18} />}
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <a href={profile.cv} download className="btn-ghost !px-4"><Download width={18} height={18} /> CV</a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer me" className="btn-ghost !px-4"><Linkedin width={18} height={18} /> LinkedIn</a>
              <button type="button" onClick={openQuickView} className="btn-ghost !px-4"><Sparkle width={15} height={15} className="text-primary" /> Summary</button>
            </div>
          </div>

          <form onSubmit={send} className="space-y-4">
            <h3 className="text-3xl">Send a job opportunity</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">Your name</label>
                <input id="c-name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="c-company" className="mb-1.5 block text-sm font-medium">Company</label>
                <input id="c-company" className="field" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" autoComplete="organization" />
              </div>
            </div>
            <div>
              <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium">About the role</label>
              <textarea id="c-msg" className="field min-h-[130px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Position, location and next steps…" required />
            </div>
            <Magnetic className="w-full">
              <button type="submit" className="btn-primary w-full">
                <Send width={18} height={18} /> Send message
              </button>
            </Magnetic>
            <p className="text-center text-xs text-muted-foreground">Opens your email app with the message ready to send.</p>
          </form>
        </div>
      </Reveal>

      {toast && (
        <div role="status" className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 animate-toast rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-soft">
          {toast}
        </div>
      )}
    </Section>
  );
};

export default Contact;

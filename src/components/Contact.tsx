import { useState } from "react";
import Section from "./Section";
import { links, profile } from "@/data/profile";

const rows = [
  { k: "LinkedIn", v: "Jannatul Ferdous Jerin", href: links.linkedin },
  { k: "CV", v: "Download PDF", href: profile.cv, download: true },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section id="contact" num="05" label="Contact" title="Let's work together.">
      <p className="max-w-xl text-lg text-foreground/85">
        I'm open to customer relations, client support and coordination roles. Send me a message and I'll get back to you promptly.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 block break-all font-display text-[clamp(1.9rem,6vw,4.5rem)] leading-tight underline decoration-[1.5px] decoration-foreground/25 underline-offset-[10px] transition-colors hover:text-primary hover:decoration-primary"
      >
        {profile.email}
      </a>
      <button type="button" onClick={copy} className="label mt-4 hover:text-primary" aria-live="polite">
        {copied ? "Copied ✓" : "Copy address"}
      </button>

      <ul className="mt-16 border-t border-border">
        {rows.map((r) => (
          <li key={r.k} className="border-b border-border">
            <a
              href={r.href}
              {...(r.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer me" })}
              className="group grid items-baseline gap-1 py-4 transition-colors hover:text-primary sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-10"
            >
              <span className="label">{r.k}</span>
              <span className="text-lg">
                {r.v}{" "}
                <span className="inline-block text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Contact;

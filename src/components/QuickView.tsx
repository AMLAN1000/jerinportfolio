import { useEffect, useRef, useState } from "react";
import { links, openTo, profile, quickView } from "@/data/profile";
import { Download, Linkedin, Mail, Sparkle } from "./icons";

const EVENT = "open-quick-view";
/** Open the recruiter quick view from any button on the page. */
export const openQuickView = () => window.dispatchEvent(new Event(EVENT));

/** "Recruiter quick view": a dialog that sums up the CV in about 30 seconds. */
const QuickView = () => {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const onClose = () => setOpen(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(EVENT, show);
    return () => window.removeEventListener(EVENT, show);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="qv-title"
      className="qv m-auto w-[min(94vw,640px)] rounded-[2rem] border border-border bg-card p-0 text-foreground shadow-soft backdrop:bg-foreground/30 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[85vh] overflow-y-auto p-7 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow"><Sparkle width={12} height={12} /> Recruiter quick view</p>
            <h2 id="qv-title" className="mt-4 text-3xl sm:text-4xl">
              {profile.name}
            </h2>
            <p className="text-primary">{profile.role} · {profile.location}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-xl leading-none hover:text-primary">
            ×
          </button>
        </div>

        <dl className="mt-6 divide-y divide-border rounded-2xl border border-border">
          {quickView.map((q) => (
            <div key={q.k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-4">
              <dt className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted-foreground sm:pt-0.5">{q.k}</dt>
              <dd className="text-[15px]">{q.v}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-sm font-medium">Open to roles such as</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {openTo.map((r) => (
            <li key={r} className="rounded-full bg-secondary px-3 py-1 text-[13px] text-secondary-foreground">{r}</li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Interview invitation")}`} className="btn-primary"><Mail width={18} height={18} /> Invite to interview</a>
          <a href={profile.cv} download className="btn-ghost"><Download width={18} height={18} /> Full CV</a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer me" className="btn-ghost"><Linkedin width={18} height={18} /> LinkedIn</a>
        </div>
      </div>
    </dialog>
  );
};

export default QuickView;

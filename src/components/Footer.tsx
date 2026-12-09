import { links, navItems, profile } from "@/data/profile";
import { Heart, Linkedin, Mail } from "./icons";

const Footer = () => (
  <footer className="relative mt-8 border-t border-border/70 py-12">
    <div className="wrap flex flex-col items-center gap-6 text-center">
      <a href="#top" className="font-script text-5xl text-primary">Jerin</a>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {navItems.map((n) => (
            <li key={n.href}><a href={n.href} className="hover:text-primary">{n.label}</a></li>
          ))}
        </ul>
      </nav>
      <div className="flex gap-3">
        <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:border-primary/50 hover:text-primary"><Mail width={18} height={18} /></a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer me" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:border-primary/50 hover:text-primary"><Linkedin width={18} height={18} /></a>
      </div>
      <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
        © {new Date().getFullYear()} {profile.name} · Made with <Heart width={14} height={14} className="text-primary" /> in Dhaka
      </p>
    </div>
  </footer>
);

export default Footer;

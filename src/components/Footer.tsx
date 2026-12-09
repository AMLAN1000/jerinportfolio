import { links, profile } from "@/data/profile";

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="wrap flex flex-col justify-between gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center">
      <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
      <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href={`mailto:${profile.email}`} className="ulink">Email</a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer me" className="ulink">LinkedIn</a>
        <a href="#top" className="ulink">Back to top ↑</a>
      </nav>
    </div>
  </footer>
);

export default Footer;

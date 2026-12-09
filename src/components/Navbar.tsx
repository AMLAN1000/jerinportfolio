import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { navItems, profile } from "@/data/profile";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 300) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && window.scrollY >= 300 && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.href.slice(1));
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const dark = mounted && resolvedTheme === "dark";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? "border-b border-border bg-background/90 backdrop-blur" : "border-b border-transparent"}`}>
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-[15px] font-medium tracking-tight">{profile.name}</a>

        <ul className="hidden items-center gap-7 text-sm lg:flex">
          {navItems.map((n) => {
            const on = active === n.href.slice(1);
            return (
              <li key={n.href}>
                <a href={n.href} aria-current={on ? "true" : undefined} className={`pb-1 transition-colors hover:text-primary ${on ? "border-b border-primary text-foreground" : "text-muted-foreground"}`}>
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 text-sm">
          <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className="text-muted-foreground transition-colors hover:text-primary">
            {dark ? "Light" : "Dark"}
          </button>
          <a href={profile.cv} download className="hidden rounded-md border border-foreground/25 px-3.5 py-1.5 font-medium transition-colors hover:border-foreground sm:inline-block">
            CV ↓
          </a>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" className="lg:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background lg:hidden">
          <ul className="wrap py-2">
            {[...navItems, { label: "Download CV", href: profile.cv }].map((n) => (
              <li key={n.href} className="border-b border-border last:border-0">
                <a href={n.href} onClick={() => setOpen(false)} className="block py-3.5 text-lg" {...(n.href.endsWith(".pdf") ? { download: true } : {})}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;

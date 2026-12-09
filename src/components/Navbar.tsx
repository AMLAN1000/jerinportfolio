import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { navItems, profile } from "@/data/profile";
import { Download, Moon, Sun } from "./icons";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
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
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border pl-5 pr-2 transition-all duration-500 ${
          scrolled || open ? "border-border/80 bg-background/80 shadow-soft backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="font-script text-[1.75rem] leading-none text-primary" aria-label={`${profile.name}, back to top`}>
          Jerin
        </a>

        <ul className="hidden items-center gap-1 text-[14px] lg:flex">
          {navItems.map((n) => {
            const on = active === n.href.slice(1);
            return (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={on ? "true" : undefined}
                  className={`rounded-full px-4 py-2 transition-colors ${on ? "bg-secondary text-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTheme(dark ? "light" : "dark")}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-all hover:rotate-12 hover:bg-secondary hover:text-primary"
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href={profile.cv} download className="btn-primary hidden !px-4 !py-2 !text-[14px] sm:inline-flex">
            <Download width={16} height={16} /> CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-secondary lg:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="card mx-auto mt-2 max-w-5xl p-2 lg:hidden">
          <ul>
            {navItems.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg hover:bg-secondary hover:text-primary">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cv} download onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg text-primary hover:bg-secondary">
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;

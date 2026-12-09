import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUp } from "./icons";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Run a callback once when the element scrolls into view. */
const useInView = <T extends HTMLElement>(onEnter: (el: T) => void, threshold = 0.15) => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          onEnter(el);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
};

/** Gentle fade/blur-in on scroll. */
export const Reveal = ({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) => {
  const ref = useInView<HTMLElement>((el) => el.classList.add("in"), 0.1);
  const Comp = Tag as "div";
  return (
    <Comp ref={ref as never} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` } as CSSProperties}>
      {children}
    </Comp>
  );
};

/** Card that tilts slightly toward the pointer. */
export const Tilt = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || reducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`group relative overflow-hidden transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), hsl(var(--primary) / 0.10), transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="relative">{children}</div>
    </div>
  );
};

/** Soft pink spotlight that follows the mouse (desktop only). */
export const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || reducedMotion()) return;
    const el = ref.current!;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-700"
      style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.09), transparent 60%)" }}
    />
  );
};

/** Thin gradient bar showing reading progress. */
export const ScrollProgress = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary via-accent to-primary"
    />
  );
};

export const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`no-print fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-1 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <ArrowUp />
    </a>
  );
};

/** Types out each word, pauses, deletes it, then moves to the next. */
export const Rotator = ({ words }: { words: readonly string[] }) => {
  const [i, setI] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return;
    const word = words[i];
    let t: number;
    if (!deleting && text === word) t = window.setTimeout(() => setDeleting(true), 2200);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((i + 1) % words.length);
      return;
    } else
      t = window.setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 40 : 75,
      );
    return () => window.clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span aria-hidden="true" className="whitespace-nowrap">
      <span className="grad-text">{text}</span>
      <span className="ml-0.5 inline-block w-[2px] animate-blink bg-primary align-[-0.1em]" style={{ height: "1em" }} />
    </span>
  );
};

/** Counts a number up from zero when it scrolls into view. */
export const CountUp = ({ value, decimals = 2 }: { value: number; decimals?: number }) => {
  const [n, setN] = useState(value);
  const ref = useInView<HTMLSpanElement>(() => {
    if (reducedMotion()) return;
    const start = performance.now();
    const dur = 1400;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    setN(0);
    requestAnimationFrame(step);
  }, 0.5);
  return <span ref={ref}>{n.toFixed(decimals)}</span>;
};

/** Wrapper that gently pulls its child toward the cursor. */
export const Magnetic = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || reducedMotion()) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <span ref={ref} onPointerMove={move} onPointerLeave={leave} className={`inline-flex transition-transform duration-300 ease-out ${className}`}>
      {children}
    </span>
  );
};

/** Little burst of sparkles from a point on screen — used to celebrate a click. */
export const sparkleBurst = (x: number, y: number) => {
  if (typeof document === "undefined" || reducedMotion()) return;
  const colors = ["hsl(var(--primary))", "hsl(var(--accent))", "#f9a8d4", "#fcd34d"];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    const d = 40 + Math.random() * 50;
    const size = 6 + Math.random() * 6;
    s.setAttribute("aria-hidden", "true");
    s.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size}px;z-index:90;pointer-events:none;background:${colors[i % colors.length]};clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);`;
    document.body.appendChild(s);
    s.animate(
      [
        { transform: "translate(-50%,-50%) scale(1) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(0.3) rotate(180deg)`, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.2,1)" },
    ).onfinish = () => s.remove();
  }
};

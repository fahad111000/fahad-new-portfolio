import { useEffect, useRef, useState } from "react";
import {
  profile,
  stats,
  heroBadges,
  heroOrbit,
  marquee,
  services,
  projects,
  skills,
  pipeline,
  devopsPoints,
  steps,
} from "./data";

/* ============================================================
   Global animation styles (kept here so no Tailwind config is needed)
   ============================================================ */

function Styles() {
  return (
    <style>{`
      html { scroll-behavior: smooth; }
      @keyframes fx-floaty { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-12px) } }
      @keyframes fx-marquee { to { transform: translateX(-50%) } }
      @keyframes fx-spin { to { transform: rotate(360deg) } }
      @keyframes fx-blob {
        0%,100% { transform: translate(0,0) scale(1) }
        33% { transform: translate(30px,-24px) scale(1.1) }
        66% { transform: translate(-22px,22px) scale(.95) }
      }
      @keyframes fx-grad { 0% { background-position: 0% 50% } 50% { background-position: 100% 50% } 100% { background-position: 0% 50% } }
      @keyframes fx-flow { to { background-position: -200% 0 } }
      @keyframes fx-blink { 50% { opacity: 0 } }
      @keyframes fx-pop { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
      @keyframes fx-ping { 75%,100% { transform: scale(2.2); opacity: 0 } }

      .fx-floaty { animation: fx-floaty 6s ease-in-out infinite; }
      .fx-floaty-2 { animation: fx-floaty 7.5s ease-in-out infinite; animation-delay: -2s; }
      .fx-floaty-3 { animation: fx-floaty 5.5s ease-in-out infinite; animation-delay: -3.5s; }
      .fx-marquee-track { animation: fx-marquee 38s linear infinite; }
      .fx-marquee:hover .fx-marquee-track { animation-play-state: paused; }
      .fx-spin { animation: fx-spin 14s linear infinite; }
      .fx-blob { animation: fx-blob 16s ease-in-out infinite; }
      .fx-blob-2 { animation: fx-blob 20s ease-in-out infinite reverse; }
      .fx-blink { animation: fx-blink 1s step-end infinite; }
      .fx-pop { animation: fx-pop .35s ease-out both; }
      .fx-ping { animation: fx-ping 1.6s cubic-bezier(0,0,.2,1) infinite; }

      .fx-grad-text {
        background: linear-gradient(90deg, #4f46e5, #0ea5e9, #8b5cf6, #4f46e5);
        background-size: 300% 100%;
        -webkit-background-clip: text; background-clip: text;
        color: transparent;
        animation: fx-grad 7s ease infinite;
      }
      .fx-grad-bg {
        background: linear-gradient(120deg, #4338ca, #4f46e5, #0284c7, #6d28d9, #4338ca);
        background-size: 300% 300%;
        animation: fx-grad 12s ease infinite;
      }
      .fx-flow-line {
        height: 2px;
        background: linear-gradient(90deg, transparent, #818cf8, #38bdf8, transparent);
        background-size: 200% 100%;
        animation: fx-flow 3s linear infinite;
      }
      .fx-marquee-mask {
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
        mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
      }

      /* mouse-follow spotlight on cards */
      .fx-spot { position: relative; }
      .fx-spot::before {
        content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
        opacity: 0; transition: opacity .3s;
        background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,.13), transparent 65%);
      }
      .fx-spot:hover::before { opacity: 1; }
      .fx-spot-dark::before {
        background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(129,140,248,.22), transparent 65%);
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { animation: none !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
      }
    `}</style>
  );
}

/* ============================================================
   Small helpers
   ============================================================ */

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        show ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* card with a soft glow that follows the mouse */
function Spot({ children, className = "", dark = false }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`fx-spot ${dark ? "fx-spot-dark" : ""} ${className}`}>
      {children}
    </div>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const tick = (now) => {
          const t = Math.min((now - start) / dur, 1);
          setN(Math.round(to * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function Typed({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!del && text === word) t = setTimeout(() => setDel(true), 1500);
    else if (del && text === "") {
      setDel(false);
      setI((x) => x + 1);
    } else {
      t = setTimeout(
        () => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        del ? 35 : 75
      );
    }
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return (
    <span className="fx-grad-text">
      {text}
      <span className="fx-blink ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-indigo-500 align-baseline" />
    </span>
  );
}

function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[400px] w-[400px] rounded-full bg-indigo-400/10 blur-3xl md:block"
    />
  );
}

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-0.5">
      <div className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-violet-500" style={{ width: `${p}%` }} />
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-700 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Icon name="up" className="h-5 w-5" />
    </a>
  );
}

/* ============================================================
   Icons
   ============================================================ */

function Icon({ name, className = "h-6 w-6" }) {
  const common = {
    className,
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const paths = {
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 13 9 5 9-5" />
      </>
    ),
    server: (
      <>
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <path d="M7 7h.01M7 17h.01" />
      </>
    ),
    code: <path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />,
    wrench: (
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" />
    ),
    phone: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    rocket: (
      <>
        <path d="M5 15c-1.5 1.2-2 4-2 6 2 0 4.8-.5 6-2" />
        <path d="M9 15 6 12c1-3 3-6 6-8 3-1.8 6-1.5 8-1.5 0 2 .3 5-1.5 8-2 3-5 5-8 6Z" />
        <circle cx="15" cy="9" r="1.5" />
      </>
    ),
    terminal: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m7 10 3 2-3 2M12 15h5" />
      </>
    ),
    cloud: <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 .5 9.5H7Z" />,
    cube: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
      </>
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    up: <path d="M12 19V5M6 11l6-6 6 6" />,
    external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
    github: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
    download: <path d="M12 4v11m0 0-4-4m4 4 4-4M4 20h16" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    check: <path d="m5 12 5 5 9-10" />,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
    </svg>
  );
}

/* real tech logo (devicon). If it fails to load, it simply hides. */
function Logo({ slug, className = "h-6 w-6" }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <img
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`}
      alt=""
      loading="lazy"
      onError={() => setOk(false)}
      className={className}
    />
  );
}

function TechChip({ item }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md hover:ring-indigo-200">
      {item.slug ? (
        <Logo slug={item.slug} className="h-4 w-4" />
      ) : item.icon ? (
        <Icon name={item.icon} className="h-4 w-4 text-indigo-500" />
      ) : null}
      {item.name}
    </span>
  );
}

const waLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
  "Hi Dev Fahad, I saw your portfolio and I'd like to discuss a project."
)}`;
const mailLink = `mailto:${profile.email}?subject=${encodeURIComponent("Project inquiry")}`;

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-600/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-100";

function SectionHeading({ eyebrow, title, text, dark = false }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p
        className={`mb-3 inline-block rounded-full px-3 py-1 text-5xl font-semibold uppercase tracking-widest ${
          dark ? "bg-white" : "bg-none text-indigo-600"
        }`}
      >
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-extrabold tracking-tight sm:text-xl ${dark ? "text-white" : "text-slate-900"}`}>
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" />
      {text && <p className={`mt-4 ${dark ? "text-slate-400" : "text-slate-500"}`}>{text}</p>}
    </Reveal>
  );
}

/* ============================================================
   Sections
   ============================================================ */

const navItems = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["DevOps", "#devops"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open ? "border-b border-slate-100 bg-white/80 shadow-sm backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-600 to-sky-500 text-xs font-bold text-white shadow-md shadow-indigo-500/30">
            {profile.initials}
          </span>
          {profile.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="group relative text-sm font-medium text-slate-600 transition hover:text-indigo-600">
                {label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded bg-indigo-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a href={waLink} target="_blank" rel="noreferrer" className={`${btnPrimary} hidden !px-5 !py-2.5 md:inline-flex`}>
          Hire Me
        </a>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-slate-700 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-5 pb-5 md:hidden">
          <ul className="flex flex-col py-2">
            {navItems.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 font-medium text-slate-700 hover:bg-slate-50"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={waLink} target="_blank" rel="noreferrer" className={`${btnPrimary} w-full`}>
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}

const orbitPos = [
  "-left-5 top-8 fx-floaty",
  "-right-5 top-24 fx-floaty-2",
  "-left-3 bottom-28 fx-floaty-3",
  "-right-3 bottom-8 fx-floaty",
];

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at top, black 30%, transparent 75%)",
        }}
      />
      {/* moving glows */}
      <div className="fx-blob pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-indigo-200/60 blur-3xl" />
      <div className="fx-blob-2 pointer-events-none absolute -left-24 top-60 h-80 w-80 rounded-full bg-sky-200/60 blur-3xl" />
      <div className="fx-blob pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-20">
        <div>
          <p className="fx-pop inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur">
            <Icon name="terminal" className="h-3.5 w-3.5" /> Full-stack &amp; DevOps
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="fx-grad-text">{profile.name}</span>
          </h1>
          <p className="mt-3 min-h-[2.5rem] text-2xl font-bold text-slate-800 sm:text-3xl">
            <Typed words={profile.roles} />
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink} target="_blank" rel="noreferrer" className={btnPrimary}>
              <WhatsAppIcon /> Let's talk on WhatsApp
            </a>
            <a href="#projects" className={btnSecondary}>
              View my work <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 rounded-2xl border border-slate-100 bg-white/70 p-4 shadow-sm backdrop-blur">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xl font-extrabold leading-tight text-slate-900 sm:text-2xl">
                  {s.text ? s.text : <CountUp to={s.to} suffix={s.suffix} />}
                </dt>
                <dd className="mt-1 text-xs text-slate-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          {/* rotating gradient ring */}
          <div className="absolute -inset-1.5 overflow-hidden rounded-[2.2rem]">
            <div
              className="fx-spin absolute left-1/2 top-1/2 h-[160%] w-[160%] -translate-x-1/2 -translate-y-1/2"
              style={{ background: "conic-gradient(from 0deg, #6366f1, #38bdf8, #a78bfa, #6366f1)" }}
            />
          </div>
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-indigo-200/50 to-sky-200/50 blur-2xl" />
          <div className="relative rounded-[2rem] border border-white bg-white p-6 shadow-xl shadow-slate-200/60">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} className="aspect-square w-full rounded-2xl object-cover" />
            ) : (
              <div className="grid aspect-square w-full place-items-center rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50">
                <span className="text-7xl font-extrabold text-indigo-600/80">{profile.initials}</span>
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              {heroBadges.map((t) => (
                <span key={t} className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-100">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* floating logo bubbles */}
          {heroOrbit.map((slug, i) => (
            <div
              key={slug}
              className={`absolute hidden rounded-2xl border border-slate-100 bg-white p-2.5 shadow-lg shadow-slate-300/40 sm:block ${orbitPos[i]}`}
            >
              <Logo slug={slug} className="h-7 w-7" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechMarquee() {
  const list = [...marquee, ...marquee];
  return (
    <section className="fx-marquee border-y border-slate-100 bg-white/70 py-6 backdrop-blur">
      <div className="fx-marquee-mask overflow-hidden">
        <div className="fx-marquee-track flex w-max items-center gap-12 pr-12">
          {list.map((t, i) => (
            <div
              key={`${t.slug}-${i}`}
              className="flex items-center gap-3 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
            >
              <Logo slug={t.slug} className="h-8 w-8" />
              <span className="text-sm font-semibold text-slate-600">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section  id="about" className="bg-slate-60/70 py-20">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading eyebrow="About me" title="Developer who cares about your result" />
        <Reveal className="space-y-4 text-center text-base leading-relaxed text-slate-600 sm:text-lg">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal className="mt-8 flex flex-wrap justify-center gap-3" delay={120}>
          {["Clean code", "Mobile-first", "Automated delivery", "Clear communication", "Reliable uptime"].map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Icon name="check" className="h-4 w-4 text-emerald-500" /> {t}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
        
          eyebrow="Services"
          title="What I can build for you"
          text="From the first line of code to a pipeline that ships it, simple and reliable."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 80}>
              <Spot className="group h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-100/60">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon name={s.icon} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-lm leading-relaxed text-slate-500">{s.text}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectImage({ p }) {
  if (p.image) {
    return (
      <div className="overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-105"
        />
      </div>
    );
  }
  return (
    <div className={`aspect-[16/10] w-full bg-gradient-to-br ${p.accent} p-5`}>
      <div className="h-full overflow-hidden rounded-xl bg-white/80 shadow-md ring-1 ring-black/5 transition duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-red-300" />
          <span className="h-2 w-2 rounded-full bg-amber-300" />
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
        </div>
        <div className="space-y-2 p-4">
          <div className="h-3 w-1/2 rounded bg-slate-200" />
          <div className="h-2 w-5/6 rounded bg-slate-100" />
          <div className="h-2 w-2/3 rounded bg-slate-100" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="h-10 rounded bg-slate-100" />
            <div className="h-10 rounded bg-slate-100" />
            <div className="h-10 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="bg-slate-50/70 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          title="Projects I've built"
          eyebrow="Portfolio"
          text="Real projects, from a client website to full-stack applications."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-300/50">
                <ProjectImage p={p} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">{p.type}</p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">{p.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                        {t}
                      </span>
                    ))}
                  </div>
                  {(p.live || p.github) && (
                    <div className="mt-5 flex gap-4">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                          Live demo <Icon name="external" className="h-4 w-4" />
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
                        >
                          <Icon name="github" className="h-4 w-4" /> Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* terminal that types itself out and loops */
const termLines = [
  { t: "cmd", text: "git push origin main" },
  { t: "step", label: "jenkins", text: "pipeline #42 triggered" },
  { t: "step", label: "docker", text: "image built and pushed" },
  { t: "step", label: "terraform", text: "apply complete, infra ready" },
  { t: "step", label: "kubectl", text: "rollout done, 3/3 pods running" },
  { t: "ok", text: "Production is live" },
];

function Terminal() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => setCount((c) => (c > termLines.length + 3 ? 0 : c + 1)), 750);
    return () => clearInterval(id);
  }, [started]);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl bg-slate-900 shadow-2xl shadow-indigo-950/50 ring-1 ring-white/10"
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs text-slate-500">deploy.sh</span>
      </div>
      <div className="min-h-[232px] p-5 font-mono text-[13px] leading-7 text-slate-300">
        <p className="text-slate-500"># push to GitHub, the rest is automatic</p>
        {termLines.slice(0, count).map((l, i) => (
          <p key={i} className="fx-pop">
            {l.t === "cmd" && (
              <>
                <span className="text-emerald-400">$</span> {l.text}
              </>
            )}
            {l.t === "step" && (
              <>
                <span className="text-sky-300">▸ {l.label.padEnd(9, "\u00a0")}</span> {l.text}{" "}
                <span className="text-emerald-400">✓</span>
              </>
            )}
            {l.t === "ok" && <span className="font-semibold text-emerald-400">✔ {l.text}</span>}
          </p>
        ))}
        {started && count < termLines.length && <span className="fx-blink inline-block h-4 w-2 bg-slate-400 align-middle" />}
      </div>
    </div>
  );
}

function DevOps() {
  return (
    <section id="devops" className="relative overflow-hidden bg-slate-950 py-24">
      {/* background decoration */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
      <div className="fx-blob pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-indigo-600/25 blur-3xl" />
      <div className="fx-blob-2 pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          dark
          eyebrow="DevOps"
          title="From commit to production, automated"
          text="I don't stop at the code. I build the pipeline, the containers and the infrastructure that keep your product shipping."
        />

        {/* pipeline */}
        <div className="relative">
          <div className="fx-flow-line pointer-events-none absolute left-[8%] right-[8%] top-[2.1rem] hidden lg:block" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {pipeline.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <Spot
                  dark
                  className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-indigo-400/40 hover:bg-white/[0.07]"
                >
                  <div className="relative mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-white shadow-lg shadow-indigo-500/20 transition duration-300 group-hover:scale-110">
                    <Logo slug={s.slug} className="h-7 w-7" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-300">Step {i + 1}</p>
                  <h3 className="mt-1 font-bold text-white">{s.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{s.text}</p>
                </Spot>
              </Reveal>
            ))}
          </div>
        </div>

        {/* points + terminal */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <ul className="space-y-4">
              {devopsPoints.map((t) => (
                <li key={t} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <a href={waLink} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-8`}>
              Automate my deployment <Icon name="arrow" className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={120}>
            <Terminal />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Skills" title="Tools I work with" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 80}>
              <Spot className="h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60">
                <h3 className="mb-4 text-lg font-bold text-slate-900">{g.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <TechChip key={it.name} item={it} />
                  ))}
                </div>
              </Spot>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-slate-50/70 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="How I work" title="Simple, clear process" text="You always know what's happening with your project." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <Spot className="h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-indigo-600 to-sky-500 text-sm font-bold text-white shadow-md shadow-indigo-500/30">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.text}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <div className="fx-grad-bg relative overflow-hidden rounded-3xl px-6 py-14 text-center shadow-xl shadow-indigo-600/25 sm:px-12">
            <div className="fx-blob pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div className="fx-blob-2 pointer-events-none absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-white/10" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Let's build and ship your project</h2>
              <p className="mx-auto mt-4 max-w-xl text-indigo-100">
                Tell me about your idea. I work remotely with clients worldwide and will suggest the simplest way to build it and put it live.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:-translate-y-0.5 hover:bg-indigo-50 hover:shadow-lg sm:w-auto"
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
                <a
                  href={mailLink}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
                >
                  <Icon name="mail" className="h-5 w-5" /> Email me
                </a>
                {profile.fiverr && (
                  <a
                    href={profile.fiverr}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
                  >
                    Hire on Fiverr <Icon name="external" className="h-4 w-4" />
                  </a>
                )}
                {profile.cv && (
                  <a
                    href={profile.cv}
                    download
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
                  >
                    <Icon name="download" className="h-5 w-5" /> Download CV
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-100 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-indigo-600">
              <Icon name="github" className="h-4 w-4" /> GitHub
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-600">
              LinkedIn
            </a>
          )}
          <a href={mailLink} className="hover:text-indigo-600">
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   App
   ============================================================ */

export default function App() {
  return (
    <>
      <Styles />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Services />
        <Projects />
        <DevOps />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

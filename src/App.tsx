import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { Cursor, DawlaChat, NeuralBg, Palette, Spot, fine, calm, useMagnet, useSmooth } from "./fx";
import { PROFILE, NAV, ROLES, SKILLS, LANGUAGES, PROJECTS, DAWLA, EDUCATION, SERVICES, ACTIVITIES, type Project } from "./data";

/* ---------- small helpers ---------- */
const ICONS: Record<string, string> = {
  github: "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z",
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.83v1.57h.06c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.78 2.66 4.78 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z",
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.4 7 4 8.6l8 5.4 8-5.4-.4-1.6-7.6 5.2Z",
  sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5h1v3h-1V2Zm0 17h1v3h-1v-3ZM2 12h3v1H2v-1Zm17 0h3v1h-3v-1ZM4.9 4.2l.7-.7 2.1 2.1-.7.7-2.1-2.1Zm12.4 12.4.7-.7 2.1 2.1-.7.7-2.1-2.1ZM4.9 19.8l2.1-2.1.7.7-2.1 2.1-.7-.7ZM16.3 7.4l2.1-2.1.7.7-2.1 2.1-.7-.7Z",
  moon: "M21 14.5A9 9 0 0 1 9.5 3 9 9 0 1 0 21 14.5Z",
};
const Icon = ({ n }: { n: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={ICONS[n]} /></svg>
);
const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
);
function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, ease: "easeOut" }}>{children}</motion.div>
  );
}
const Section = ({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) => (
  <section id={id} className="section" aria-labelledby={`${id}-t`}>
    <div className="wrap">
      <Reveal><h2 id={`${id}-t`}>{title}</h2>{lead && <p className="lead">{lead}</p>}</Reveal>
      {children}
    </div>
  </section>
);

/* ---------- navbar ---------- */
function Nav({ theme, toggle, onPalette }: { theme: string; toggle: () => void; onPalette: () => void }) {
  const [open, setOpen] = useState(false);
  const go = () => setOpen(false);
  return (
    <header className="nav glass">
      <a href="#home" className="logo" aria-label="Home">MB.</a>
      <nav className={open ? "links open" : "links"} aria-label="Main">
        {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={go}>{n}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="kbd" onClick={onPalette} aria-label="Open command palette">Ctrl K</button>
        <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          <Icon n={theme === "dark" ? "sun" : "moon"} />
        </button>
        <a href="#contact" className="btn btn-sm">Contact me</a>
        <button className="icon-btn burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */
const GREET = [{ t: "Hello, I\u2019m Bouchair Mouad Nacerellah.", d: "ltr" }, { t: "Bonjour, je suis Bouchair Mouad Nacerellah.", d: "ltr" }, { t: "\u0645\u0631\u062d\u0628\u0627 \u0627\u0646\u0627 \u0628\u0648\u0634\u0639\u064a\u0631 \u0645\u0639\u0627\u0630 \u0646\u0635\u0631 \u0627\u0644\u0644\u0647", d: "rtl" }];
const LINES = [{ w: ["Building"], hue: false }, { w: ["Intelligent", "Digital", "Experiences."], hue: true }];
function Title() {
  const rm = useReducedMotion(); let k = 0;
  return (
    <h1 aria-label="Building Intelligent Digital Experiences.">
      {LINES.map((l, li) => (
        <span key={li} className="tline" aria-hidden="true">
          {l.w.map((w, wi) => (
            <span key={wi} className="tword">
              {[...w].map((ch) => { const i = k++; return (
                <motion.span key={i} className={l.hue ? "ch hue" : "ch"} style={{ "--i": i } as CSSProperties}
                  initial={rm ? false : { y: "110%", opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.03, ease: [0.2, 0.7, 0.2, 1] }}>{ch}</motion.span>); })}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
function Greeting() {
  const [g, setG] = useState(0);
  useEffect(() => { const t = setInterval(() => setG((x) => (x + 1) % GREET.length), 2800); return () => clearInterval(t); }, []);
  return (
    <p className="hi" aria-label="Hello, I am Bouchair Mouad Nacerellah.">
      <AnimatePresence mode="wait">
        <motion.span key={g} dir={GREET[g].d} className={GREET[g].d === "rtl" ? "ar" : ""} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>{GREET[g].t}</motion.span>
      </AnimatePresence>
    </p>
  );
}
function Hero() {
  const [r, setR] = useState(0);
  useEffect(() => { const t = setInterval(() => setR((x) => (x + 1) % ROLES.length), 2600); return () => clearInterval(t); }, []);
  const rise = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: "easeOut" as const } });
  return (
    <section id="home" className="hero" onPointerMove={(e) => { if (e.pointerType === "mouse") e.currentTarget.style.setProperty("--hx", String(Math.round((e.clientX / innerWidth) * 50))); }}>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <NeuralBg />
      <div className="wrap hero-grid">
        <div>
          <motion.div className="who" {...rise(0.05)}>
            <img className="avatar" src={PROFILE.photo} alt={`Portrait of ${PROFILE.fullName}`} width={64} height={64} />
            <div><Greeting /><p className="role"><span className="dot" />{ROLES[r]}</p></div>
          </motion.div>
          <Title />
          <motion.p className="sub" {...rise(0.9)}>Computer Science Engineering student specializing in Artificial Intelligence, passionate about building innovative applications, intelligent systems and impactful digital solutions.</motion.p>
          <motion.div className="cta" {...rise(1.0)}>
            <a className="btn" href="#projects">Explore my projects</a>
            <a className="btn ghost" href="#contact">Contact me</a>
            <a className="btn ghost" href={PROFILE.cv} download>Download CV</a>
            <Ext className="icon-btn" href={PROFILE.linkedin}><Icon n="linkedin" /><span className="sr">LinkedIn</span></Ext>
            <Ext className="icon-btn" href={PROFILE.github}><Icon n="github" /><span className="sr">GitHub</span></Ext>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}><DawlaChat /></motion.div>
      </div>
      <p className="wrap motto">I donâ€™t just study technology. I build solutions with it.</p>
    </section>
  );
}

/* ---------- about + skills ---------- */
function About() {
  return (
    <Section id="about" title="Curiosity, translated into code.">
      <Reveal className="about-grid">
        <div className="prose">
          <p>Iâ€™m {PROFILE.fullName}, a third-year Computer Science Engineering student specializing in Artificial Intelligence at the University of Badji Mokhtar in Annaba. Iâ€™m drawn to the space where thoughtful software engineering meets intelligent systems.</p>
          <p>I build full-stack, AI-powered applications that solve real student problems, not just classroom exercises. FAHAMNI brings learning and intelligent assistance together; FindUni helps students report lost or found objects on campus and get them back to their owners. PERSONA explores human behavior, self-discovery and personal growth through AI-powered experiences. Iâ€™m still learning, experimenting and turning curiosity into useful software.</p>
        </div>
        <div><figure className="portrait"><div className="ring" aria-hidden="true" /><img src={PROFILE.photo} alt={`Portrait of ${PROFILE.fullName}`} width={420} height={420} loading="lazy" /><figcaption className="glass">{PROFILE.location}</figcaption></figure>
        <ul className="pills">{["AI-powered products", "Full-stack development", "Problem solving"].map((t) => <li key={t} className="glass">{t}</li>)}<li className="glass lang">{LANGUAGES}</li></ul></div>
      </Reveal>
    </Section>
  );
}
function Skills() {
  const cats = Object.keys(SKILLS);
  const [active, setActive] = useState(cats[0]);
  return (
    <Section id="skills" title="The tools behind the ideas." lead="Pick a category.">
      <Reveal className="skills glass">
        <div className="tabs" role="tablist" aria-label="Skill categories">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={active === c} className={active === c ? "tab on" : "tab"} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>
        <div className="chips" role="tabpanel" key={active}>
          {SKILLS[active].map((s, i) => (
            <motion.span key={s} className="chip" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>{s}</motion.span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- projects ---------- */
function Mock({ p }: { p: Project }) {
  if (p.image) return <img className="shot" src={p.image} alt={`${p.name} interface`} width={p.imageSize?.[0]} height={p.imageSize?.[1]} loading="lazy" decoding="async" />;
  return (
    <div className="browser" aria-hidden="true">
      <div className="bar"><i /><i /><i /><span>{p.live.replace("https://", "")}</span></div>
      {p.id === "fahamni" ? (
        <div className="m-fah">
          <div className="side"><b>FAHAMNI</b><u /><u /><u /><u /></div>
          <div className="chat">
            <div className="msg me">Explain this exercise step by step</div>
            <div className="msg ai"><b>DAWLA AI</b>Letâ€™s start with what the question asksâ€¦</div>
            <div className="msg me">Summarize chapter 3 (PDF)</div>
            <div className="input" />
          </div>
        </div>
      ) : p.id === "persona" ? (
        <div className="m-persona">
          <div className="mp-top"><span>PERSONA</span><small>SELF DISCOVERY PLATFORM</small></div>
          <div className="mp-orbit"><i /><i /><b>YOU</b></div>
          <h4>Understand yourself.</h4>
          <p>Explore your mind. Discover new perspectives.</p>
          <div className="mp-cards">
            <span>AI Companion</span>
            <span>Human Lab</span>
            <span>Learning</span>
          </div>
        </div>
      ) : (
        <div className="m-find">
          <h4>Find the right specialization</h4>
          <div className="seg"><span className="on">Profile</span><span>Interests</span><span>Results</span></div>
          <div className="items">{["Suggestion 1", "Suggestion 2", "Suggestion 3"].map((x) => <div key={x}><u />{x}</div>)}</div>
        </div>
      )}
      {!p.image && <small className="tag">Illustrative interface</small>}
    </div>
  );
}
function ProjectCard({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <Reveal>
      <Spot className={`project glass ${p.id} ${flip ? "flip" : ""}`}>
        <div className="p-visual"><Mock p={p} /></div>
        <div className="p-body">
          <div className={`p-head ${p.id === "persona" ? "p-head-persona" : ""}`}><img src={p.logo} alt={`${p.name} logo`} width={64} height={64} /><h3>{p.name}</h3></div>
          <p className="tagline">{p.tagline}</p>
          <p>{p.description}</p>
          {p.id === "fahamni" && (
            <div className="dawla"><b>Powered by DAWLA AI</b><p>{DAWLA}</p></div>
          )}
          <ul className="feat">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <ul className="chips sm" aria-label="Technologies">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          <div className="cta">
            <Ext className="btn" href={p.live}>Live demo</Ext>
            {p.repo ? <Ext className="btn ghost" href={p.repo}>GitHub</Ext> : <span className="btn ghost disabled" aria-disabled="true">Source coming soon</span>}
          </div>
        </div>
      </Spot>
    </Reveal>
  );
}
const Projects = () => (
  <Section id="projects" title="Built to make a difference.">
    <div className="stack">{PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} flip={i % 2 === 1} />)}</div>
  </Section>
);

/* ---------- education, services, experience ---------- */
const Education = () => (
  <Section id="education" title="A foundation. A direction.">
    <ol className="timeline">
      {EDUCATION.map((e) => (
        <Reveal key={e.title}><li className={e.current ? "tl current" : "tl"}><h3>{e.title}{e.current && <em> Â· current</em>}</h3><p>{e.meta}</p></li></Reveal>
      ))}
    </ol>
  </Section>
);
const Cards = ({ items }: { items: { title: string; text: string }[] }) => (
  <div className="cards">{items.map((c) => (
    <Reveal key={c.title}><Spot tilt className="card glass"><h3>{c.title}</h3><p>{c.text}</p></Spot></Reveal>
  ))}</div>
);
const Experience = () => (
  <>
    <Section id="what" title="Thoughtful software. Useful intelligence."><Cards items={SERVICES} /></Section>
    <Section id="experience" title="Experience beyond the lecture hall."><Cards items={ACTIVITIES} /></Section>
  </>
);

/* ---------- contact ---------- */
function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");
  const formId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim(), email = String(f.get("email") || "").trim(), message = String(f.get("message") || "").trim();
    if (!name || !email || !message) return setErr("Fill in your name, email and message.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
    setErr("");
    if (!formId) { // no service configured: open the visitor's mail app
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent("Portfolio message from " + name)}&body=${encodeURIComponent(message + "\n\n" + name + " (" + email + ")")}`;
      return;
    }
    setStatus("sending");
    try {
      const r = await fetch(`https://formspree.io/f/${formId}`, { method: "POST", headers: { Accept: "application/json" }, body: f });
      setStatus(r.ok ? "ok" : "error");
      if (r.ok) e.currentTarget.reset();
    } catch { setStatus("error"); }
  }
  return (
    <Section id="contact" title="Letâ€™s build something great together." lead="Have an idea? Letâ€™s build something amazing together. Open to internships, collaborations and interesting projects.">
      <Reveal className="contact-grid">
        <div className="reach">
          <p className="muted">{PROFILE.location}</p>
          <a className="reach-link glass" href={`mailto:${PROFILE.email}`}><Icon n="mail" />{PROFILE.email}</a>
          <a className="reach-link glass" href={PROFILE.cv} download><Icon n="mail" />Download my CV (PDF)</a>
          <Ext className="reach-link glass" href={PROFILE.linkedin}><Icon n="linkedin" />Connect on LinkedIn</Ext>
          <Ext className="reach-link glass" href={PROFILE.github}><Icon n="github" />Explore my GitHub</Ext>
        </div>
        <form className="form glass" onSubmit={submit} noValidate>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <button className="btn" disabled={status === "sending"}>{status === "sending" ? "Sendingâ€¦" : "Send message"}</button>
          <p className="status" role="status" aria-live="polite">
            {err || (status === "ok" && "Message sent. Thank you!") || (status === "error" && `Couldnâ€™t send. Email me at ${PROFILE.email} instead.`)}
          </p>
        </form>
      </Reveal>
    </Section>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; } });
  const [pal, setPal] = useState(false);
  useSmooth(); useMagnet();
  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const bar = fine() ? spring : scrollYProgress; // phones: no spring, less work while scrolling
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPal((p) => !p); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => { // subtle cursor glow (desktop only); moves one element, no page-wide style recalculation
    if (!fine() || calm()) return;
    const el = glow.current; if (!el) return;
    let raf = 0, x = 0, y = 0;
    const paint = () => { raf = 0; el.style.transform = `translate(${x - 260}px,${y - 260}px)`; };
    const m = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(paint); };
    addEventListener("pointermove", m);
    return () => { removeEventListener("pointermove", m); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <a href="#about" className="skip">Skip to content</a>
      <motion.div className="progress" style={{ scaleX: bar }} aria-hidden="true" />
      <div className="cursor" ref={glow} aria-hidden="true" />
      <Cursor />
      <Palette open={pal} onClose={() => setPal(false)} toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <Nav theme={theme} toggle={() => setTheme(theme === "dark" ? "light" : "dark")} onPalette={() => setPal(true)} />
      <main>
        <Hero /><About /><Skills /><Projects /><Education /><Experience /><Contact />
      </main>
      <footer className="footer">
        <div className="wrap foot">
          <p>Â© {new Date().getFullYear()} {PROFILE.name}. Designed &amp; built by {PROFILE.name}.</p>
          <div className="cta">
            <Ext className="icon-btn" href={PROFILE.github}><Icon n="github" /><span className="sr">GitHub</span></Ext>
            <Ext className="icon-btn" href={PROFILE.linkedin}><Icon n="linkedin" /><span className="sr">LinkedIn</span></Ext>
            <a className="btn ghost btn-sm" href="#home">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}

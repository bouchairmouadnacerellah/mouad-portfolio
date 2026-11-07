import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as RPE, type FormEvent, type ReactNode } from "react";
import Lenis from "lenis";
import { PROFILE, NAV, PROJECTS } from "./data";

export const fine = () => matchMedia("(hover:hover) and (pointer:fine)").matches;
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// Phones/tablets: touch-first or narrow screens. Used to turn heavy effects off.
export const lite = () => matchMedia("(hover:none), (pointer:coarse), (max-width:860px)").matches;

/* ---- smooth scroll (Lenis) + anchor navigation ---- */
let lenis: Lenis | null = null;
export const go = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -84 }); else el.scrollIntoView({ behavior: "smooth" });
};
export function useSmooth() {
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a[href^="#"]') as HTMLAnchorElement | null;
      const h = a?.getAttribute("href");
      if (!a || !h || h.length < 2) return;
      e.preventDefault(); go(h.slice(1)); history.replaceState(null, "", h);
    };
    document.addEventListener("click", click);
    let id = 0;
    if (!calm() && !lite()) { // phones keep native scrolling: smoother and cheaper
      const l = new Lenis({ lerp: 0.1 }); lenis = l;
      const f = (t: number) => { l.raf(t); id = requestAnimationFrame(f); };
      id = requestAnimationFrame(f);
    }
    return () => { cancelAnimationFrame(id); document.removeEventListener("click", click); lenis?.destroy(); lenis = null; };
  }, []);
}

/* ---- custom cursor ring + magnetic buttons ---- */
export function Cursor() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fine() || calm()) return;
    const el = r.current!; let x = -99, y = -99, cx = -99, cy = -99, id = 0;
    const mv = (e: PointerEvent) => { x = e.clientX; y = e.clientY; el.style.opacity = "1"; el.classList.toggle("big", !!(e.target as Element).closest("a,button,input,textarea,.spot")); };
    const loop = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; el.style.transform = `translate(${cx - 18}px,${cy - 18}px)`; id = requestAnimationFrame(loop); };
    loop(); addEventListener("pointermove", mv);
    return () => { cancelAnimationFrame(id); removeEventListener("pointermove", mv); };
  }, []);
  return <div ref={r} className="ring-cur" aria-hidden="true" />;
}
export function useMagnet() {
  useEffect(() => {
    if (!fine() || calm()) return;
    let cur: HTMLElement | null = null;
    const mv = (e: PointerEvent) => {
      const t = (e.target as Element).closest<HTMLElement>(".btn:not(.disabled),.icon-btn");
      if (cur && cur !== t) cur.style.translate = "";
      cur = t; if (!t) return;
      const b = t.getBoundingClientRect();
      t.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.25}px ${(e.clientY - b.top - b.height / 2) * 0.35}px`;
    };
    document.addEventListener("pointermove", mv);
    return () => document.removeEventListener("pointermove", mv);
  }, []);
}

/* ---- spotlight + 3D tilt card ---- */
export function Spot({ children, className = "", tilt = false }: { children: ReactNode; className?: string; tilt?: boolean }) {
  const r = useRef<HTMLDivElement>(null);
  const move = (e: RPE) => {
    if (e.pointerType !== "mouse") return;
    const el = r.current!, b = el.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
    el.style.setProperty("--x", px * 100 + "%"); el.style.setProperty("--y", py * 100 + "%");
    if (tilt && fine() && !calm()) el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 8}deg) translateY(-4px)`;
  };
  return <div ref={r} className={`spot ${className}`} onPointerMove={move} onPointerLeave={() => { if (r.current) r.current.style.transform = ""; }}>{children}</div>;
}

/* ---- neural network background ---- */
export function NeuralBg() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!, host = c.parentElement!, still = calm(), phone = lite();
    type N = { x: number; y: number; vx: number; vy: number };
    let w = 0, h = 0, raf = 0, ns: N[] = [], visible = true, last = -1e9; const m = { x: -999, y: -999 };
    const maxNodes = phone ? 26 : 80, reach = phone ? 110 : 130, frame = phone ? 1000 / 30 : 0; // phones: 30 fps cap
    const size = () => {
      const b = host.getBoundingClientRect(), d = phone ? 1 : Math.min(devicePixelRatio || 1, 2);
      if (Math.abs(b.width - w) < 1 && Math.abs(b.height - h) < 1 && ns.length) return; // ignore URL-bar jitter
      w = b.width; h = b.height; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
      ns = Array.from({ length: Math.round(Math.min(maxNodes, (w * h) / (phone ? 22000 : 16000))) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    };
    const draw = (t = 0) => {
      if (!still) { if (visible) raf = requestAnimationFrame(draw); }
      if (t - last < frame) return; last = t;
      x.clearRect(0, 0, w, h);
      const rgb = document.documentElement.dataset.theme === "light" ? "79,70,229" : "140,160,255";
      x.fillStyle = `rgba(${rgb},.7)`;
      for (const a of ns) {
        if (!still) { a.x += a.vx + (m.x - a.x) * 0.0012; a.y += a.vy + (m.y - a.y) * 0.0012; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
        x.beginPath(); x.arc(a.x, a.y, 1.6, 0, 7); x.fill();
      }
      const link = (p: { x: number; y: number }, q: { x: number; y: number }, max: number, k: number) => {
        const d = Math.hypot(p.x - q.x, p.y - q.y); if (d > max) return;
        x.strokeStyle = `rgba(${rgb},${(1 - d / max) * k})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke();
      };
      for (let i = 0; i < ns.length; i++) { for (let j = i + 1; j < ns.length; j++) link(ns[i], ns[j], reach, 0.3); if (!phone) link(ns[i], m, 190, 0.6); }
    };
    const start = () => { if (!still && visible && !raf) raf = requestAnimationFrame(draw); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    // Pause the animation when the hero is off screen or the tab is hidden (big battery/scroll win).
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; visible ? start() : stop(); });
    const vis = () => { visible = !document.hidden; visible ? start() : stop(); };
    const mv = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const b = host.getBoundingClientRect(); m.x = e.clientX - b.left; m.y = e.clientY - b.top; };
    const lv = () => { m.x = m.y = -999; };
    size(); draw(); if (!still) io.observe(host);
    const ro = new ResizeObserver(() => { size(); if (still) draw(); }); ro.observe(host);
    document.addEventListener("visibilitychange", vis);
    host.addEventListener("pointermove", mv); host.addEventListener("pointerleave", lv);
    return () => { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", vis); host.removeEventListener("pointermove", mv); host.removeEventListener("pointerleave", lv); };
  }, []);
  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}

/* ---- DAWLA AI mini demo: answers only from Mouad's CV ---- */
const KB = [
  { q: "Who is Mouad?", k: ["who", "mouad", "about", "student", "yourself"], a: "Mouad Nacer-Ellah Bouchair is a third-year Computer Science Engineering student specializing in Artificial Intelligence at Badji Mokhtar University in Annaba, Algeria. He builds full-stack, AI-powered products." },
  { q: "What has he built?", k: ["built", "project", "work", "product", "made"], a: "Two products: FAHAMNI, an AI-powered educational platform (I live inside it), and FindUni, a university guidance platform that helps students explore specializations and universities from their academic profile." },
  { q: "What is DAWLA AI?", k: ["dawla", "you", "assistant", "ai"], a: "I’m the assistant integrated into FAHAMNI: conversational support, reasoning and document/PDF help, built on LLM integration, RAG and contextual memory. This demo only answers from Mouad’s CV." },
  { q: "Which technologies?", k: ["tech", "stack", "skill", "python", "react", "tool", "language"], a: "Python, JavaScript and TypeScript; React, Tailwind CSS and Vite on the front; FastAPI, PostgreSQL and Supabase on the back; LLM integration and RAG for AI; Git, Docker and Vercel for tooling." },
  { q: "Education?", k: ["educat", "study", "universit", "bac", "school", "degree"], a: "Engineering studies in Computer Science (Artificial Intelligence) at Badji Mokhtar University since 2026, within a five-year curriculum. Scientific Baccalaureate in 2024 with 14.92/20." },
  { q: "Languages?", k: ["speak", "arabic", "french", "english"], a: "Arabic (native), French (conversational) and English (advanced)." },
  { q: "Is he available?", k: ["available", "intern", "hire", "job", "collab", "open"], a: "He’s looking for internships, technical collaboration and international experience." },
  { q: "How to contact him?", k: ["contact", "email", "reach", "linkedin", "mail"], a: `Write to ${PROFILE.email} or use the contact section below. LinkedIn and GitHub are linked on this page.` },
];
const NONE = "I only know what’s in Mouad’s CV. Try one of the questions above, or write to him directly.";
type Msg = { from: "me" | "ai"; text: string };
function Typed({ text, tick }: { text: string; tick: () => void }) {
  const [n, setN] = useState(calm() ? text.length : 0);
  useEffect(() => { if (n >= text.length) return; const t = setTimeout(() => { setN(n + 3); tick(); }, 30); return () => clearTimeout(t); }, [n, text, tick]);
  return <>{text.slice(0, n)}</>;
}
export function DawlaChat() {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "ai", text: "Hi, I’m DAWLA AI. Ask me about Mouad, or pick a question." }]);
  const [val, setVal] = useState(""); const box = useRef<HTMLDivElement>(null); const touched = useRef(false);
  const tick = useCallback(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, []);
  const ask = (q: string, a: string) => { setMsgs((m) => [...m, { from: "me", text: q }]); setTimeout(() => setMsgs((m) => [...m, { from: "ai", text: a }]), 450); };
  useEffect(() => { const t = setTimeout(() => { if (!touched.current) ask(KB[1].q, KB[1].a); }, 2800); return () => clearTimeout(t); }, []);
  useEffect(() => { tick(); }, [msgs, tick]);
  const submit = (e: FormEvent) => {
    e.preventDefault(); const v = val.trim().toLowerCase(); if (!v) return;
    touched.current = true; const hit = KB.find((x) => x.k.some((k) => v.includes(k)));
    ask(val.trim(), hit ? hit.a : NONE); setVal("");
  };
  return (
    <div className="dc glass" aria-label="DAWLA AI demo">
      <div className="dc-head"><img src="/fahamni-icon.png" alt="" width={36} height={36} /><div><b>DAWLA AI</b><small><i className="dot" /> Demo · answers from Mouad’s CV</small></div></div>
      <div className="dc-msgs" ref={box} aria-live="polite">
        {msgs.map((m, i) => <p key={i} className={`dc-b ${m.from}`}>{m.from === "ai" ? <Typed text={m.text} tick={tick} /> : m.text}</p>)}
      </div>
      <div className="dc-chips">{KB.map((x) => <button key={x.q} onClick={() => { touched.current = true; ask(x.q, x.a); }}>{x.q}</button>)}</div>
      <form className="dc-form" onSubmit={submit}>
        <input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about Mouad…" aria-label="Ask DAWLA AI about Mouad" />
        <button className="btn btn-sm">Send</button>
      </form>
    </div>
  );
}

/* ---- Ctrl+K command palette ---- */
export function Palette({ open, onClose, toggleTheme }: { open: boolean; onClose: () => void; toggleTheme: () => void }) {
  const [q, setQ] = useState(""); const [i, setI] = useState(0); const inp = useRef<HTMLInputElement>(null);
  const win = (u: string) => () => window.open(u, "_blank", "noopener");
  const items = [
    ...NAV.map((n) => ({ label: `Go to ${n}`, run: () => go(n.toLowerCase()) })),
    { label: "Download CV", run: () => { const a = document.createElement("a"); a.href = PROFILE.cv; a.download = ""; a.click(); } },
    ...PROJECTS.map((p) => ({ label: `Open ${p.name} (live)`, run: win(p.live) })),
    { label: "Open GitHub", run: win(PROFILE.github) }, { label: "Open LinkedIn", run: win(PROFILE.linkedin) },
    { label: "Send an email", run: () => { location.href = `mailto:${PROFILE.email}`; } },
    { label: "Toggle dark / light theme", run: toggleTheme },
  ];
  const list = items.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => inp.current?.focus(), 0); } }, [open]);
  const run = (k: number) => { list[k]?.run(); onClose(); };
  const key = (e: KeyboardEvent) => {
    const n = Math.max(list.length, 1);
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setI((i + 1) % n); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI((i + n - 1) % n); }
    else if (e.key === "Enter") run(i);
  };
  if (!open) return null;
  return (
    <div className="pal-bg" onClick={onClose}>
      <div className="pal glass" role="dialog" aria-modal="true" aria-label="Command palette" onClick={(e) => e.stopPropagation()} onKeyDown={key}>
        <input ref={inp} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Type a command…" aria-label="Command" />
        <ul role="listbox">
          {list.map((x, k) => <li key={x.label} role="option" aria-selected={k === i} className={k === i ? "on" : ""} onMouseEnter={() => setI(k)} onClick={() => run(k)}>{x.label}</li>)}
          {!list.length && <li className="none">No match</li>}
        </ul>
      </div>
    </div>
  );
}

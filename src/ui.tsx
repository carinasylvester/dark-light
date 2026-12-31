import { useRef, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import {
  Moon,
  Sun,
  RotateCcw,
  X,
  Plus,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Bell,
  ArrowLeftRight,
  Check,
} from "lucide-react";
import { initial, set, useStore, reset, type State } from "./store";
import { patterns } from "./content";

export const useDark = () => useStore((s) => s.mode === "dark");
export function switchMode() {
  changeMode();
}
function changeMode(local?: HTMLElement) {
  const origin = (
    local ?? document.querySelector(".mode")
  )?.getBoundingClientRect();
  if (origin)
    document.documentElement.style.setProperty(
      "--origin",
      origin.left +
        origin.width / 2 +
        "px " +
        (origin.top + origin.height / 2) +
        "px",
    );
  const anchor =
    local ??
    Array.from(document.querySelectorAll("section, footer"))
      .reverse()
      .find((el) => el.getBoundingClientRect().top <= innerHeight * 0.44);
  const before = anchor?.getBoundingClientRect().top ?? 0;
  const update = () => {
    flushSync(() =>
      set((s) => ({
        mode: s.mode === "dark" ? "light" : "dark",
        switches: s.switches + 1,
      })),
    );
    if (anchor) scrollBy(0, anchor.getBoundingClientRect().top - before);
  };
  if (
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    document.startViewTransition(update);
  else update();
}
export function Logo() {
  return (
    <a className="logo" href="#intro" aria-label="Dark Light home">
      <i />
      DARK<span>/</span>LIGHT
    </a>
  );
}
function Modal({
  children,
  close,
  title,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <article>
        <div className="row">
          <h3 id="modal-title">{title}</h3>
          <button onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </article>
    </dialog>
  );
}
export function Header() {
  const dark = useDark(),
    explain = useStore((s) => s.explain);
  const [modal, open] = useState("");
  return (
    <>
      <a href="#main" className="skip">
        Skip to experience
      </a>
      <header>
        <nav>
          <Logo />
          <button
            title="DARK uses pressure. LIGHT respects your choice."
            className="mode"
            aria-label={
              "Switch to " +
              (dark
                ? "LIGHT — respectful design"
                : "DARK — manipulative design")
            }
            onClick={switchMode}
          >
            <span>
              <Moon size={17} fill="currentColor" /> DARK
            </span>
            <span>
              <Sun size={19} /> LIGHT
            </span>
          </button>
          <div className="tools">
            <button
              aria-pressed={explain}
              onClick={() => set({ explain: !explain })}
            >
              <i className="toggle" />
              Explain changes
            </button>
            <button onClick={() => open("About DARK/LIGHT")}>About</button>
            <button
              title="Reset session"
              aria-label="Reset session"
              onClick={() => open("Start again?")}
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </nav>
      </header>
      {modal && (
        <Modal title={modal} close={() => open("")}>
          {modal.startsWith("About") ? (
            <>
              <p>
                DARK uses pressure and friction. LIGHT gives you a clear choice.
                The colors help you keep track of the two versions. A dark color
                scheme can be just as ethical as a light one.
              </p>
              <p>
                Every prompt is simulated. No cookies, emails, permissions or
                payments leave this page. Refresh to erase the session.
              </p>
              <div className="jump">
                {Object.entries(patterns)
                  .filter(([k]) => !["addon", "target"].includes(k))
                  .map(([id, p]) => (
                    <a key={id} onClick={() => open("")} href={"#" + p.demo}>
                      {dark ? p.name : p.lightName} <ArrowUpRight />
                    </a>
                  ))}
                <a href="#impact" onClick={() => open("")}>
                  Your results <ArrowUpRight />
                </a>
              </div>
            </>
          ) : (
            <>
              <p>This clears every choice and result in this session.</p>
              <button
                className="primary"
                onClick={() => {
                  open("");
                  set(initial());
                  history.replaceState(null, "", location.pathname);
                  scrollTo(0, 0);
                }}
              >
                Reset everything
              </button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
export function Note({ id }: { id: keyof typeof patterns }) {
  const show = useStore((s) => s.explain),
    [open, toggle] = useState(false),
    dark = useDark(),
    p = patterns[id];
  return show ? (
    <>
      <button
        className="note"
        aria-label={"Explain " + (dark ? p.name : p.lightName)}
        onClick={() => toggle(true)}
      >
        <Plus size={16} />
      </button>
      {open && (
        <Modal close={() => toggle(false)} title={dark ? p.name : p.lightName}>
          <b>{dark ? "DARK" : "LIGHT"} · What to notice</b>
          <p>{dark ? p.description + " " + p.why : p.alternative}</p>
          <button
            className="primary"
            onClick={() => {
              toggle(false);
              switchMode();
            }}
          >
            Switch to {dark ? "LIGHT" : "DARK"} <ArrowRight />
          </button>
          <a className="source" href={p.link[1]}>
            {p.link[0]} ↗
          </a>
        </Modal>
      )}
    </>
  ) : null;
}
export function Again({ id }: { id: keyof State }) {
  return (
    <button
      className="muted small"
      aria-label={"Reset " + id}
      onClick={() => reset(id)}
    >
      <RotateCcw size={15} /> Reset
    </button>
  );
}
export function Section({
  id,
  title,
  copy,
  children,
  style = "",
}: {
  id: keyof typeof patterns;
  title: string;
  copy: ReactNode;
  children: ReactNode;
  style?: string;
}) {
  const dark = useDark();
  return (
    <section id={id} className={"chapter " + style}>
      <div className="wrap layout">
        <div className="story">
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <div className="stage">
          <Note id={id} />
          {children}
          <div className="demo-tools">
            <button
              className="compare"
              onClick={(e) => changeMode(e.currentTarget)}
            >
              <ArrowLeftRight size={16} /> Try {dark ? "LIGHT" : "DARK"}
            </button>
            <Again id={id as keyof State} />
          </div>
        </div>
      </div>
    </section>
  );
}
export function Result({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="result">
      <Check />
      {children}
    </div>
  );
}
export function Toggle({
  label,
  checked,
  change,
  hint,
}: {
  label: string;
  checked: boolean;
  change: (b: boolean) => void;
  hint?: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      className="row setting"
      onClick={() => change(!checked)}
    >
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
      <i className="toggle" />
    </button>
  );
}

const rings = Array.from({ length: 172 }, (_, i) => {
  const t = (i / 172) * 2 * Math.PI,
    x = 360 + 230 * Math.cos(t),
    y = 348 + 193 * Math.sin(t) - 53 * Math.cos(t) + 28 * Math.sin(2 * t + 0.5);
  const w = 103 + 46 * Math.cos(3 * t + 0.55),
    h = 158 + 45 * Math.sin(2 * t + 0.25);
  return (
    <ellipse
      key={i}
      cx={x}
      cy={y}
      rx={w}
      ry={h}
      transform={`rotate(${(t * 180) / Math.PI + 28 + 38 * Math.sin(2 * t + 0.4)} ${x} ${y})`}
    />
  );
});
export function Sculpture() {
  return (
    <svg className="art" aria-hidden="true" viewBox="-65 -55 850 820">
      <defs>
        <linearGradient
          id="mesh"
          gradientUnits="userSpaceOnUse"
          x1="210"
          y1="25"
          x2="490"
          y2="690"
        >
          <stop stopColor="var(--wire)" />
          <stop offset=".35" stopColor="var(--mid)" />
          <stop offset=".72" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--end)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#mesh)" strokeWidth=".95">
        {rings}
      </g>
    </svg>
  );
}
export function Hero() {
  const dark = useDark(),
    value = useStore((s) => s.hero);
  return (
    <section id="intro">
      <div className="wrap hero">
        <div className="intro-copy">
          <h1>
            Every interface
            <br />
            makes a choice.
            <br />
            <em>Who benefits?</em>
          </h1>
          <p>
            The smallest design decisions can change what you buy, what you
            share, and what you agree to.
          </p>
          <button className="hint" onClick={switchMode}>
            <ArrowLeftRight size={19} />
            Switch between DARK and LIGHT to compare.
          </button>
        </div>
        <div className="scene">
          <Sculpture />
          <div className="prompt">
            <Note id="hero" />
            <div className="bell">
              <Bell size={24} />
            </div>
            {value === null ? (
              <>
                <h3>{dark ? "Stay in the loop" : "Allow notifications?"}</h3>
                <p>
                  {dark
                    ? "Turn on notifications so you never miss an important update."
                    : "Get a browser alert when a new design example is published."}
                </p>
                <div className="buttons">
                  <button
                    className="primary"
                    onClick={() => set({ hero: true })}
                  >
                    {dark ? "Allow notifications" : "Allow"}
                  </button>
                  <button
                    className="secondary"
                    onClick={() => set({ hero: false })}
                  >
                    {dark ? "No thanks, I’ll miss out" : "Don’t allow"}
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 role="status">
                  Notifications {value ? "allowed" : "declined"}
                </h3>
                <p>
                  {dark
                    ? "A bright button can draw your eye to one answer first."
                    : "Equal emphasis gives each answer a fair chance to be seen."}{" "}
                  No browser settings changed.
                </p>
                <Again id="hero" />
              </>
            )}
            <svg className="cursor" viewBox="0 0 58 66" aria-hidden="true">
              <path
                stroke="#101012"
                strokeLinejoin="round"
                strokeWidth="3"
                fill="#fff"
                d="M4 3L52 31 31 36 21 57Z"
              />
            </svg>
          </div>
        </div>
        <a className="scroll" href="#cookies">
          <i>
            <ArrowDown size={18} />
          </i>
          Scroll to explore
        </a>
        <small className="sim">Interactive simulation</small>
      </div>
    </section>
  );
}

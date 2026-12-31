import { useRef, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import {
  Menu,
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
import {
  initial,
  set,
  useStore,
  reset,
  replay,
  record,
  latest,
  type State,
} from "./store";
import { patterns, topics, comparisons, type Topic } from "./content";

export const useDark = () => useStore((s) => s.mode === "dark");
export function switchMode() {
  changeMode();
}
function changeMode(local?: HTMLElement, id?: Topic) {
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
    (id === "hero" ? local?.closest("section") : local) ??
    Array.from(document.querySelectorAll("section, footer"))
      .reverse()
      .find((el) => el.getBoundingClientRect().top <= innerHeight * 0.44);
  // Snapshot only demo content. Theme colors change everywhere, but only
  // controls with changed wording, emphasis or state should draw attention.
  const root = local?.closest("section") ?? anchor;
  const selector =
    ".buttons button,.bill div,.receipt label,.number,.setting,.sample,.clock,blockquote,.stage form label,.stage .primary,.stage .exit,.stage .terms,.rules,.stage .secondary,.stage .result,.stage .fine,.message h3,.stage .link:not(.retry),.prompt h3,.prompt p";
  const signature = (el: Element) => {
    const input = el.querySelector("input");
    const style = getComputedStyle(el);
    return [
      el.textContent,
      el.className,
      el.getAttribute("aria-checked"),
      el.getAttribute("aria-pressed"),
      input?.checked,
      input?.placeholder,
      style.fontSize,
      style.fontWeight,
      Math.round(el.getBoundingClientRect().width),
    ].join("|");
  };
  const snapshot = new Map<Element, string>();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    root
      ?.querySelectorAll(selector)
      .forEach((el) => snapshot.set(el, signature(el)));
  const before = anchor?.getBoundingClientRect().top ?? 0;
  const update = () => {
    flushSync(() =>
      set((s) => ({
        mode: s.mode === "dark" ? "light" : "dark",
        switches: s.switches + 1,
        ...(id ? replay(id, s) : {}),
      })),
    );
    if (anchor) scrollBy(0, anchor.getBoundingClientRect().top - before);
  };
  const highlight = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!root) return;
    for (const item of root.querySelectorAll(selector)) {
      if (snapshot.get(item) === signature(item)) continue;
      const r = item.getBoundingClientRect();
      if (r.bottom < 90 || r.top > innerHeight) continue;
      item.animate(
        [
          { outline: "2px solid transparent", outlineOffset: "2px" },
          {
            outline:
              "2px solid " +
              (root.id === "words" ? "var(--contrast)" : "var(--accent)"),
            outlineOffset: "4px",
            offset: 0.24,
          },
          { outline: "2px solid transparent", outlineOffset: "7px" },
        ],
        { duration: 970, easing: "ease-out" },
      );
    }
  };
  if (
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    document.startViewTransition(update).finished.then(highlight);
  else {
    update();
    highlight();
  }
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
function Progress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      if (ref.current)
        ref.current.style.transform =
          "scaleX(" +
          Math.max(0, Math.min(1, scrollY / Math.max(1, range))) +
          ")";
    };
    const observer = new ResizeObserver(sync);
    observer.observe(document.body);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  return <div aria-hidden="true" ref={ref} className="reading-progress" />;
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
              <Moon size={17} fill="currentColor" />{" "}
              <strong>
                DARK
                <small>
                  <i>Designed to </i>influence
                </small>
              </strong>
            </span>
            <span>
              <Sun size={19} />{" "}
              <strong>
                LIGHT
                <small>
                  <i>Designed to </i>respect
                </small>
              </strong>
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
            <button aria-haspopup="dialog" onClick={() => open("Explore")}>
              <Menu size={17} />
              Explore
            </button>
            <button className="about" onClick={() => open("About DARK/LIGHT")}>
              About
            </button>
            <button
              title="Reset session"
              aria-label="Reset session"
              onClick={() => open("Start again?")}
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </nav>
        <Progress />
      </header>
      {modal && (
        <Modal title={modal} close={() => open("")}>
          {modal === "Explore" ? (
            <>
              <div className="explore">
                {Object.entries(topics).map(([k, name]) => (
                  <a
                    key={k}
                    href={"#" + patterns[k as Topic].demo}
                    onClick={() => open("")}
                  >
                    {name}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
                <a href="#impact" onClick={() => open("")}>
                  Your results
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="#checklist"
                  onClick={() => {
                    document
                      .querySelector("details#checklist")
                      ?.setAttribute("open", "");
                    open("");
                  }}
                >
                  Takeaway checklist
                  <ArrowUpRight size={16} />
                </a>
              </div>
              <button className="link" onClick={() => open("About DARK/LIGHT")}>
                About DARK/LIGHT
              </button>
            </>
          ) : modal.startsWith("About") ? (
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
export function Discovery({ id }: { id: Topic }) {
  const log = useStore((s) => s.history[id]),
    mode = useStore((s) => s.mode);
  if (!log) return null;
  const both = log.dark && log.light;
  const outcome = log[mode];
  if (!outcome && !both) return null;
  if (!both && !outcome?.insight) return null;
  return (
    <aside className="discovery" role="status">
      {(!both || ["prompts", "pricing", "prefs", "trial"].includes(id)) &&
        outcome?.insight && <p>{outcome.insight}</p>}
      {both && (
        <>
          <strong>
            <ArrowLeftRight size={15} /> What changed
          </strong>
          <p>{comparisons[id]}</p>
          {log.dark?.decision && log.light?.decision && (
            <small>
              DARK · {log.dark.decision}
              {log.dark.actions && id !== "cancel"
                ? " · " +
                  log.dark.actions +
                  (log.dark.actions === 1 ? " action" : " actions")
                : ""}
              <br />
              LIGHT · {log.light.decision}
              {log.light.actions && id !== "cancel"
                ? " · " +
                  log.light.actions +
                  (log.light.actions === 1 ? " action" : " actions")
                : ""}
            </small>
          )}
        </>
      )}
    </aside>
  );
}
function RetryCurrent({ id }: { id: Topic }) {
  const mode = useStore((s) => s.mode);
  const retry = useStore(
    (s) =>
      s.history[id]?.last &&
      s.history[id].last !== s.mode &&
      Object.keys(replay(id, s)).length > 0 &&
      s[id] !== null,
  );
  if (!retry) return null;
  return (
    <button className="link retry" onClick={() => set((s) => replay(id, s))}>
      <RotateCcw size={15} />
      Replay in {mode.toUpperCase()}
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
  id: Topic;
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
          <RetryCurrent id={id} />
          <Discovery id={id} />
          <div className="demo-tools">
            <button
              className="compare"
              onClick={(e) => changeMode(e.currentTarget, id)}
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
    value = useStore((s) => s.hero),
    log = useStore((s) => s.history.hero);
  function choose(value: boolean) {
    record("hero", {
      decision: value ? "Allowed" : "Declined",
      insight: dark
        ? "The bright button draws your eye to one answer."
        : "Both answers get equal emphasis.",
    });
    set({ hero: value });
  }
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
                  <button className="primary" onClick={() => choose(true)}>
                    {dark ? "Allow notifications" : "Allow"}
                  </button>
                  <button className="secondary" onClick={() => choose(false)}>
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
                  {log?.dark && log?.light
                    ? comparisons.hero
                    : latest(log)?.insight}{" "}
                  No browser settings changed.
                </p>
                <RetryCurrent id="hero" />
                <button
                  className="link"
                  onClick={(e) => changeMode(e.currentTarget, "hero")}
                >
                  Try {dark ? "LIGHT" : "DARK"} <ArrowRight size={15} />
                </button>{" "}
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

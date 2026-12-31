import { useEffect, useRef } from "react";
import { ArrowRight, Check, Download, Mail, UserRound } from "lucide-react";
import { Result, Section, Note, useDark, Toggle } from "./ui";
import { record, advance, contrast, set, useStore, type Score } from "./store";

function useActiveTime(step: number) {
  const ref = useRef<HTMLDivElement>(null),
    ms = useRef(0);
  useEffect(() => {
    ms.current = 0;
    if (step === 0 || step === 6) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now(),
        rect = ref.current?.getBoundingClientRect();
      if (
        rect &&
        !document.hidden &&
        rect.bottom > 110 &&
        rect.top < innerHeight &&
        !document.querySelector("dialog[open]")
      )
        ms.current += Math.min(now - last, 200);
      last = now;
    }, 50);
    return () => clearInterval(timer);
  }, [step]);
  return { ref, ms };
}
export function Stats({ score: s }: { score: Score }) {
  return (
    <p>
      {s.clicks} actions · {s.screens} screens · {(s.ms / 1000).toFixed(1)}s
      active · {s.extra} detours
    </p>
  );
}
export function CancellationDemo() {
  const mode = useStore((s) => s.mode),
    c = useStore((s) => s.cancel),
    dark = mode === "dark";
  const { ref, ms } = useActiveTime(c.step);
  const step = dark ? c.step : c.step > 1 && c.step < 5 ? 5 : c.step;
  function go(next: number, extra = false) {
    const origin = !c.origin ? mode : c.origin === mode ? mode : "mixed";
    const score =
      c.step === 0
        ? { clicks: 0, screens: 1, extra: 0, ms: 0 }
        : advance(c.score, ms.current, extra);
    if (next === 6 && origin !== "mixed")
      record("cancel", {
        actions: score.clicks,
        decision: score.clicks + " actions",
        insight: score.extra
          ? "You encountered " +
            score.extra +
            " extra decisions on the way out."
          : "You only had to request and confirm cancellation.",
      });
    set({
      cancel: {
        step: next,
        score,
        origin: c.step === 0 ? "" : origin,
        results: next === 6 ? { ...c.results, [origin]: score } : c.results,
      },
    });
  }
  const titles = [
    "Reading subscription",
    "Subscription active",
    "Account settings",
    "Manage plan",
    "Stay for half price?",
    "Cancel subscription?",
    "Subscription canceled",
  ];
  const labels = [
    "Start subscription",
    "Account settings",
    "Billing & plan",
    "End membership",
    "Pass on savings",
    "Proceed",
  ];
  const { light, dark: d } = c.results;
  return (
    <Section
      id="cancel"
      title={dark ? "Easy in. Difficult out." : "A clear way out."}
      copy="Start a simulated subscription, then cancel it. We count actions after signup, screens including the result, time in view and decisions beyond a simple request and confirmation."
    >
      <div className="panel" ref={ref}>
        <UserRound />
        <h3 aria-live="polite">{titles[step]}</h3>
        {step === 6 ? (
          <>
            <Result>Renewal stopped. Access lasts through this month.</Result>
            <strong>Last attempt · {c.origin}</strong>
            <Stats score={c.score} />
            {d && light ? (
              <>
                <b>DARK</b>
                <Stats score={d} />
                <b>LIGHT</b>
                <Stats score={light} />
                <small>
                  Difference · {d.clicks - light.clicks} actions (DARK minus
                  LIGHT)
                </small>
              </>
            ) : (
              <small>Complete a full run in each mode to compare.</small>
            )}
            <button
              className="outline"
              onClick={() => set({ cancel: { ...c, step: 0, origin: "" } })}
            >
              Replay task
            </button>
          </>
        ) : (
          <>
            <p>
              {
                [
                  "Monthly access · Simulation only",
                  "Monthly access renews automatically.",
                  "Choose a setting to manage.",
                  "Monthly plan · Auto-renewal on",
                  "Save 50% on your next month if you stay.",
                  "Renewal will stop. You’ll keep access until the end of the month.",
                ][step]
              }
            </p>
            {dark && step >= 3 && (
              <button className="primary" onClick={() => go(1, true)}>
                {step === 4 ? "Keep my plan" : "Keep subscription"}
              </button>
            )}
            <button
              className={dark && step > 0 ? "secondary" : "primary"}
              onClick={() =>
                go(
                  !dark && step === 1 ? 5 : step + 1,
                  dark && step > 0 && step < 4,
                )
              }
            >
              {!dark && step > 0
                ? step === 1
                  ? "Cancel subscription"
                  : "Confirm cancellation"
                : labels[step]}{" "}
              <ArrowRight size={16} />
            </button>
            {!dark && step === 5 && (
              <button className="secondary" onClick={() => go(1, true)}>
                Keep subscription
              </button>
            )}
          </>
        )}
      </div>
    </Section>
  );
}

const fields = ["Name", "Email", "Confirm email", "Phone", "Postal code"];
const sample = [
  "Alex Rivera",
  "alex@example.com",
  "alex@example.com",
  "202-555-0148",
  "02139",
];
export function FormDemo() {
  const dark = useDark(),
    f = useStore((s) => s.form),
    active = fields.slice(0, dark ? 5 : 2);
  const update = (patch: Partial<typeof f>) =>
    set({ form: { ...f, ...patch } });
  function error(k: string, data = f.data) {
    const v = data[k]?.trim() || "";
    return [
      v.length < 2 ? "Enter at least two characters." : "",
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? ""
        : "Use an address like alex@example.com.",
      v !== data.Email ? "Repeat the email address." : "",
      /^\d{3}-\d{3}-\d{4}$/.test(v) ? "" : "Use 000-000-0000.",
      /^\d{5}$/.test(v) ? "" : "Enter five digits.",
    ][fields.indexOf(k)];
  }
  function submit() {
    const errors = active.filter((k) => error(k));
    record("form", {
      insight: dark
        ? "Instructions disappear as soon as you type. “Invalid value” gives no clue about the expected format."
        : "Persistent labels keep each field identifiable while you correct it.",
    });
    update({ errors, step: errors.length ? 0 : dark && f.step === 0 ? 1 : 2 });
    if (errors.length)
      document.getElementById("field" + fields.indexOf(errors[0]))?.focus();
  }
  return (
    <Section
      id="form"
      title="Bad design isn’t always intentional."
      copy={
        dark
          ? "Start typing and notice what disappears. Try submitting an empty form. Use fictional details only."
          : "Try submitting an empty form. A useful error tells you what to fix and keeps your other answers intact. Use fictional details only."
      }
    >
      <div className="panel">
        <h3>Request reading notes</h3>
        {f.step === 2 ? (
          <Result>Practice complete. No information was sent.</Result>
        ) : (
          <>
            <button
              className="link"
              onClick={() =>
                update({
                  data: Object.fromEntries(
                    fields.map((k, i) => [k, sample[i]]),
                  ),
                  errors: [],
                  step: 0,
                })
              }
            >
              Fill with sample data
            </button>
            <form
              autoComplete="off"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              {active.map((k, i) => {
                const message = f.errors.includes(k) && error(k);
                return (
                  <label key={k}>
                    {!dark && k}
                    <input
                      id={"field" + i}
                      required
                      aria-label={k}
                      aria-invalid={!!message}
                      aria-describedby={"error" + i}
                      type={i === 1 && !dark ? "email" : "text"}
                      placeholder={
                        dark
                          ? k + (i === 3 ? " (000-000-0000)" : "")
                          : sample[i]
                      }
                      value={f.data[k] ?? ""}
                      onChange={(e) =>
                        update({
                          data: { ...f.data, [k]: e.target.value },
                          step: 0,
                        })
                      }
                      onBlur={() => {
                        if (!dark)
                          update({
                            errors: [...new Set([...f.errors, k])],
                            data: {
                              ...f.data,
                              [k]: (f.data[k] || "")
                                .trim()
                                .replace(/\s+/g, i ? "" : " "),
                            },
                          });
                      }}
                    />
                    <small id={"error" + i} role="alert">
                      {message && (dark ? "Invalid value" : message)}
                    </small>
                  </label>
                );
              })}
              {dark && f.step === 1 && (
                <p role="status">Check your details again before continuing.</p>
              )}
              <button className="primary">
                {dark
                  ? f.step === 1
                    ? "Confirm details"
                    : "Continue"
                  : "Request notes"}
              </button>
            </form>
          </>
        )}
      </div>
    </Section>
  );
}

export function AccessibilityDemo() {
  const dark = useDark(),
    a = useStore((s) => s.access);
  const gray = a.gray ?? (dark ? 172 : 70),
    ratio = contrast(gray);
  return (
    <Section
      id="access"
      title="An interface isn’t intuitive for everyone."
      copy="Drag the slider to change the sample’s contrast against white. WCAG AA calls for at least 4.5 to 1 for ordinary text. Then try the download target with a pointer or the Tab key."
      style="reverse"
    >
      <div className="panel">
        <div className="sample">
          <span style={{ color: "rgb(" + [gray, gray, gray].join(",") + ")" }}>
            <i className="status-dot" />
            {dark ? "Reading notes" : "✓ Reading notes ready"}
          </span>
          <button
            className={dark ? "tiny" : ""}
            aria-label="Download sample notes (simulation)"
            aria-pressed={a.hit}
            onClick={() => {
              record("access", { insight: "" });
              set({ access: { ...a, hit: !a.hit } });
            }}
          >
            <Download size={dark ? 14 : 20} />
            {!dark && "Download"}
          </button>
          <Note id="target" />
        </div>
        <div className="row">
          <h3>{ratio.toFixed(2)} : 1</h3>
          <span>{ratio >= 4.5 ? "Passes AA" : "Below AA"}</span>
        </div>
        <label>
          Text brightness
          <input
            type="range"
            min="0"
            max="255"
            value={gray}
            onChange={(e) => {
              record("access", { insight: "" });
              set({ access: { ...a, gray: +e.target.value } });
            }}
          />
        </label>
        <p role="status">
          {a.hit ? "Target reached. No download started. " : ""}
          {dark
            ? "The green dot alone signals readiness. The 18px download icon takes precision."
            : "The check and text explain the status. The 48px-high target names the action and gives you room to tap."}
        </p>
      </div>
    </Section>
  );
}
export function NewsletterDemo() {
  const dark = useDark(),
    n = useStore((s) => s.news),
    extra = n.extra ?? dark;
  function decide(accepted: boolean) {
    record("news", {
      decision: accepted
        ? extra
          ? "Essays and invitations"
          : "Essays only"
        : "Declined",
      insight:
        accepted && extra && n.extra === null
          ? "Weekly invitations came with the preselected option."
          : dark
            ? "The refusal asks you to describe yourself as falling behind."
            : "You can choose the monthly essays independently of weekly invitations.",
    });
    set({ news: { accepted, extra: accepted && extra } });
  }
  return (
    <Section
      id="news"
      title={dark ? "Don’t fall behind." : "Get the next essay."}
      copy={
        dark
          ? "Join the people who know what’s coming next. Get exclusive insights and more."
          : "One email each month about interface design. Unsubscribe from any issue."
      }
      style="wide"
    >
      <div className="panel">
        <h3>
          <Mail /> DARK/LIGHT letters
        </h3>
        {n.accepted === null ? (
          <>
            <p>alex@example.com · Simulation only</p>
            <Toggle
              label={
                dark
                  ? "Keep me in the know"
                  : "Also send weekly event invitations"
              }
              checked={extra}
              change={(extra) => set({ news: { ...n, extra } })}
            />
            <div className="buttons">
              <button className="primary" onClick={() => decide(true)}>
                {dark ? "Give me the edge" : "Subscribe"}
              </button>
              <button className="secondary" onClick={() => decide(false)}>
                {dark ? "No, I prefer to stay behind" : "No thanks"}
              </button>
            </div>
          </>
        ) : (
          <Result>
            {n.accepted
              ? "You chose monthly essays" +
                (n.extra ? " and weekly invitations." : ".")
              : "You declined."}{" "}
            No emails will be sent.
          </Result>
        )}
      </div>
    </Section>
  );
}

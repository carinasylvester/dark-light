import { useEffect } from "react";
import {
  Cookie,
  ArrowRight,
  ArrowLeft,
  Ticket,
  Eye,
  BookOpen,
} from "lucide-react";
import { Section, Result, Toggle, useDark, Note } from "./ui";
import { record, defaults, price, useStore, set } from "./store";
import { phrases } from "./content";

export function ConsentDemo() {
  const dark = useDark(),
    c = useStore((s) => s.cookies);
  const labels = [
    "Audience analytics",
    "Personalized content",
    "Ad measurement",
  ];
  const states = defaults(c.values, labels, dark);
  const act = (patch: Partial<typeof c>) =>
    set({ cookies: { ...c, count: c.count + 1, ...patch } });
  function save(values: boolean[]) {
    const n = values.filter(Boolean).length;
    const freshDecline = dark ? labels.length + 2 : 1;
    record("cookies", {
      decision: n + " of 3 allowed",
      actions: c.count + 1,
      insight:
        n === 3 && c.count === 0
          ? dark
            ? "That took one tap. Starting from the original settings, declining all three would take " +
              freshDecline +
              " taps."
            : "That took one tap. Declining would take one too."
          : n === 0
            ? "You declined in " +
              (c.count + 1) +
              (c.count ? " actions." : " action.") +
              " Accepting all takes one."
            : "Check which optional uses remain enabled. You can review them any time.",
    });
    act({
      step: 2,
      values: Object.fromEntries(labels.map((k, i) => [k, values[i]])),
      result: values.filter(Boolean).length + " of 3 optional uses allowed",
    });
  }
  return (
    <Section
      id="cookies"
      title="Before you continue."
      copy={
        <>
          Choose which cookies you’d allow on this page. How much effort does it
          take to say no?
        </>
      }
      style="wide"
    >
      <div className="panel">
        <div className="row">
          <h3>
            <Cookie /> Cookie choices
          </h3>
          <small>Simulation</small>
        </div>
        {c.step === 2 ? (
          <>
            <Result>
              {c.result} in {c.count} {c.count === 1 ? "action" : "actions"}.
            </Result>
            <button
              className="outline"
              onClick={() => act({ step: 0, count: 0 })}
            >
              Review choices
            </button>
          </>
        ) : (
          <>
            <p>
              {dark
                ? "We and our partners use cookies to bring you the best possible experience."
                : "Essential cookies keep the site working. Optional cookies measure visits, tailor reading suggestions and measure ads."}
            </p>
            {c.step === 1 &&
              labels.map((k, i) => (
                <Toggle
                  key={k}
                  label={k}
                  checked={states[i]}
                  change={(b) => act({ values: { ...c.values, [k]: b } })}
                />
              ))}
            <div className="buttons">
              <button
                className="primary"
                onClick={() => save(labels.map(() => true))}
              >
                Accept all
              </button>
              {!dark && (
                <button
                  className="secondary"
                  onClick={() => save(labels.map(() => false))}
                >
                  Reject optional
                </button>
              )}
              <button
                className={dark ? "secondary" : "outline"}
                onClick={() => (c.step ? save(states) : act({ step: 1 }))}
              >
                {c.step ? "Save choices" : "Preferences"}
              </button>
            </div>
          </>
        )}
      </div>
    </Section>
  );
}
export function ChoiceDemo() {
  const dark = useDark(),
    choice = useStore((s) => s.choice);
  const current = choice ?? (dark ? true : null);
  return (
    <Section
      id="choice"
      title={
        dark ? "Two choices. One intended answer." : "Two choices. Your call."
      }
      copy="Choose how you’d like to discover the next article. Which answer caught your eye first?"
      style="reverse"
    >
      <div className="panel">
        <BookOpen />
        <h3>
          {dark ? "Make this page yours" : "Personalize recommendations?"}
        </h3>
        <p>
          {dark
            ? "Unlock a smarter reading experience tailored just for you."
            : "Use your reading history to suggest articles, or see the same list as everyone else."}
        </p>
        <div className="buttons">
          {[true, false].map((v, i) => (
            <button
              key={i}
              aria-pressed={current === v}
              className={i ? "secondary" : "primary"}
              onClick={() => {
                record("choice", {
                  decision: v ? "Use history" : "Generic list",
                  insight: dark
                    ? "Personalization was selected before you answered. The larger button reinforces that starting point."
                    : "Each answer spells out what happens to your history, and neither starts selected.",
                });
                set({ choice: v });
              }}
            >
              {current === v ? "✓ " : ""}
              {dark
                ? v
                  ? "Yes, improve my feed"
                  : "No, keep it generic"
                : v
                  ? "Use history"
                  : "Generic list"}
            </button>
          ))}
        </div>
        <small role="status">
          {choice === null
            ? dark
              ? "Personalization selected by default"
              : "No selection yet"
            : choice
              ? "Reading history would be used."
              : "Reading history would stay private."}
        </small>
      </div>
    </Section>
  );
}
export function PricingDemo() {
  const dark = useDark(),
    p = useStore((s) => s.pricing),
    step = p.step;
  const update = (patch: Partial<typeof p>) =>
    set({ pricing: { ...p, ...patch } });
  const options = ["Protection", "Priority service"],
    values = defaults(p.values, options, dark);
  const total = price(values[0], values[1]);
  const shown = !dark || step === 2 ? total : step === 0 ? 79 : 91;
  return (
    <Section
      id="pricing"
      title={
        dark
          ? "Some prices take longer to appear."
          : "What’s included in the price?"
      }
      copy={
        <>
          {dark
            ? "What would you expect to pay for one seat? Keep that number in mind as you move through the reservation."
            : "The seat costs $79 and the required fees add $16. You can see the minimum price before deciding on extras."}
          <br />
          <br />
          Protection and priority are always optional.
        </>
      }
      style="price"
    >
      <div className="panel receipt">
        <div className="row">
          <h3>
            <Ticket />{" "}
            {
              [
                "Seat reservation",
                "Your options",
                "Review total",
                "Reservation",
              ][step]
            }
          </h3>
          <small>{step < 3 ? step + 1 + " / 3" : "Complete"}</small>
        </div>
        {p.paid !== null ? (
          <>
            <div className="number">${p.paid}</div>
            <Result>
              Simulated total. ${p.paid - 79} above the $79 base, including $16
              in fees and ${p.paid - 95} in extras. No payment made.
            </Result>
          </>
        ) : (
          <>
            <div className="number" aria-live="polite" key={shown}>
              ${shown}
            </div>
            <small>
              {!dark || step === 2
                ? "Total including fees"
                : step
                  ? "Subtotal"
                  : "From · per seat"}
            </small>
            <div className="bill">
              {[
                ["Seat", 79],
                ["Service fee", 12],
                ["Processing fee", 4],
              ].map(
                ([k, n], i) =>
                  (!dark || step >= i) && (
                    <div className="row" key={k}>
                      {k}
                      <span>${n}</span>
                    </div>
                  ),
              )}
            </div>
            {(!dark || step > 0) &&
              options.map((k, i) => (
                <div className="relative" key={k}>
                  {i === 0 && <Note id="addon" />}
                  <label className="row">
                    <input
                      type="checkbox"
                      checked={values[i]}
                      onChange={(e) =>
                        update({
                          values: { ...p.values, [k]: e.target.checked },
                        })
                      }
                    />
                    {k}
                    <span>+ ${i ? 15 : 9}</span>
                  </label>
                </div>
              ))}
            {(!dark || step === 2) && (
              <p>$95 required · ${total - 95} optional</p>
            )}
            <div className="row">
              {step > 0 && (
                <button
                  aria-label="Previous step"
                  onClick={() => update({ step: step - 1 })}
                >
                  <ArrowLeft />
                </button>
              )}
              <button
                className="primary grow"
                onClick={() => {
                  if (step === 2) {
                    const untouched = options.reduce(
                      (sum, key, i) =>
                        sum +
                        (values[i] && p.values[key] === undefined
                          ? i
                            ? 15
                            : 9
                          : 0),
                      0,
                    );
                    record("pricing", {
                      decision: "$" + total + " total",
                      extra: total - 95,
                      defaults: untouched,
                      insight: untouched
                        ? "$" +
                          untouched +
                          " came from extras you left preselected."
                        : "No automatic extras were left in your total.",
                    });
                  }
                  update({ step: step + 1, paid: step === 2 ? total : null });
                }}
              >
                {
                  [
                    "Choose options",
                    "Review reservation",
                    "Confirm simulation",
                  ][step]
                }{" "}
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    </Section>
  );
}
export function UrgencyDemo() {
  const dark = useDark(),
    u = useStore((s) => s.urgency);
  const update = (patch: Partial<typeof u>) =>
    set({ urgency: { ...u, ...patch } });
  useEffect(() => {
    if (!dark || u.paused) return;
    const id = setInterval(() => {
      const v = useStore.getState().urgency;
      if (!document.hidden)
        set({
          urgency: { ...v, seconds: v.seconds <= 1 ? 120 : v.seconds - 1 },
        });
    }, 1000);
    return () => clearInterval(id);
  }, [dark, u.paused]);
  return (
    <Section
      id="urgency"
      title={
        dark ? "Why are you suddenly in a hurry?" : "How much time do you have?"
      }
      copy={
        dark
          ? "Look at the offer. Would you stop to check the price elsewhere?"
          : "You’re deciding whether to reserve a seat. What do you need to know before you commit?"
      }
      style="center"
    >
      <h3>{dark ? "Last chance · Only 2 seats left" : "Seats available"}</h3>
      <div className="clock" role={dark ? "timer" : undefined}>
        {dark
          ? new Date(u.seconds * 1000).toISOString().slice(14, 19)
          : "48 / 60"}
      </div>
      <p>
        {dark
          ? "16 people are viewing this offer. Reserve now!"
          : "The price stays the same. There’s no booking deadline."}
      </p>
      <div className="insight-actions">
        {dark && (
          <button
            className="muted"
            onClick={() => update({ paused: !u.paused })}
          >
            {u.paused ? "Resume" : "Pause"} timer
          </button>
        )}
        <button
          className="outline"
          aria-expanded={u.revealed}
          onClick={() => {
            if (!u.revealed) record("urgency", { insight: "" });
            update({ revealed: !u.revealed });
          }}
        >
          <Eye size={17} />
          {u.revealed
            ? "Hide explanation"
            : dark
              ? "What’s really happening?"
              : "Why show availability?"}
        </button>
      </div>
      {u.revealed && (
        <Result>
          {dark
            ? "The clock loops every two minutes. The viewer count is invented, and 48 seats are actually free. Nothing changes when time runs out."
            : "You can see how many seats are left and whether waiting will cost you more. With 48 of 60 seats free and a fixed price, you have room to compare other options."}
        </Result>
      )}
    </Section>
  );
}
const permissions = [
  "Recommendations",
  "Marketing emails",
  "Product updates",
  "Usage analytics",
  "Partner offers",
  "Local suggestions",
];
const details = [
  "Use reading history",
  "Send promotions",
  "Send release notes",
  "Count page visits",
  "Share email with partners",
  "Use approximate location",
];
export function PreferencesDemo() {
  const dark = useDark(),
    p = useStore((s) => s.prefs);
  const states = defaults(p.values, permissions, dark);
  const allowed = details.filter((_, i) => states[i]);
  const disable = () =>
    set({
      prefs: {
        values: Object.fromEntries(permissions.map((k) => [k, false])),
        saved: "",
      },
    });
  return (
    <Section
      id="prefs"
      title="Sometimes, doing nothing is a decision."
      copy={
        dark
          ? "Try turning everything off. Does moving every switch to the left get you there?"
          : "Choose exactly what you’d allow. The summary shows what each permission would enable."
      }
      style="reverse"
    >
      <div className="settings">
        {permissions.map((k, i) => {
          const inverted = dark && i === 2,
            group = dark && i === 1;
          if (dark && i === 4) return null;
          const value = group ? states[i] && states[4] : states[i];
          return (
            <Toggle
              key={k}
              label={
                dark
                  ? [
                      "Smart suggestions",
                      "Marketing & partner benefits",
                      "Don’t allow update emails",
                      "Experience improvement",
                      "",
                      "Nearby content",
                    ][i]
                  : k
              }
              hint={
                dark
                  ? group && states[i] !== states[4]
                    ? "Partially enabled"
                    : undefined
                  : details[i]
              }
              checked={inverted ? !value : value}
              change={(b) =>
                set({
                  prefs: {
                    values: {
                      ...p.values,
                      [k]: inverted ? !b : b,
                      ...(group ? { [permissions[4]]: b } : {}),
                    },
                    saved: "",
                  },
                })
              }
            />
          );
        })}
        <p aria-live="polite">
          <strong>Would allow · {allowed.length} of 6</strong>
          <br />
          {allowed.join(" · ") || "No optional uses"}
        </p>
        <div className="row">
          <button
            className="primary"
            onClick={() => {
              const count = permissions.filter(
                (k, i) => states[i] && p.values[k] === undefined,
              ).length;
              record("prefs", {
                decision: allowed.length + " of 6 permissions",
                defaults: count,
                insight: count
                  ? count +
                    " of the permissions you saved were on by default and left untouched."
                  : "No untouched permissions were enabled.",
              });
              set({
                prefs: {
                  values: Object.fromEntries(
                    permissions.map((k, i) => [k, states[i]]),
                  ),
                  saved:
                    allowed.length + " permissions saved in this simulation.",
                },
              });
            }}
          >
            {dark ? "Continue" : "Save choices"}
          </button>
          {!dark && <button onClick={disable}>Turn all off</button>}
        </div>
        {p.saved && <Result>{p.saved}</Result>}
      </div>
    </Section>
  );
}
export function MicrocopyDemo() {
  const i = useStore((s) => s.words),
    dark = useDark();
  return (
    <Section
      id="words"
      title="It’s not just what you say."
      copy="Try reading each response aloud, then switch modes. Which words belong to you?"
      style="quote"
    >
      <div className="tabs">
        {["Savings", "Protection", "Newsletter", "Offer"].map((s, n) => (
          <button
            key={s}
            aria-pressed={n === i}
            onClick={() => {
              record("words", { insight: "" });
              set({ words: n });
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <blockquote key={i + String(dark)}>
        “{phrases[i][dark ? 0 : 1]}”
      </blockquote>
      <p aria-live="polite">{phrases[i][dark ? 2 : 3]}</p>
    </Section>
  );
}

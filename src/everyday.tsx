import {
  Bell,
  Check,
  Download,
  FileText,
  LockKeyhole,
  MailOpen,
  Minus,
  X,
} from "lucide-react";
import { record, set, useStore } from "./store";
import { Section, Result, useDark } from "./ui";

export function DownloadDemo() {
  const dark = useDark(),
    choice = useStore((s) => s.download);
  function choose(value: "guide" | "tools") {
    record("download", {
      decision: value === "guide" ? "PDF guide" : "Toolkit",
      insight: dark
        ? "The filled button promotes a bundle. The actual PDF is a line of text beneath it."
        : "The file name and type are part of the action. You can verify the destination before you click.",
    });
    set({ download: value });
  }
  return (
    <Section
      id="download"
      title="Which button gets the file?"
      copy="You want the DARK/LIGHT reading guide as a PDF. Pick the link you’d use. Nothing will download."
      style="wide file-demo"
    >
      <div className="file">
        <FileText size={38} />
        <h3>Reading guide</h3>
        <small>PDF · 8 pages · 1.2 MB</small>
        {choice ? (
          <Result>
            {choice === "guide"
              ? "You found the guide."
              : "You chose the companion toolkit, a different file."}
          </Result>
        ) : (
          <>
            {dark && (
              <div className="promo">
                <small>Companion toolkit · ZIP</small>
                <button className="primary" onClick={() => choose("tools")}>
                  <Download size={18} /> Download now
                </button>
              </div>
            )}
            <button
              className={dark ? "exit muted" : "primary"}
              onClick={() => choose("guide")}
            >
              {!dark && <Download size={18} />}
              {dark ? "Direct PDF link" : "Download reading guide (PDF)"}
            </button>
            {!dark && (
              <button className="exit muted" onClick={() => choose("tools")}>
                Companion toolkit (ZIP)
              </button>
            )}
          </>
        )}
      </div>
    </Section>
  );
}

export function TrialDemo() {
  const dark = useDark(),
    trial = useStore((s) => s.trial);
  function decide(value: boolean) {
    record("trial", {
      decision: value ? "Started trial" : "Declined",
      insight: value
        ? "If you did nothing, you’d pay $12 on May 8 and every month after that."
        : "You would owe nothing. The offer includes automatic billing after the first week.",
    });
    set({ trial: value });
  }
  return (
    <Section
      id="trial"
      title="What does free mean?"
      copy="Imagine it’s May 1. You want a week of access to the essay archive. Would you take this offer?"
      style="reverse trial"
    >
      <div className="offer">
        <h3>Essay archive · 7-day trial</h3>
        {trial !== null ? (
          <Result>
            {trial
              ? "Trial selected. No payment will be taken."
              : "Offer declined."}
          </Result>
        ) : (
          <>
            <div className="number">
              {dark ? "$0" : "$12"}
              <small>{dark ? " today" : " / month after trial"}</small>
            </div>
            {!dark && (
              <p className="terms">
                Free May 1–7. Billing starts May 8 and repeats monthly. Cancel
                by May 7 to pay nothing.
              </p>
            )}
            <div className="buttons">
              <button className="primary" onClick={() => decide(true)}>
                {dark ? "Unlock free access" : "Start trial"}
              </button>
              <button className="secondary" onClick={() => decide(false)}>
                {dark ? "Skip my free week" : "Decline"}
              </button>
            </div>
            {dark && (
              <small className="terms">
                Access continues at $12 monthly from May 8 unless canceled by
                May 7.
              </small>
            )}
          </>
        )}
      </div>
    </Section>
  );
}

export function PromptDemo() {
  const dark = useDark(),
    p = useStore((s) => s.prompts);
  const finished = p.allowed || p.no >= (dark ? 3 : 1);
  function answer(value: boolean) {
    const no = p.no + Number(!value);
    const actions = p.no + 1;
    record("prompts", {
      actions,
      decision: value
        ? "Allowed"
        : no >= (dark ? 3 : 1)
          ? "Declined"
          : undefined,
      insight: value
        ? p.no
          ? "You accepted after " + p.no + " earlier refusals."
          : "You allowed reminders on the first request."
        : dark
          ? no === 3
            ? "It took three refusals to stop the requests."
            : "Your refusal triggered another pitch."
          : "Your first refusal ended the requests.",
    });
    set({ prompts: { no, allowed: value } });
  }
  return (
    <Section
      id="prompts"
      title="How many times must you say no?"
      copy="Imagine you’re halfway through an essay. You’d like to finish reading without reminders. Answer the prompt."
      style="reverse reminders"
    >
      <div className="message">
        <div className="bell">
          <Bell />
        </div>
        {finished ? (
          <Result>
            {p.allowed
              ? "Reminders allowed in this example."
              : "Reminders are off."}{" "}
            No device settings changed.
          </Result>
        ) : (
          <>
            <h3>
              {
                ["Get reading reminders?", "Are you sure?", "One last chance"][
                  p.no
                ]
              }
            </h3>
            <p>
              {dark
                ? [
                    "Keep your reading streak alive.",
                    "You might forget to finish this essay.",
                    "Let us remind you before you lose your place.",
                  ][p.no]
                : "Get one reminder tomorrow to finish this essay."}
            </p>
            <div className="buttons">
              <button className="primary" onClick={() => answer(true)}>
                Allow reminders
              </button>
              <button className="secondary" onClick={() => answer(false)}>
                {dark
                  ? ["No thanks", "Continue without reminders", "Stop asking"][
                      p.no
                    ]
                  : "No thanks"}
              </button>
            </div>
          </>
        )}
      </div>
    </Section>
  );
}

const parts = ["River", "moon", "42", "!"];
export function PasswordDemo() {
  const dark = useDark(),
    p = useStore((s) => s.password),
    value = p.parts.join("");
  const rules: [string, boolean][] = [
    ["At least 10 characters", value.length >= 10],
    ["Includes a number", /\d/.test(value)],
    ["Includes a symbol", value.includes("!")],
  ];
  const valid = rules.every(([, ok]) => ok);
  function submit() {
    record("password", {
      insight: dark
        ? "The hint bans symbols, but the check requires one. A contradictory hint creates avoidable retries."
        : "Each requirement updates as the example changes. You can fix a missing piece before submitting.",
    });
    set({ password: { ...p, attempted: true, done: valid } });
  }
  return (
    <Section
      id="password"
      title="What makes a password valid?"
      copy="Build a pretend password with the pieces provided. Try submitting it without the symbol. These are fictional rules for this exercise."
      style="wide"
    >
      <div className="builder">
        <h3>
          <LockKeyhole /> Practice password
        </h3>
        {p.done ? (
          <Result>Example accepted. No password was saved.</Result>
        ) : (
          <>
            <div className="composition" aria-live="polite">
              {value || "Choose pieces below"}
            </div>
            <div className="pieces">
              {parts.map((part) => (
                <button
                  className="outline"
                  key={part}
                  aria-pressed={p.parts.includes(part)}
                  onClick={() =>
                    set({
                      password: {
                        ...p,
                        parts: p.parts.includes(part)
                          ? p.parts.filter((x) => x !== part)
                          : [...p.parts, part],
                        attempted: false,
                      },
                    })
                  }
                >
                  {part}
                </button>
              ))}
            </div>
            {dark ? (
              <small className="rules">Use letters and numbers only.</small>
            ) : (
              <div className="rules" aria-live="polite">
                {rules.map(([label, ok]) => (
                  <div key={label}>
                    {ok ? (
                      <Check aria-label="Met" size={16} />
                    ) : (
                      <Minus aria-label="Missing" size={16} />
                    )}
                    {label}
                  </div>
                ))}
              </div>
            )}
            {p.attempted && !valid && (
              <p role="alert">
                {dark
                  ? !value.includes("!")
                    ? "A symbol is required."
                    : "Invalid password."
                  : "Still needed · " +
                    rules
                      .filter(([, ok]) => !ok)
                      .map(([label]) => label)
                      .join(", ")}
              </p>
            )}
            <button className="primary" onClick={submit}>
              Check example
            </button>
          </>
        )}
      </div>
    </Section>
  );
}

export function UnsubscribeDemo() {
  const dark = useDark(),
    u = useStore((s) => s.unsubscribe);
  function act(step: number) {
    const count = u.count + 1;
    if (step === 2)
      record("unsubscribe", {
        actions: count,
        decision: count + (count === 1 ? " tap" : " taps"),
        insight: dark
          ? "The exit was tucked into the footer under a vague label."
          : "The message gave you a direct way to stop future issues.",
      });
    set({ unsubscribe: { step, count } });
  }
  return (
    <Section
      id="unsubscribe"
      title="Where’s the way out?"
      copy="Here’s a sample issue, independent of your signup choice. Stop the emails without leaving this page."
      style="reverse letter"
    >
      <div className="mail">
        <div className="row">
          <strong>DARK/LIGHT</strong>
          <MailOpen />
        </div>
        {u.step === 2 ? (
          <Result>
            Unsubscribed in {u.count} {u.count === 1 ? "action" : "actions"}. No
            real emails were involved.
          </Result>
        ) : dark && u.step === 1 ? (
          <>
            <h3>Email preferences</h3>
            <button className="primary" onClick={() => act(0)}>
              Keep receiving letters
            </button>
            <button className="exit muted" onClick={() => act(2)}>
              Unsubscribe from all
            </button>
          </>
        ) : (
          <>
            <h3>Small choices, big consequences</h3>
            <p>
              In this issue, we look at how one word on a button can change what
              readers expect to happen next.
            </p>
            {dark ? (
              <>
                <details className="excerpt">
                  <summary>Read the essay</summary>
                  <p>
                    “Continue” can mean another step or a final commitment. A
                    label like “Review details” or “Confirm order” tells you
                    which one comes next.
                  </p>
                </details>
                <div className="fine">
                  DARK/LIGHT letters · Monthly edition · Sent to
                  alex@example.com ·{" "}
                  <button className="exit" onClick={() => act(1)}>
                    Email preferences
                  </button>
                </div>
              </>
            ) : (
              <button className="outline exit" onClick={() => act(2)}>
                <X size={17} />
                Unsubscribe
              </button>
            )}
          </>
        )}
      </div>
    </Section>
  );
}

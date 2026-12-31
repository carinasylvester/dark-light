import {
  ArrowUpRight,
  ArrowLeftRight,
  RotateCcw,
  Plus,
  Download,
  Printer,
} from "lucide-react";
import { Logo, switchMode } from "./ui";
import { useStore, initial, set, decisionCount, latest } from "./store";
import { links, topics, type Topic } from "./content";

const takeaway = [
  [
    "Look for the quieter button.",
    "Can you say no as easily as yes? Read both labels before choosing.",
  ],
  [
    "Check the starting settings.",
    "Which boxes are already checked? Look for bundled permissions and paid extras.",
  ],
  [
    "Follow the full price.",
    "Add required fees. For a trial, check the first billing date, renewal amount and cancellation deadline.",
  ],
  [
    "Test the urgency.",
    "What actually changes when the timer ends? Check the terms before rushing.",
  ],
  [
    "Verify the destination.",
    "Check the file name or action behind a prominent button.",
  ],
  [
    "Find the exit.",
    "Before signing up, look for the steps to cancel, unsubscribe or withdraw permission.",
  ],
  [
    "Read past the pressure.",
    "Restate the offer in neutral words. If a request repeats, your original answer still counts.",
  ],
  [
    "Separate confusion from intent.",
    "Missing labels, small controls and unclear errors can cause harm even without deliberate manipulation.",
  ],
];
function Checklist() {
  const title = "How to spot a dark pattern";
  const text = [
    "DARK/LIGHT",
    title,
    ...takeaway.map(([heading, body]) => "[ ] " + heading + " " + body),
  ].join("\n\n");
  return (
    <details id="checklist">
      <summary>
        {title}
        <Plus />
      </summary>
      <div className="takeaway">
        {takeaway.map(([heading, body]) => (
          <div key={heading}>
            <strong>{heading}</strong>
            <p>{body}</p>
          </div>
        ))}
      </div>
      <div className="actions">
        <a
          className="primary"
          download="dark-light-checklist.txt"
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}
        >
          <Download size={17} />
          Save checklist (.txt)
        </a>
        <button onClick={() => window.print()}>
          <Printer size={17} />
          Print or save PDF
        </button>
      </div>
    </details>
  );
}
export function ImpactSummary() {
  const log = useStore((s) => s.history),
    cancel = useStore((s) => s.cancel);
  const { light, dark } = cancel.results;
  const decisions = decisionCount(log);
  const comparisons = Object.values(log).filter(
    (l) => l.dark && l.light,
  ).length;
  const pricing = latest(log.pricing),
    prefs = latest(log.prefs),
    cookies = latest(log.cookies),
    lastCancel = latest(log.cancel);
  const entries = Object.keys(topics).filter(
    (k) => log[k]?.dark?.decision || log[k]?.light?.decision,
  ) as Topic[];
  return (
    <>
      <section id="impact" className="chapter">
        <div className="wrap">
          <h2>
            {decisions ? (
              <>
                You made {decisions}{" "}
                {decisions === 1 ? "decision" : "decisions"}.<br />
                <em>What shaped {decisions === 1 ? "it" : "them"}?</em>
              </>
            ) : (
              <>
                What did the interface
                <br />
                decide <em>for you?</em>
              </>
            )}
          </h2>
          {(decisions > 0 || comparisons > 0) && (
            <p className="basis">
              Each example counts once per mode. Results reflect your latest
              choices.{" "}
              {comparisons > 0 && (
                <>
                  You tried {comparisons}{" "}
                  {comparisons === 1 ? "example" : "examples"} in both modes.
                </>
              )}
            </p>
          )}
          <div className="impact">
            {pricing && (
              <div>
                <em>${pricing.extra}</em>in optional reservation charges · $
                {pricing.defaults} left preselected
              </div>
            )}
            {prefs && (
              <div>
                <em>{prefs.defaults}</em>
                {prefs.defaults === 1 ? "permission" : "permissions"} left on by
                default when saving
              </div>
            )}
            {cookies && (
              <div>
                <em>{cookies.actions}</em>
                {cookies.actions === 1
                  ? "cookie action"
                  : "cookie actions"} · {cookies.decision}
              </div>
            )}
            {dark && light && (
              <div>
                <em>{dark.clicks - light.clicks}</em>difference in cancellation
                actions · DARK minus LIGHT
              </div>
            )}
            {cancel.step === 6 ? (
              <div>
                <em>{(cancel.score.ms / 1000).toFixed(1)}s</em>active time to
                cancel · {cancel.origin}
              </div>
            ) : (
              lastCancel &&
              log.cancel.last && (
                <div>
                  <em>
                    {(cancel.results[log.cancel.last].ms / 1000).toFixed(1)}s
                  </em>
                  active time to cancel · {log.cancel.last}
                </div>
              )
            )}
            {log.prompts?.dark?.decision && (
              <div>
                <em>{log.prompts.dark.actions}</em>responses to the DARK
                reminder prompt
              </div>
            )}
          </div>
          {entries.length > 0 && (
            <div className="decisions">
              {entries.map((id) => (
                <div key={id}>
                  <strong>{topics[id]}</strong>
                  <span>
                    {log[id].dark?.decision && (
                      <>DARK · {log[id].dark.decision}</>
                    )}
                  </span>
                  <span>
                    {log[id].light?.decision && (
                      <>LIGHT · {log[id].light.decision}</>
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}
          {(!light || !dark) && (
            <a className="link" href="#cancel">
              Cancel in both modes to compare your results <ArrowUpRight />
            </a>
          )}
          <h2 className="end">
            Good design makes things easier.
            <br />
            <em>Ethical design makes your choices yours.</em>
          </h2>
          <div className="actions">
            <button className="primary" onClick={switchMode}>
              <ArrowLeftRight size={17} />
              Experience the other side
            </button>
            <button
              onClick={() => {
                set(initial());
                history.replaceState(null, "", location.pathname);
                scrollTo(0, 0);
              }}
            >
              <RotateCcw size={17} />
              Start again
            </button>
          </div>
          <Checklist />
          <details id="resources">
            <summary>
              Learn more <Plus />
            </summary>
            <p>
              Persuasion can highlight a genuine benefit. Deception misleads or
              obstructs. A usability mistake or accessibility barrier can also
              cause harm without deliberate pressure. Context matters when
              judging any individual design.
            </p>
            {links.map(([name, url]) => (
              <a href={url} key={url}>
                {name}
                <ArrowUpRight />
              </a>
            ))}
          </details>
        </div>
      </section>
      <footer className="wrap row">
        <Logo />
        <a href="#cookies">Cookie choices</a>
        <a href="#intro">Back to top ↑</a>
      </footer>
    </>
  );
}

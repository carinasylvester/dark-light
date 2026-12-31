import { ArrowUpRight, ArrowLeftRight, RotateCcw, Plus } from "lucide-react";
import { Logo, switchMode } from "./ui";
import { useStore, initial, set } from "./store";
import { links } from "./content";
export function ImpactSummary() {
  const { switches, cookies, pricing, prefs, cancel } = useStore();
  const { light, dark } = cancel.results;
  return (
    <>
      <section id="impact" className="chapter">
        <div className="wrap">
          <h2>
            What did the interface
            <br />
            decide <em>for you?</em>
          </h2>
          <div className="impact">
            {switches > 0 && (
              <div>
                <em>{switches}</em>mode {switches === 1 ? "switch" : "switches"}{" "}
                this session
              </div>
            )}
            {pricing.paid !== null && (
              <div>
                <em>${pricing.paid - 95}</em>in optional reservation charges
              </div>
            )}
            {cookies.step === 2 && (
              <div>
                <em>{cookies.count}</em>cookie actions · {cookies.result}
              </div>
            )}
            {prefs.saved && (
              <div>
                <em>{Object.values(prefs.values).filter(Boolean).length}/6</em>
                optional permissions saved
              </div>
            )}
            {dark && light ? (
              <div>
                <em>{dark.clicks - light.clicks}</em>difference in cancellation
                actions · DARK minus LIGHT
              </div>
            ) : (
              cancel.step === 6 && (
                <div>
                  <em>{(cancel.score.ms / 1000).toFixed(1)}s</em>active time to
                  cancel · {cancel.origin}
                </div>
              )
            )}
          </div>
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

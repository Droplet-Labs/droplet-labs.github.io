import { fit } from "@/lib/constants";
import { Tick } from "@/components/kit";

// What the one-week Readiness Assessment looks at, as its own checklist.
const checks = [
  ["Several agents in production", true],
  ["Reasons to run some models yourself", true],
  ["AI cost known per customer", false],
  ["Model changes without regressions", false],
  ["A dedicated AI platform team", false],
] as const;

// Who it is for and who it is not, beside the assessment in a square frame.
export function Fit() {
  return (
    <section className="section" id="fit" aria-labelledby="fit-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <div className="section-head">
              <h2 id="fit-h">{fit.heading}</h2>
            </div>
            <p className="t-label">{fit.good.title}</p>
            <ul className="rows fit__rows">
              {fit.good.items.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="t-label fit__not">{fit.poor.title}</p>
            <ul className="rows fit__rows">
              {fit.poor.items.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="frame frame--square frame--lit span-6 start-7">
            <div className="stage stage--fade-b">
              <div className="at-rise to-edge" style={{ "--w": "400px", "--ay": "64px", "--ay-sm": "200px" } as React.CSSProperties}>
                <div
                  className="ui ui-panel ui-checks"
                  data-ui="checklist"
                  data-ui-still=""
                  role="img"
                  aria-label="A readiness assessment checklist with two of five items checked."
                >
                  <div className="ui-checks__head">
                    <div className="ui-title">Readiness assessment</div>
                    <span className="ui-spacer" />
                    <div className="ui-meta">2 of 5</div>
                  </div>
                  <div className="ui-checks__bar">
                    <i style={{ "--k": 0.4 } as React.CSSProperties} />
                  </div>
                  <ul className="ui-checks__list">
                    {checks.map(([label, done]) => (
                      <li className={done ? "ui-check is-done" : "ui-check"} key={label}>
                        <span className="ui-check__box">
                          <Tick />
                        </span>
                        <span className="ui-check__label">{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

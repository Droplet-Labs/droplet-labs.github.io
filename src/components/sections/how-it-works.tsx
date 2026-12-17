import { howWeWork } from "@/lib/constants";

// January 2027, Monday first: the assessment week, then a demo every Friday.
const weeks = [
  [[28, "out"], [29, "out"], [30, "out"], [31, "out"], [1, ""], [2, ""], [3, ""]],
  [[4, "is-start"], [5, "is-in"], [6, "is-in"], [7, "is-in"], [8, "is-end"], [9, ""], [10, ""]],
  [[11, ""], [12, ""], [13, ""], [14, ""], [15, "is-mark"], [16, ""], [17, ""]],
  [[18, ""], [19, ""], [20, ""], [21, ""], [22, "is-mark"], [23, ""], [24, ""]],
  [[25, ""], [26, ""], [27, ""], [28, ""], [29, "is-mark"], [30, ""], [31, ""]],
] as const;

const events = [
  [11, "Assessment readout", "Maturity, gaps and a scoped build plan"],
  [15, "Weekly demo", "Your engineers review what was built"],
  [22, "Weekly demo", "Running in your cloud account"],
] as const;

// split-text-left: the four steps as rows beside the calendar they make.
export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <div className="section-head">
              <h2 id="how-h">{howWeWork.heading}</h2>
            </div>
            <ol className="rows">
              {howWeWork.steps.map((step) => (
                <li key={step.title}>
                  <span className="rows__name">{step.title}</span>
                  <span className="rows__value muted">{step.terms}</span>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="frame frame--split frame--lit span-6 start-7">
            <div className="stage stage--fade-b">
              <div className="at-rise to-edge" style={{ "--w": "520px", "--ay": "48px" } as React.CSSProperties}>
                <div
                  className="ui ui-panel ui-calendar"
                  data-ui="calendar"
                  data-ui-still=""
                  data-start="4"
                  data-end="8"
                  data-month="Jan"
                  role="img"
                  aria-label="A calendar: the assessment in the first full week, then a demo every Friday of the build."
                >
                  <div className="ui-cal__head">
                    <div className="ui-cal__month">
                      January <span>2027</span>
                    </div>
                    <span className="ui-spacer" />
                    <span className="ui-chip ui-chip--plain ui-chip--ink">Assess: Jan 4 – 8</span>
                  </div>
                  <div className="ui-cal__dow" aria-hidden="true">
                    {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                  <div className="ui-cal__days" aria-hidden="true">
                    {weeks.flat().map(([day, state], i) =>
                      state === "out" ? (
                        <span className="ui-cal__d is-out" key={i}>
                          <b>{day}</b>
                        </span>
                      ) : (
                        <span className={`ui-cal__d ${state}`.trim()} data-d={day} key={i}>
                          <b>{day}</b>
                        </span>
                      )
                    )}
                  </div>
                  <div className="ui-cal__events" aria-hidden="true">
                    {events.map(([day, title, sub]) => (
                      <div className="ui-cal__ev" data-ev={day} key={day}>
                        <span className="ui-cal__date">
                          <b>{day}</b>
                          <i>Jan</i>
                        </span>
                        <span className="ui-cal__evtext">
                          <span className="ui-cal__evtitle">{title}</span>
                          <span className="ui-cal__evsub">{sub}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

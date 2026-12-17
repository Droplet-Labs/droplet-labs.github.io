import { platform } from "@/lib/constants";
import { CodeFragment } from "@/components/kit";

// Short tab labels for capabilities two to seven (the first is the platform
// section's own subject); each panel carries the v3 title and text.
const labels = [
  "Pick a mode",
  "Trace every cost",
  "Change models safely",
  "Measure quality",
  "Choose any model",
  "Run it yourself",
];
const files = [
  ["request.json", "REQ"],
  ["usage.json", "200"],
  ["rollout", "V2"],
  ["evaluation", "RUN"],
  ["routing", "MAP"],
  ["operations", "OPS"],
] as const;

// tabs-tour: six jobs, one at a time, in a frame that stays still. system.js
// shows a tab's panel and its screen together.
export function Capabilities() {
  const items = platform.capabilities.slice(1);
  return (
    <section className="section ground-surface" id="capabilities" aria-labelledby="capabilities-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <div className="section-head">
              <h2 id="capabilities-h">What every agent gets from the platform</h2>
            </div>
            <div className="tabs" role="tablist" aria-label="Platform capabilities">
              {labels.map((label, i) => (
                <button
                  key={label}
                  className="tab"
                  role="tab"
                  type="button"
                  id={`cap-tab-${i}`}
                  aria-selected={i === 0}
                  aria-controls={`cap-panel-${i} cap-screen-${i}`}
                >
                  {label}
                </button>
              ))}
            </div>
            {items.map((item, i) => (
              <div
                key={item.title}
                className="caps__panel stack-4"
                role="tabpanel"
                id={`cap-panel-${i}`}
                aria-labelledby={`cap-tab-${i}`}
                hidden={i !== 0}
              >
                <h3 className="t-card">{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <div className="frame frame--split frame--lit span-6 start-7">
            <div className="stage stage--fade-br">
              {items.map((item, i) => (
                <div
                  key={item.title}
                  className="at-rise to-edge"
                  id={`cap-screen-${i}`}
                  style={{ "--w": "520px", "--ay": "56px" } as React.CSSProperties}
                  hidden={i !== 0}
                >
                  <CodeFragment
                    file={files[i][0]}
                    lang={files[i][1]}
                    chip={item.exhibit.label}
                    lines={item.exhibit.lines}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

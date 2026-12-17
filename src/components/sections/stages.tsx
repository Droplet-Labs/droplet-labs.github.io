import { stages } from "@/lib/constants";
import { Diagram } from "@/components/kit";

// The five stages as labelled pills on a rising line (a column on a phone).
const names = ["One key", "Many providers", "In production", "Open models", "Your own models"];
const icons = ["ui:key", "ui:split", "ui:rocket", "ui:server", "ui:cpu"];
const path = {
  layout: "free",
  alt: "Five stages in order: one key, several providers, agents in production, open models on your own infrastructure, your own trained models.",
  nodes: names.map((label, i) => ({
    id: `s${i + 1}`,
    label,
    icon: icons[i],
    meta: `Stage ${i + 1}`,
    at: [0.16 + i * 0.17, 0.84 - i * 0.17],
    atCompact: [0.5, 0.1 + i * 0.2],
  })),
  edges: names.slice(1).map((_, i) => ({
    from: `s${i + 1}`,
    to: `s${i + 2}`,
    curve: "elbow",
  })),
};

// The five stages as rows; beside them a card whose panel draws the path.
export function Stages() {
  return (
    <section className="section ground-surface" id="stages" aria-labelledby="stages-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <div className="section-head">
              <h2 id="stages-h">{stages.heading}</h2>
            </div>
            <ol className="rows">
              {stages.items.map((stage, i) => (
                <li key={stage.lead}>
                  <span className="rows__name">{stage.lead}</span>
                  <span className="rows__value muted">Stage {i + 1}</span>
                  {stage.rest && <p>{stage.rest}</p>}
                </li>
              ))}
            </ol>
          </div>
          <article className="card card--row m-nolift span-6 start-7">
            <h3>{stages.hurtsNote}</h3>
            <p>{stages.carriedNote}</p>
            <div className="panel panel--flush">
              <Diagram spec={path} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

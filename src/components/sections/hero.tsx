import { HeroCurrents } from "@/components/hero-currents";
import { hero, type ExhibitLine } from "@/lib/constants";
import { BookCall, CodeFragment } from "@/components/kit";

// What the hero's window shows: one response from the platform, its usage
// record marked. Illustrative values, generic names.
const request: readonly ExhibitLine[] = [
  ["POST /v1/agents/ticket-summary/runs", "hl"],
  [""],
  ["{"],
  ['  "input": {'],
  ['    "ticket_id": 4821'],
  ["  },"],
  ['  "mode": "sync",'],
  ['  "attribution": {'],
  ['    "customer": "cus_4821",'],
  ['    "feature": "inbox-summary",'],
  ['    "team": "support"'],
  ["  }"],
  ["}"],
  [""],
  ["# the same request for every agent", "note"],
  ["# only input and output differ", "note"],
];

const response: readonly ExhibitLine[] = [
  ["{"],
  ['  "run_id": "run_9f2c",'],
  ['  "status": "completed",'],
  ['  "output": { … },'],
  ['  "usage": {', "hl"],
  ['    "input_tokens": 1840,', "hl"],
  ['    "output_tokens": 212,', "hl"],
  ['    "cost_usd": 0.0061,', "hl"],
  ['    "model": "claude-sonnet-5-5",', "hl"],
  ['    "agent_version": "v2",', "hl"],
  ['    "latency_ms": 930', "hl"],
  ["  },", "hl"],
  ['  "attribution": {'],
  ['    "customer": "cus_4821",'],
  ['    "feature": "inbox-summary",'],
  ['    "team": "support"'],
  ["  }"],
  ["}"],
];

// The dealt `centred` hero: the headline and two buttons on the page axis,
// then one window rising out of a lit frame that fades into the ground.
export function Hero() {
  return (
    <section
      className="hero hero--centred"
      data-enter=""
      aria-labelledby="hero-h"
    >
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <h1 id="hero-h">{hero.headline}</h1>
            <p className="hero__lead">{hero.lead}</p>
            <div className="btn-row">
              <BookCall position="hero" />
              <a className="btn btn--secondary" href={hero.secondary.href}>
                {hero.secondary.label}
              </a>
            </div>
          </div>
          <div
            className="hero__window"
            role="img"
            aria-label={hero.windowAlt}
          >
            <HeroCurrents />
            <div className="ly-piece" aria-hidden="true">
              <div className="ui hero-win" data-ui-pause-host="">
                <CodeFragment file="request.json" lang="POST" chip="sync" lines={request} />
                <CodeFragment file="response.json" lang="200" chip="930 ms" lines={response} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

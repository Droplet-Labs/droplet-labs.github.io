import { platform } from "@/lib/constants";
import { CodeFragment } from "@/components/kit";

// The agents the list pane shows: generic names, the platform's own states.
const agents = [
  ["TS", "ticket-summary", "v2 · Claude Sonnet", "Live", "", "2m"],
  ["IE", "invoice-extract", "v5 · your fine-tuned model", "Live", "", "4m"],
  ["RD", "reply-draft", "v3 · Llama, self-hosted, 20% of traffic", "Rolling out", "is-you", "6m"],
  ["CT", "contract-terms", "v1 · GPT", "Live", "", "11m"],
  ["IN", "intent-router", "v7 · Mistral, self-hosted", "Live", "", "12m"],
  ["KB", "kb-answer", "v4 · Gemini Flash", "Evaluating", "is-you", "19m"],
  ["TR", "translate-reply", "v2 · Llama, self-hosted", "Live", "", "24m"],
  ["CS", "call-summary", "v1 · Claude Haiku", "Live", "", "31m"],
  ["OC", "order-check", "v3 · your fine-tuned model", "Rolled back", "is-done", "44m"],
  ["QA", "qa-review", "v2 · Gemini Pro", "Live", "", "52m"],
] as const;

const words = [
  "One endpoint",
  "Sync",
  "Streaming",
  "Background jobs",
  "Callbacks",
  "Cost per customer",
  "Versioning",
  "Gradual rollout",
  "Rollback",
  "Evaluation",
  "Hosted models",
  "Open models",
  "Fine-tuned models",
  "Runbooks",
];

// app-frame: the platform shown whole, once: the agents beside one open run.
export function Platform() {
  const contract = platform.capabilities[0];
  return (
    <section className="section ground-inverse" id="platform" aria-labelledby="platform-h" style={{ "--hm": 2 } as React.CSSProperties}>
      <div className="wrap">
        <div className="grid grid--top">
          <h2 className="span-5" id="platform-h">
            {platform.heading}
          </h2>
          <div className="span-6 start-7 stack-4">
            <p className="muted">
              <strong>{contract.title}.</strong> {contract.body}
            </p>
            <a className="link" href="#capabilities">
              See what every agent gets
            </a>
          </div>
        </div>
        <div
          className="ui app fill"
          role="img"
          aria-label="The platform's console: a list of agents with their versions and models, beside one run's request and response."
          data-ui-pause-host=""
        >
          <div className="app__pane app__pane--list">
            <div className="ui ui-panel ui-win" data-ui="window" data-ui-still="">
              <div className="ui-win__bar">
                <span className="ui-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ui-win__crumb">
                  Platform <i>/</i> <b>Agents</b>
                </span>
                <span className="ui-spacer" />
              </div>
              <div className="ui-win__body">
                <nav className="ui-win__side" aria-hidden="true">
                  <span className="ui-win__nav is-on">
                    Agents<em>10</em>
                  </span>
                  <span className="ui-win__nav">Runs</span>
                  <span className="ui-win__nav">Versions</span>
                  <span className="ui-win__nav">Evaluations</span>
                  <span className="ui-win__label">Teams</span>
                  <span className="ui-win__nav">
                    <span className="ui-win__hash">#</span>Support
                  </span>
                  <span className="ui-win__nav">
                    <span className="ui-win__hash">#</span>Billing
                  </span>
                </nav>
                <div className="ui-win__main">
                  <div className="ui-win__cols" aria-hidden="true">
                    <span>Agent</span>
                    <span>Version and model</span>
                    <span>Status</span>
                    <span>Last run</span>
                  </div>
                  <ul className="ui-win__rows">
                    {agents.map(([initials, name, detail, status, state, age], i) => (
                      <li className="ui-win__row" key={name}>
                        <span className="ui-avatar" data-tone={(i % 5) + 1}>
                          {initials}
                        </span>
                        <span className="ui-win__who">{name}</span>
                        <span className="ui-win__sub">{detail}</span>
                        <span className={`ui-win__st ${state}`.trim()}>{status}</span>
                        <span className="ui-win__age">{age}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="app__pane app__pane--open">
            <CodeFragment
              file="ticket-summary · run_9f2c"
              lang="RUN"
              chip="completed"
              lines={[
                ...contract.exhibit.lines,
                [""],
                ["# the same record on every response", "note"],
                ['"usage": {'],
                ['  "input_tokens": 1840,'],
                ['  "output_tokens": 212,'],
                ['  "cost_usd": 0.0061,'],
                ['  "model": "claude-sonnet-5-5",'],
                ['  "agent_version": "v2",'],
                ['  "latency_ms": 930'],
                ["}"],
              ]}
            />
          </div>
        </div>
        <div className="platform__words" data-moment="marquee-row" data-moment-opts='{"speed": 32, "gap": 32}'>
          <ul className="mo-mq__track" data-edge-free="">
            {words.map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

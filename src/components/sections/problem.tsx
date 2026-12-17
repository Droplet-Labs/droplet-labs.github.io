import { problem, type ExhibitLine } from "@/lib/constants";
import { CodeFragment, Diagram } from "@/components/kit";

const threeApis: readonly ExhibitLine[] = [
  ["# summaries", "note"],
  ["POST /summarize", "hl"],
  ['  { "text": "…", "lang": "en" }'],
  ["# invoice extraction", "note"],
  ["POST /api/v2/extract"],
  ['  { "file_url": "…" }'],
  ["# reply drafts", "note"],
  ["POST /drafts/create"],
  ['  { "ticket": 4821 }'],
];

const providers = {
  layout: "hub",
  alt: "One product sending customer data to Anthropic, OpenAI, Gemini, Deepgram and Pinecone.",
  center: { label: "Your product", icon: "ui:app-window" },
  spokes: [
    { label: "Anthropic", icon: "anthropic" },
    { label: "OpenAI", icon: "openai" },
    { label: "Gemini", icon: "gemini" },
    { label: "Deepgram", icon: "deepgram" },
    { label: "Pinecone", icon: "pinecone" },
  ],
};

const bars = [71, 79, 75, 83, 78, 86, 82, 90, 85, 94, 89, 97, 93, 104];

// features-2x2 as two screens (.g2): the four pains, each with a small
// picture of it. The visuals are illustrative.
export function Problem() {
  const [api, bill, quality, data] = problem.pains;
  return (
    <section className="section g2" id="problem" aria-labelledby="problem-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="problem-h">
              {problem.heading}
            </h2>
            <p>
              {problem.intro} {problem.close}
            </p>
          </div>
          <div className="grid">
            <article className="card card--row m-nolift span-6">
              <h3>{api.title}</h3>
              <p>{api.body}</p>
              <div className="panel panel--flush">
                <div className="stage stage--fade-b">
                  <div
                    className="at-rise fit"
                    style={{ "--fit-max": "400px", "--ax": "max(24px, 50% - 200px)", "--ay": "40px", "--ay-sm": "16px" } as React.CSSProperties}
                  >
                    <CodeFragment file="three services" lang="API" chip="3 contracts" lines={threeApis} />
                  </div>
                </div>
              </div>
            </article>
            <article className="card card--row m-nolift span-6">
              <h3>{bill.title}</h3>
              <p>{bill.body}</p>
              <div className="panel panel--flush">
                <div className="stage stage--fade-b">
                  <div
                    className="at-rise fit to-edge"
                    style={{ "--fit-max": "420px", "--ax": "max(24px, 50% - 210px)", "--ay": "40px", "--ay-sm": "16px" } as React.CSSProperties}
                  >
                    <div className="ui ui-panel ui-stat" data-ui="stat" data-ui-opts='{"fill":true}' data-from="18" data-to="31" data-suffix="%">
                      <div className="ui-stat__head">
                        <div className="ui-stat__top">
                          <span className="ui-stat__label">Anthropic + OpenAI + Gemini</span>
                          <span className="ui-stat__range">This month</span>
                        </div>
                        <div className="ui-stat__line">
                          <span className="ui-stat__num" data-stat-num="">31%</span>
                          <span className="ui-stat__sub">more than last month, by customer unknown</span>
                        </div>
                      </div>
                      <div className="ui-stat__chart">
                        <svg className="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                          <path className="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400" />
                          <path className="ui-stat__cover" fillRule="evenodd" d="" />
                          <g className="ui-stat__bars">
                            {bars.map((h, i) => (
                              <rect key={i} rx="3" x={(i * 29.14).toFixed(2)} y={120 - h} width="21.14" height={h} />
                            ))}
                          </g>
                        </svg>
                        <div className="ui-stat__axis" aria-hidden="true">
                          <span>Week 1</span>
                          <span>Week 2</span>
                          <span>Today</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="grid">
          <article className="card card--row m-nolift span-6">
            <h3>{quality.title}</h3>
            <p>{quality.body}</p>
            <div className="panel panel--flush">
              <div className="stage stage--fade-b">
                <div
                  className="at-rise fit"
                  style={{ "--fit-max": "400px", "--ax": "max(24px, 50% - 200px)", "--ay": "40px", "--ay-sm": "16px" } as React.CSSProperties}
                >
                  <div className="ui ui-notify" data-ui="notify" data-ui-still="">
                    <ul className="ui-notify__list">
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="3">MK</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">Support ticket 4821<time>now</time></span>
                          <span className="ui-note__body">“The summaries got worse this week.”</span>
                        </span>
                        <span className="ui-btn ui-btn--sm ui-note__btn">Open</span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="5">RD</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">Prompt edited in production<time>6d</time></span>
                          <span className="ui-note__body">reply-draft, no evaluation run</span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="1">JS</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">Model swapped<time>9d</time></span>
                          <span className="ui-note__body">ticket-summary, nobody compared answers</span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="2">AP</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">Evaluation skipped<time>12d</time></span>
                          <span className="ui-note__body">invoice-extract, no test set yet</span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="4">LT</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">Provider updated its default model<time>15d</time></span>
                          <span className="ui-note__body">Served to every agent, unannounced</span>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="card card--row m-nolift span-6">
            <h3>{data.title}</h3>
            <p>{data.body}</p>
            <div className="panel panel--flush">
              <Diagram spec={providers} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

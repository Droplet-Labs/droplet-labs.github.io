// The one booking URL every "Book a call" button uses.
// TODO(owner): replace with the branded booking URL (e.g. https://calendly.com/dropletlabs/30min).
export const CALENDLY_URL = "https://calendly.com/madhanmohankishan/30min";

export const CONTACT_EMAIL = "hello@dropletlabs.co";

export const SITE_URL = "https://dropletlabs.co";

// Plausible site domain. Analytics only loads in production builds.
// TODO(owner): confirm Plausible as the provider and add this domain in Plausible.
export const ANALYTICS_DOMAIN =
  process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "dropletlabs.co";

// Typical build length, shown in the hero, the process steps and the FAQ.
export const TYPICAL_BUILD_WEEKS = "4–6";

// Optional pricing line, e.g. "Assessments start at $X." Appended to the
// pricing FAQ answer when set.
export const PRICING_NOTE: string | null = null;

// Optional line for the "Do you build agents?" answer, e.g. "We'll move one
// of your existing agents onto the platform during the build to prove it end
// to end." Left out while null.
export const MIGRATE_AGENT_NOTE: string | null = null;

// Founder/proof section. The whole section stays hidden until at least one
// of these is filled in and cleared for publishing.
export const FOUNDERS: readonly { name: string; line: string }[] = [];
export const PROOF_LINE: string | null = null;

// Optional areaServed for the JSON-LD, e.g. "Worldwide". Omitted while null.
export const AREA_SERVED: string | null = null;

// Optional founder LinkedIn URLs for the JSON-LD sameAs list.
export const FOUNDER_PROFILES: readonly string[] = [];

export const BRAND = "Droplet Labs";

export const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "How we work", href: "#how-it-works" },
  { label: "Who it's for", href: "#fit" },
  { label: "FAQ", href: "#faq" },
] as const;

export const BOOK_CALL_LABEL = "Book a call";
export const BOOK_CALL_LONG_LABEL = "Book a 30-minute call";

export const hero = {
  headline: "The agent is the easy part.",
  lead: `What takes the time is the platform underneath it. We build that AI platform for SaaS and product companies, in your cloud, typically in ${TYPICAL_BUILD_WEEKS} weeks.`,
  secondary: { label: "See the platform", href: "#platform" },
  windowAlt:
    "A response from the platform: the agent's output and a usage record with tokens, cost, model, version and latency.",
} as const;

export const problem = {
  heading: "Every new AI feature rebuilds the same plumbing.",
  intro: "The first AI feature ships fast. By the third, the cracks show.",
  // Each v3 pain, split into a one-line card title and the rest of its sentence.
  pains: [
    {
      title: "Each agent has its own API, logging and error handling",
      body: "Product teams integrate each one from scratch.",
    },
    {
      title: "The AI bill keeps growing",
      body: "And nobody can say which customer or feature is driving it.",
    },
    {
      title: "A prompt or model change quietly made answers worse",
      body: "And you found out from a customer.",
    },
    {
      title: "An enterprise prospect asks where their data goes",
      body: "And the honest answer is “to several providers.”",
    },
  ],
  close:
    "None of this is the AI feature itself. All of it slows down every feature you ship next.",
} as const;

// One line of an exhibit. "hl" marks the lines the capability is about,
// "note" is a comment line.
export type ExhibitLine = readonly [text: string, kind?: "hl" | "note"];

export type Capability = {
  title: string;
  body: string;
  exhibit: { label: string; lines: readonly ExhibitLine[] };
};

// The exhibits are illustrative: generic agent, model and field names, no
// vendor or tool names (see the positioning rules in the project brief).
export const platform: {
  heading: string;
  exhibitNote: string;
  capabilities: readonly Capability[];
} = {
  heading:
    "One AI platform for your whole product, not one\u2011off services per agent.",
  exhibitNote:
    "Illustrative example. The real contract is designed around your product.",
  capabilities: [
    {
      title: "One endpoint for every agent",
      body: "Every agent sits behind a single, stable contract. Only the agent-specific input and output change. Adding agent #20 doesn't mean building API #20.",
      exhibit: {
        label: "the contract",
        lines: [
          ["POST /v1/agents/ticket-summary/runs", "hl"],
          ["POST /v1/agents/invoice-extract/runs", "hl"],
          ["POST /v1/agents/reply-draft/runs", "hl"],
          [""],
          ["# request: the same for every agent", "note"],
          ["{"],
          ['  "input": { … specific to the agent … },'],
          ['  "mode": "sync",'],
          ['  "attribution": { "customer": "cus_4821" }'],
          ["}"],
          [""],
          ["# response: the same for every agent", "note"],
          ["{"],
          ['  "run_id": "run_9f2c",'],
          ['  "status": "completed",'],
          ['  "output": { … specific to the agent … },'],
          ['  "usage": { … }'],
          ["}"],
        ],
      },
    },
    {
      title: "Sync, streaming and background, built in",
      body: "Instant responses for quick actions, token-by-token streaming for chat, and long-running jobs that post results back to your app when they finish. Your product teams pick a mode; the platform handles the rest.",
      exhibit: {
        label: "execution modes",
        lines: [
          ["# quick actions: answer in the response", "note"],
          ['"mode": "sync"', "hl"],
          [""],
          ["# chat: tokens arrive as generated", "note"],
          ['"mode": "stream"', "hl"],
          [""],
          ["# long jobs: result posted to your app", "note"],
          ['"mode": "async",', "hl"],
          ['"callback_url": "https://app.example.com/ai"', "hl"],
        ],
      },
    },
    {
      title: "Cost and usage on every response",
      body: "Every call returns the same usage record: tokens, cost, model, version and latency. Attribute spend to each customer, feature or team, then set prices, budgets and quotas with real numbers.",
      exhibit: {
        label: "usage record",
        lines: [
          ['"usage": {', "hl"],
          ['  "input_tokens": 1840,', "hl"],
          ['  "output_tokens": 212,', "hl"],
          ['  "cost_usd": 0.0061,', "hl"],
          ['  "model": "claude-sonnet-5-5",', "hl"],
          ['  "agent_version": "v2",', "hl"],
          ['  "latency_ms": 930', "hl"],
          ["},", "hl"],
          ['"attribution": {'],
          ['  "customer": "cus_4821",'],
          ['  "feature": "inbox-summary",'],
          ['  "team": "support"'],
          ["}"],
        ],
      },
    },
    {
      title: "Safe model and prompt changes",
      body: "Agents are versioned. Run v1 and v2 side by side on different models, compare them, shift traffic gradually and roll back in one step.",
      exhibit: {
        label: "versions and rollout",
        lines: [
          ["agent: ticket-summary"],
          [""],
          ["ver  model         traffic", "note"],
          ["v1   claude-sonnet-5-5  80%"],
          ["v2   llama-self-hosted  20%   rolling out", "hl"],
          [""],
          ["# rollback: all traffic to v1, one step", "note"],
        ],
      },
    },
    {
      title: "Quality you can measure",
      body: "Evaluate each agent against test sets built from your own data before it ships. Regressions show up in a report, not in a support ticket.",
      exhibit: {
        label: "evaluation report",
        lines: [
          ["ticket-summary: v1 compared with v2"],
          ["# test set: 240 cases from your own data", "note"],
          [""],
          ["                v1      v2", "note"],
          ["faithfulness    0.94    0.95"],
          ["valid format    100%    100%"],
          ["tone            0.91    0.84   regression", "hl"],
          [""],
          ["release of v2: held", "hl"],
        ],
      },
    },
    {
      title: "Any model, chosen per task",
      body: "Anthropic, OpenAI or Gemini, open models such as Llama on your own infrastructure, and your own fine-tuned models, all behind the same interface. Keys, quotas, routing and audit in one place, so you decide which requests go to which provider and which stay on models you run yourself.",
      exhibit: {
        label: "routing",
        lines: [
          ["task             model", "note"],
          ["summaries        Claude Sonnet", "hl"],
          ["classification   Llama, self-hosted", "hl"],
          ["extraction       your fine-tuned model", "hl"],
          [""],
          ["# keys, quotas, routing, audit: one place", "note"],
        ],
      },
    },
    {
      title: "Built for your team to run",
      body: "Dashboards, alerts, runbooks and on-call procedures that fit the observability you already use.",
      exhibit: {
        label: "operations",
        lines: [
          ["alert    ticket-summary p95 latency > 4s", "hl"],
          ["         for 10 minutes", "hl"],
          ["route    your on-call rotation"],
          ["runbook  runbooks/agent-latency.md"],
          [""],
          ["# cost, latency and errors per agent,", "note"],
          ["# in the dashboards you already use", "note"],
        ],
      },
    },
  ],
};

export const stages = {
  heading: "Where you are, and where you're going",
  intro: "Most product teams go through the same stages as AI usage grows:",
  // "hurts" marks the stages where teams feel the problem; "carried" the
  // ones the platform takes them through later.
  items: [
    { lead: "One provider, one key.", rest: "Fast to start.", mark: null },
    {
      lead: "Several providers and agents.",
      rest: "Keys, bills and logs sprawl, and costs can't be traced.",
      mark: "hurts",
    },
    {
      lead: "Agents in production.",
      rest: "You need versioning, safe rollouts and evaluation.",
      mark: "hurts",
    },
    {
      lead: "Cost, latency or data rules push you to run open models on your own infrastructure.",
      rest: "",
      mark: "carried",
    },
    {
      lead: "You have enough proprietary data to train and serve your own models.",
      rest: "",
      mark: "carried",
    },
  ],
  hurtsNote: "Stage 2 or 3 is where this starts to hurt.",
  carriedNote: "What we build carries you through 4 and 5 without a rewrite.",
} as const;

export const howWeWork = {
  heading: "How we work",
  steps: [
    {
      title: "Assess",
      terms: "1 week, fixed fee",
      description:
        "We review your current AI features, spend and architecture. You get a maturity assessment, the gaps in cost and quality visibility, and a scoped build plan, whether or not you build with us.",
    },
    {
      title: "Build",
      terms: `Typically ${TYPICAL_BUILD_WEEKS} weeks, fixed scope`,
      description:
        "Built in your cloud account, with weekly demos. Your engineers see and review everything as it's built.",
    },
    {
      title: "Hand over and train",
      terms: null,
      description:
        "Documentation, runbooks and hands-on sessions until your team runs it on its own.",
    },
    {
      title: "Support",
      terms: "Optional",
      description:
        "Ongoing help with evaluation, new agents, model upgrades and scaling.",
    },
  ],
} as const;

export const owned = {
  heading: "What you own at the end",
  items: [
    "All code in your repository, infrastructure defined as code",
    "A platform running in your cloud account. Your data never passes through us.",
    "Evaluation tooling, dashboards and runbooks",
    "No licence fees and no proprietary Droplet Labs software, so nothing to renew",
    "Built on widely used open-source components, so your team can maintain it and hire for it",
  ],
} as const;

export const proof = {
  heading: "Built by people who've run this in production",
} as const;

export const fit = {
  heading: "Who it's for",
  good: {
    title: "A good fit if you:",
    items: [
      "Run, or plan to run, several AI features or agents in production",
      "Need to know what AI costs per customer or feature",
      "Have to change models or prompts without breaking things",
      "Have cost, latency, data or compliance reasons to run some models yourself",
      "Have strong engineers but no dedicated AI platform team",
    ],
  },
  poor: {
    title: "Probably not a fit if you:",
    items: [
      "Have one AI feature on one hosted API and are happy with it",
      "Want someone to build the agents themselves. We build the platform they run on.",
    ],
  },
} as const;

const join = (...parts: (string | null)[]) => parts.filter(Boolean).join(" ");

// Answers are plain strings: the FAQPage JSON-LD is built from this list.
export const faq = {
  heading: "FAQ",
  lead: "Not answered here? Bring it to the call, or write to us.",
  items: [
    {
      q: "Why not just use a managed AI platform from our cloud provider?",
      a: "You may well use parts of one, and the platform can be built on top of them. What we add is the layer your product actually talks to: one contract, cost per customer, versioning and evaluation, designed around your product so you're not locked into any single provider.",
    },
    {
      q: "Why not build it ourselves?",
      a: "You can. It's usually months of work, and it pulls your best engineers off product work. We do it as a fixed-scope build in weeks, and your team learns it as we go.",
    },
    {
      q: "Can our team maintain it after you leave?",
      a: "Yes. That's the point of the handover. It's built on widely used open-source components, documented, and your engineers work on it with us during the build.",
    },
    {
      q: "What's it built on?",
      a: "Proven open-source components and your cloud's native services. We'll walk you through the exact stack and how we keep its dependencies secure on the call.",
    },
    {
      q: "Which clouds do you support?",
      a: "AWS, GCP and Azure. On-prem and hybrid by discussion. It works with your existing Kubernetes and observability setup.",
    },
    {
      q: "Do you build agents?",
      a: join(
        "No, your team does. We build the platform they run on.",
        MIGRATE_AGENT_NOTE
      ),
    },
    {
      q: "How long does it take, and how is it priced?",
      a: join(
        "The assessment takes one week for a fixed fee.",
        `A typical build is ${TYPICAL_BUILD_WEEKS} weeks at a fixed price agreed after the assessment.`,
        PRICING_NOTE
      ),
    },
  ],
};

// The close's heading is the first eight words of the v3 line; the kit's
// close takes eight at most, so "not another one-off" opens the line under it.
export const closing = {
  heading: "Ship your next AI feature on a platform",
  body: "Not another one\u2011off. A 30-minute call. Bring your current setup; we'll tell you honestly whether you need us yet.",
} as const;

export const footer = {
  lede: "AI platforms, built in your cloud.",
  columns: [
    {
      title: "Platform",
      links: [
        { label: "The platform", href: "#platform" },
        { label: "Capabilities", href: "#capabilities" },
      ],
    },
    {
      title: "How we work",
      links: [
        { label: "Stages", href: "#stages" },
        { label: "Process", href: "#how-it-works" },
      ],
    },
    {
      title: "Who it's for",
      links: [
        { label: "Fit", href: "#fit" },
        { label: "What you own", href: "#owned" },
      ],
    },
    {
      title: "FAQ",
      links: [
        { label: "Questions", href: "#faq" },
        { label: "The problem", href: "#problem" },
      ],
    },
  ],
} as const;

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/droplet-labs/",
  },
] as const;

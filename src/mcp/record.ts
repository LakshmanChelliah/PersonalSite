// The evidence record behind the agent server (/mcp) and the homepage.
// Rule: every claim names its source. If the résumé doesn't back a line, it doesn't go in.

export type Evidence = {
  id: string;
  claim: string;
  where: string;
  when: string;
  source: "Résumé" | "Live site" | "Source code";
  link?: string;
  /** Controlled vocabulary. find_evidence matches on these only, never on the prose. */
  tags: string[];
};

export const evidence: Evidence[] = [
  {
    id: "gdms-agent-context",
    claim:
      "Builds reusable agent context, prompts, runbooks and guardrails so AI-assisted work is repeatable across repos.",
    where: "General Dynamics Mission Systems–Canada",
    when: "May 2026 to now",
    source: "Résumé",
    tags: ["ai agents", "guardrails", "runbooks", "prompts", "agent context", "governance"],
  },
  {
    id: "gdms-agent-workflow",
    claim:
      "Uses approved enterprise AI agents across code analysis, debugging, implementation, review, test and CI/CD.",
    where: "General Dynamics Mission Systems–Canada",
    when: "May 2026 to now",
    source: "Résumé",
    tags: ["ai agents", "ci/cd", "debugging", "code review", "testing"],
  },
  {
    id: "gdms-review",
    claim:
      "Keeps human review and traceability: AI-assisted changes pass code review, reproducible builds and bench validation.",
    where: "General Dynamics Mission Systems–Canada",
    when: "May 2026 to now",
    source: "Résumé",
    tags: ["ai agents", "code review", "governance", "traceability", "guardrails", "testing"],
  },
  {
    id: "gdms-embedded",
    claim:
      "Develops C/C++ for embedded Linux FPGA/SoC platforms: video over IP (H.264, MPEG-TS) and built-in tests.",
    where: "General Dynamics Mission Systems–Canada",
    when: "May 2026 to now",
    source: "Résumé",
    tags: ["c", "c++", "embedded", "linux", "fpga", "h.264", "testing"],
  },
  {
    id: "firmware-agent",
    claim:
      "Built an AI-assisted headless Ghidra pipeline to reverse-engineer PowerPC engine-controller firmware. Function discovery takes 60% less time.",
    where: "Personal project",
    when: "March 2026 to now",
    source: "Résumé",
    tags: ["ai agents", "automation", "python", "ghidra", "reverse engineering", "firmware", "cursor"],
  },
  {
    id: "iot-briefs",
    claim:
      "Built a neural-net detector for IoT on-off attacks, with an LLM layer that explains each SHAP attribution in plain language.",
    where: "Carleton capstone, team project",
    when: "September 2025 to April 2026",
    source: "Résumé",
    tags: ["llm", "machine learning", "python", "shap", "security", "neural networks"],
  },
  {
    id: "blackberry-llm",
    claim:
      "Evaluated and proposed lightweight Hugging Face LLMs that turn system logs into plain-language summaries for executives.",
    where: "BlackBerry",
    when: "January to April 2024",
    source: "Résumé",
    tags: ["llm", "evals", "hugging face", "machine learning", "logs"],
  },
  {
    id: "blackberry-automation",
    claim:
      "Automated Microsoft 365 and Azure license audits, and built a Python pipeline that turns Salesforce data into model-ready datasets.",
    where: "BlackBerry",
    when: "January to April 2024",
    source: "Résumé",
    tags: ["automation", "python", "azure", "salesforce", "data pipelines"],
  },
  {
    id: "ciena-automation",
    claim:
      "Built a Python suite that measures boot times across modules, and a log-trace analyzer that alerts engineers to anomalies.",
    where: "Ciena",
    when: "2023 and 2024, two co-op terms",
    source: "Résumé",
    tags: ["automation", "python", "logs", "observability", "testing"],
  },
  {
    id: "ciena-firmware",
    claim:
      "Hardened 6500 RLS firmware in C/C++ on VxWorks by fixing Coverity-flagged overflows and leaks, and added fault logging.",
    where: "Ciena",
    when: "2023 and 2024, two co-op terms",
    source: "Résumé",
    tags: ["c", "c++", "embedded", "vxworks", "firmware", "coverity"],
  },
  {
    id: "rcmp-migration",
    claim:
      "Led the Angular v13 to v18 migration of a mission-critical law-enforcement app, with Playwright suites to hold feature parity.",
    where: "RCMP Technical Operations",
    when: "2024 and 2025, two co-op terms",
    source: "Résumé",
    tags: ["angular", "typescript", "playwright", "testing", "migration"],
  },
  {
    id: "rcmp-data",
    claim:
      "Helped build purging of sensitive records to meet legal data-handling rules, and stabilized flaky GitLab CI pipelines.",
    where: "RCMP Technical Operations",
    when: "2024 and 2025, two co-op terms",
    source: "Résumé",
    tags: ["automation", "ci/cd", "gitlab", "compliance", "governance", "security"],
  },
  {
    id: "telepin-regression",
    claim:
      "Turned business rules into automated regression suites with Java, JMeter and REST, replacing manual QA on payment flows.",
    where: "Telepin Software",
    when: "January to September 2022",
    source: "Résumé",
    tags: ["automation", "testing", "java", "jmeter", "rest apis", "payments"],
  },
  {
    id: "conqr",
    claim:
      "Built a real-time multiplayer strategy game with an authoritative server, three tiers of bot opponents and a Vitest-tested rules engine.",
    where: "conqr.net",
    when: "2026",
    source: "Live site",
    link: "https://conqr.net",
    tags: ["typescript", "next.js", "react", "websockets", "multiplayer", "vitest", "testing", "cloudflare"],
  },
  {
    id: "beyweb",
    claim:
      "Built a 3D browser arena game with shared simulation logic, client prediction and authoritative Node/WebSocket rooms.",
    where: "beyweb.net",
    when: "2026",
    source: "Live site",
    link: "https://beyweb.net",
    tags: ["javascript", "node.js", "three.js", "websockets", "multiplayer", "supabase"],
  },
  {
    id: "northline",
    claim: "Runs Northline Software, a web and AI automation studio, and shipped its first client site with AI coding agents.",
    where: "Northline Software",
    when: "2026 to now",
    source: "Résumé",
    tags: ["ai agents", "automation", "typescript", "next.js", "client work", "vercel"],
  },
  {
    id: "agent-server",
    claim:
      "This server. A read-only MCP server that lets any agent query this record, with a check suite that has to pass before each build.",
    where: "This website",
    when: "December 2026",
    source: "Source code",
    link: "https://github.com/LakshmanChelliah/PersonalSite",
    tags: ["mcp", "ai agents", "evals", "guardrails", "typescript", "next.js", "tool use", "testing"],
  },
  {
    id: "qnx-car",
    claim:
      "Worked on a multi-process QNX system for an RC car: adaptive cruise control, emergency braking and a command watchdog.",
    where: "Carleton team project",
    when: "2026",
    source: "Source code",
    link: "https://github.com/LakshmanChelliah/qnx-rc-car-safety-system",
    tags: ["c", "qnx", "embedded", "real-time", "raspberry pi"],
  },
];

/** Other words people use, mapped to the tags above. */
export const aliases: Record<string, string> = {
  agent: "ai agents",
  agents: "ai agents",
  agentic: "ai agents",
  "claude code": "ai agents",
  codex: "ai agents",
  "model context protocol": "mcp",
  "tool calling": "tool use",
  tools: "tool use",
  automate: "automation",
  automated: "automation",
  automating: "automation",
  scripting: "automation",
  eval: "evals",
  evaluation: "evals",
  evaluations: "evals",
  evaluate: "evals",
  llms: "llm",
  "large language models": "llm",
  "language models": "llm",
  ml: "machine learning",
  test: "testing",
  tests: "testing",
  qa: "testing",
  ci: "ci/cd",
  cd: "ci/cd",
  pipelines: "ci/cd",
  "code reviews": "code review",
  monitoring: "observability",
  guardrail: "guardrails",
  prompt: "prompts",
  runbook: "runbooks",
  ts: "typescript",
  js: "javascript",
  nextjs: "next.js",
  node: "node.js",
  nodejs: "node.js",
  cpp: "c++",
  threejs: "three.js",
  huggingface: "hugging face",
  apis: "rest apis",
  api: "rest apis",
  rest: "rest apis",
  websocket: "websockets",
  "real time": "real-time",
  realtime: "real-time",
};

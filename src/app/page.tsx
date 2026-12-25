import type { Metadata } from "next";
import { Ask } from "@/components/home/ask";
import { Car } from "@/components/home/car";
import { Clip } from "@/components/home/clip";
import { Connect } from "@/components/home/connect";
import checks from "@/data/agent-checks.json";
import { person } from "@/data/content";
import { findEvidence } from "@/mcp/server";
import "./home.css";

export const metadata: Metadata = {
  title: { absolute: "Lakshman Chelliah, software engineer: AI agents and automation" },
  description:
    "Software engineer in Ottawa working on agentic development and automation. Ask the site a question, or connect your own agent to it.",
  alternates: { canonical: "/" },
};

const resume = "/Lakshman-Chelliah-Resume.pdf";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "personalsite-tan-rho.vercel.app";

const agentWork = [
  {
    title: "Agents on a defence engineering team",
    where: "General Dynamics Mission Systems–Canada, since May 2026",
    body: "I build the reusable context, prompts, runbooks and guardrails that make AI-assisted work repeatable across repos. Approved agents help with analysis, debugging, implementation, review, test and CI/CD.",
    more: "AI-assisted changes pass code review, reproducible builds and bench validation.",
  },
  {
    title: "Reverse engineering with an agent in the loop",
    where: "Personal project, since March 2026",
    body: "A headless Ghidra pipeline in Python, with AI assistance, that maps PowerPC engine-controller firmware. It cut the time to find functions by 60%.",
    more: "I used the findings to write a patch with assembly-level hooks.",
  },
  {
    title: "LLM summaries people can act on",
    where: "BlackBerry, 2024, and my Carleton capstone, 2025 to 2026",
    body: "At BlackBerry I evaluated lightweight language models that turn system logs into summaries for executives. My capstone team’s detector for IoT attacks uses an LLM to explain its scores in plain language.",
    more: "Each explanation is built from SHAP attributions, which show what drove the score.",
  },
];

const roles = [
  {
    when: "2026 to now",
    company: "General Dynamics Mission Systems–Canada",
    role: "Software Engineer",
    body: "Agent context, runbooks and guardrails, plus C/C++ for embedded Linux: video over IP and built-in tests.",
  },
  {
    when: "2024 and 2025",
    company: "RCMP Technical Operations",
    role: "Intercept System and Web Developer, two co-op terms",
    body: "Led an Angular 13 to 18 migration, with Playwright suites holding feature parity. Helped automate the purging of sensitive records and stabilized flaky GitLab pipelines.",
  },
  {
    when: "2023 and 2024",
    company: "Ciena",
    role: "Embedded and Photonics Software Developer, two co-op terms",
    body: "Wrote a Python suite that measures boot times and a log analyzer that alerts engineers to anomalies. Fixed overflows and leaks in C/C++ firmware.",
  },
  {
    when: "2024",
    company: "BlackBerry",
    role: "Machine Learning Developer, co-op",
    body: "Automated Microsoft 365 and Azure license audits, and built a Python pipeline from Salesforce data to model-ready datasets.",
  },
  {
    when: "2022",
    company: "Telepin Software",
    role: "Automation Software Engineer, co-op",
    body: "Turned business rules into automated regression suites that replaced manual QA on payment flows.",
  },
];

const alsoBuilt = [
  { name: "GD RA Volleyball", href: "/projects/gdravolleyball", body: "A league board that updates itself when a score goes in." },
  { name: "QNX RC car", href: "/projects/qnx", body: "Emergency braking and a watchdog on a real-time system. Team project." },
  { name: "FileTriage", href: "/projects/filetriage", body: "A desktop media cleaner where every delete can be undone." },
];

export default function Home() {
  return (
    <div className="home">
      <header className="home-nav">
        <a href="/" className="home-name">
          Lakshman Chelliah
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Agent work</a>
          <a href="#products">Products</a>
          <a href="#experience">Experience</a>
          <a href={resume}>Résumé</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <h1>
            <span>I put AI agents to work,</span> <span>then I check their work.</span>
          </h1>
          <div className="hero-intro">
            <p>
              I’m a software engineer in Ottawa working on agentic development
              and automation. I build the context, runbooks and guardrails that
              let coding agents handle real engineering.
            </p>
            <p>
              This site runs a small server that AI agents can query. Ask it
              something.
            </p>
            <div className="actions">
              <a className="btn" href={`mailto:${person.email}`}>
                Email me
              </a>
              <a className="btn btn-quiet" href={resume}>
                Read my résumé
              </a>
            </div>
          </div>
          <Ask initial={{ found: true, results: findEvidence("ai agents") }} />
        </section>

        <section className="work" id="work">
          <h2>Where I’ve used agents and LLMs</h2>
          <ul>
            {agentWork.map((w) => (
              <li key={w.title}>
                <div>
                  <h3>{w.title}</h3>
                  <p className="where">{w.where}</p>
                </div>
                <div>
                  <p>{w.body}</p>
                  <p>{w.more}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="proof" id="proof">
          <div className="proof-connect">
            <h2>Send your own agent</h2>
            <p>
              The answers above come from an MCP server built into this site.
              Connect Claude, Cursor or anything else that speaks MCP, and ask
              about my work from there. It’s read-only and needs no key.
            </p>
            <Connect url={`https://${host}/mcp`} />
          </div>
          <div className="proof-checks">
            <h2>{checks.passed} checks before every build</h2>
            <p>
              A test client connects to the server and tries to catch it out. If
              one check fails, the site doesn’t ship.
            </p>
            <div className="check-groups">
              {checks.groups.map((g) => (
                <details key={g.name}>
                  <summary>
                    <span>{g.name}</span>
                    <span className="count">{g.checks.length} passed</span>
                  </summary>
                  <ul>
                    {g.checks.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            <a href="https://github.com/LakshmanChelliah/PersonalSite">
              Read the source on GitHub
            </a>
          </div>
        </section>

        <section className="products" id="products">
          <h2>Live, and yours to try</h2>
          <article className="product product-wide">
            <Clip
              src="/media/conqr-tabletop.webm"
              poster="/media/conqr-tabletop.webp"
              label="Conqr gameplay on a tabletop world map"
            />
            <div>
              <h3>Conqr</h3>
              <p>
                A world-conquest game for friends, or against three levels of
                bots. The server decides every dice roll and move, so a player’s
                browser can’t cheat.
              </p>
              <p className="links">
                <a href="https://conqr.net">Play Conqr</a>
                <a href="/projects/conqr">How it’s built</a>
              </p>
            </div>
          </article>
          <div className="product-pair">
            <article className="product">
              <Clip
                src="/media/beyweb-physics-crop.webm"
                poster="/media/beyweb-physics-crop.webp"
                label="BeyWeb arena battle"
              />
              <h3>BeyWeb</h3>
              <p>
                3D arena battles in the browser. Your controls respond at once
                while the server keeps the real score. An independent fan
                project.
              </p>
              <p className="links">
                <a href="https://beyweb.net">Play BeyWeb</a>
                <a href="/projects/beyweb">How it’s built</a>
              </p>
            </article>
            <article className="product">
              <Clip src="/media/essta-crop.webm" poster="/media/essta-crop.webp" label="ESSTA website tour" />
              <h3>ESSTA</h3>
              <p>
                A home on the web for Edmonton’s senior Sri Lankan Tamil
                community, with a heritage globe and membership applications.
              </p>
              <p className="links">
                <a href="https://essta.ca">Visit ESSTA</a>
                <a href="/projects/essta">How it’s built</a>
              </p>
            </article>
          </div>
          <ul className="also">
            {alsoBuilt.map((p) => (
              <li key={p.name}>
                <a href={p.href}>{p.name}</a>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="career" id="experience">
          <h2>Automating things since 2022</h2>
          <ol>
            {roles.map((r) => (
              <li key={r.company}>
                <p className="when">{r.when}</p>
                <div>
                  <h3>{r.company}</h3>
                  <p className="where">{r.role}</p>
                </div>
                <p>{r.body}</p>
              </li>
            ))}
            <li>
              <p className="when">2021 to 2026</p>
              <div>
                <h3>Carleton University</h3>
                <p className="where">B.Eng. Software Engineering, co-op</p>
              </div>
            </li>
          </ol>
        </section>
      </main>

      <footer className="reach" id="contact">
        <div>
          <h2>Got work an agent should be doing?</h2>
          <a className="email" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <p className="links">
            <a href={person.linkedin}>LinkedIn</a>
            <a href="https://github.com/LakshmanChelliah">GitHub</a>
            <a href={resume}>Résumé</a>
          </p>
        </div>
        <Car />
      </footer>
    </div>
  );
}

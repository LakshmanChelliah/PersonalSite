"use client";
import { useEffect, useRef, useState } from "react";

type Claim = { id: string; claim: string; where: string; when: string; source: string };
type Result = {
  found?: boolean;
  results?: Claim[];
  message?: string;
  name?: string;
  challenge?: string;
  decisions?: string[];
};
type Call = { tool: string; args: Record<string, string> };

const questions: { label: string; call: Call }[] = [
  { label: "What have you done with AI agents?", call: { tool: "find_evidence", args: { topic: "ai agents" } } },
  { label: "What have you automated?", call: { tool: "find_evidence", args: { topic: "automation" } } },
  { label: "Have you evaluated LLMs?", call: { tool: "find_evidence", args: { topic: "llm evals" } } },
  { label: "How does Conqr work?", call: { tool: "get_project", args: { slug: "conqr" } } },
  { label: "Do you know COBOL?", call: { tool: "find_evidence", args: { topic: "COBOL" } } },
];

async function callServer({ tool, args }: Call): Promise<Result> {
  const response = await fetch("/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: tool, arguments: args },
    }),
    signal: AbortSignal.timeout(10000),
  });
  const json = await response.json();
  if (!response.ok || json.error || json.result?.isError) throw new Error("call failed");
  return json.result.structuredContent;
}

export function Ask({ initial }: { initial: Result }) {
  const [call, setCall] = useState<Call>(questions[0].call);
  const [result, setResult] = useState<Result>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [ms, setMs] = useState<number | null>(null);
  const latest = useRef(0);
  const output = useRef<HTMLDivElement>(null);

  async function run(next: Call) {
    const id = ++latest.current;
    setCall(next);
    setStatus("loading");
    const start = performance.now();
    try {
      const data = await callServer(next);
      if (id !== latest.current) return;
      setResult(data);
      setMs(Math.round(performance.now() - start));
      setStatus("idle");
      output.current?.scrollTo(0, 0);
    } catch {
      if (id === latest.current) setStatus("error");
    }
  }

  // Replace the server-rendered answer with a real call, so the timing shown is real.
  useEffect(() => {
    void run(questions[0].call);
  }, []);

  const count = result.results?.length ?? 0;
  const summary =
    status === "loading"
      ? "Asking the server"
      : status === "error"
        ? "No answer"
        : `${result.name ? "1 project" : result.found ? `${count} ${count === 1 ? "record" : "records"}` : "Nothing on record"}${ms === null ? "" : ` in ${ms} ms`}`;

  return (
    <div className="ask">
      <div className="ask-questions" role="group" aria-label="Questions to ask">
        {questions.map((q) => (
          <button
            key={q.label}
            type="button"
            aria-pressed={JSON.stringify(q.call) === JSON.stringify(call)}
            onClick={() => void run(q.call)}
          >
            {q.label}
          </button>
        ))}
      </div>
      <div className="ask-screen">
        <p className="ask-call">
          <span aria-hidden="true">&gt; </span>
          {call.tool} {JSON.stringify(Object.values(call.args)[0])}
          <span className="ask-cursor" aria-hidden="true" />
        </p>
        <div
          className="ask-output"
          ref={output}
          tabIndex={0}
          role="region"
          aria-label="Answer"
          aria-busy={status === "loading"}
        >
          {status === "error" ? (
            <p className="ask-none">
              The server didn’t answer. Check your connection and ask again.
            </p>
          ) : result.name ? (
            <>
              <p>{result.challenge}</p>
              <ul>
                {result.decisions?.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </>
          ) : result.found ? (
            <ul>
              {result.results?.map((e) => (
                <li key={e.id}>
                  {e.claim}
                  <small>
                    {e.where}, {e.when}. Source: {e.source}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="ask-none">{result.message}</p>
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const topic = String(new FormData(e.currentTarget).get("topic")).trim();
            if (topic) void run({ tool: "find_evidence", args: { topic } });
          }}
        >
          <label htmlFor="topic">Look up a skill</label>
          <input id="topic" name="topic" maxLength={80} placeholder="Python" autoComplete="off" />
          <button type="submit">Look up</button>
        </form>
        <p className="ask-status" role="status">
          {summary}
        </p>
      </div>
    </div>
  );
}

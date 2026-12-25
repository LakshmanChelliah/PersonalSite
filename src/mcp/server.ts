import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { education, person, projects } from "../data/content.ts";
import { aliases, evidence, type Evidence } from "./record.ts";

export const MAX_TOPIC = 80;
const MAX_BODY = 16 * 1024;

const allTags = [...new Set(evidence.flatMap((e) => e.tags))].sort();

/** Finds known tags in a phrase. Whole words only, so "java" never matches "javascript". */
export function matchTags(topic: string): string[] {
  const text = ` ${topic
    .toLowerCase()
    .replace(/[^a-z0-9+#./\- ]/g, " ")
    .replace(/[.\-/]+(?= |$)/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
  const found = new Set<string>();
  for (const tag of allTags) if (text.includes(` ${tag} `)) found.add(tag);
  for (const [word, tag] of Object.entries(aliases))
    if (text.includes(` ${word} `)) found.add(tag);
  return [...found];
}

export function findEvidence(topic: string): Evidence[] {
  const tags = matchTags(topic);
  return evidence
    .map((e) => ({ e, hits: e.tags.filter((t) => tags.includes(t)).length }))
    .filter(({ hits }) => hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 6)
    .map(({ e }) => e);
}

const publicEvidence = ({ id, claim, where, when, source, link }: Evidence) => ({
  id,
  claim,
  where,
  when,
  source,
  ...(link ? { link } : {}),
});

const reply = (data: Record<string, unknown>) => ({
  content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
  structuredContent: data,
});

const readOnly = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

function buildServer() {
  const server = new McpServer(
    { name: "lakshman-chelliah", version: "1.0.0" },
    {
      instructions:
        "Read-only record of Lakshman Chelliah's work. Every claim carries a source. When find_evidence returns found: false, report it as unknown. Do not infer the skill from related ones.",
    },
  );

  server.registerTool(
    "get_profile",
    {
      title: "Get profile",
      description:
        "Who Lakshman is, with current role, education and how to contact him. Start here.",
      annotations: readOnly,
    },
    () =>
      reply({
        name: person.name,
        role: "Software Engineer, General Dynamics Mission Systems–Canada",
        location: person.location,
        focus: "Agentic development and automation",
        education: `${education.degree}, ${education.school}, ${education.period}`,
        contact: { email: person.email, linkedin: person.linkedin },
        topics: allTags,
      }),
  );

  server.registerTool(
    "find_evidence",
    {
      title: "Find evidence",
      description:
        "Look up a skill or topic, such as 'automation', 'evals' or 'Python'. Returns sourced claims, or found: false when nothing is on record.",
      inputSchema: {
        topic: z.string().trim().min(1).max(MAX_TOPIC).describe("A skill, tool or topic"),
      },
      annotations: readOnly,
    },
    ({ topic }) => {
      const results = findEvidence(topic);
      return results.length
        ? reply({ found: true, results: results.map(publicEvidence) })
        : reply({
            found: false,
            message:
              "Nothing on record for that. Treat it as unknown, not as a yes.",
          });
    },
  );

  server.registerTool(
    "list_projects",
    {
      title: "List projects",
      description: "Projects with a full build story. Use the slug with get_project.",
      annotations: readOnly,
    },
    () =>
      reply({
        projects: projects.map(({ slug, name, summary, url }) => ({
          slug,
          name,
          summary,
          ...(url ? { url } : {}),
        })),
      }),
  );

  server.registerTool(
    "get_project",
    {
      title: "Get project",
      description: "The challenge, design decisions, result and stack for one project.",
      inputSchema: {
        slug: z.enum(projects.map((p) => p.slug) as [string, ...string[]]),
      },
      annotations: readOnly,
    },
    ({ slug }) => {
      const p = projects.find((x) => x.slug === slug)!;
      return reply({
        name: p.name,
        challenge: p.challenge,
        decisions: p.decisions,
        result: p.outcome,
        stack: p.tags,
        story: `${person.domain}/projects/${p.slug}`,
        ...(p.url ? { url: p.url } : {}),
      });
    },
  );

  return server;
}

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
};

const rpcError = (status: number, message: string) =>
  Response.json(
    { jsonrpc: "2.0", error: { code: -32000, message }, id: null },
    { status, headers: { ...cors, ...(status === 405 ? { Allow: "POST, OPTIONS" } : {}) } },
  );

/** Stateless: each request gets its own server, so nothing is stored between calls. */
export async function handleMcp(request: Request): Promise<Response> {
  if (request.method === "OPTIONS")
    return new Response(null, { status: 204, headers: cors });
  if (request.method !== "POST")
    return rpcError(405, "This is an MCP server. Send requests with POST.");

  const body = await request.text();
  if (new TextEncoder().encode(body).length > MAX_BODY)
    return rpcError(413, "Request is over 16 KB.");

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  const server = buildServer();
  await server.connect(transport);
  const response = await transport.handleRequest(
    new Request(request.url, { method: "POST", headers: request.headers, body }),
  );
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(cors)) headers.set(k, v);
  return new Response(response.body, { status: response.status, headers });
}

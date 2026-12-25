"use client";
import * as Tabs from "@radix-ui/react-tabs";
import { useState } from "react";

export function Connect({ url }: { url: string }) {
  const [copied, setCopied] = useState("");
  const options = [
    { id: "claude-code", name: "Claude Code", code: `claude mcp add --transport http lakshman ${url}` },
    {
      id: "cursor",
      name: "Cursor",
      code: JSON.stringify({ mcpServers: { lakshman: { url } } }, null, 2),
    },
    {
      id: "curl",
      name: "curl",
      code: `curl ${url} \\
  -H 'Content-Type: application/json' \\
  -H 'Accept: application/json, text/event-stream' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call",
       "params":{"name":"find_evidence",
                 "arguments":{"topic":"automation"}}}'`,
    },
  ];
  async function copy(name: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(name);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
  }
  return (
    <Tabs.Root defaultValue="claude-code" className="connect">
      <Tabs.List aria-label="Ways to connect">
        {options.map((o) => (
          <Tabs.Trigger key={o.id} value={o.id}>
            {o.name}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {options.map((o) => (
        <Tabs.Content key={o.id} value={o.id}>
          <pre tabIndex={0}>
            <code>{o.code}</code>
          </pre>
          <button type="button" onClick={() => void copy(o.name, o.code)}>
            {copied === o.name ? "Copied" : "Copy"}
          </button>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}

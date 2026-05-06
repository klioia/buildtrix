import Anthropic from "@anthropic-ai/sdk";
import type { ToolName } from "@buildtrix/shared";

const MODEL = "claude-sonnet-4-20250514";

export function createClaudeClient(apiKey?: string) {
  if (!apiKey) return null;
  return new Anthropic({ apiKey });
}

export async function generateToolResult(tool: ToolName, prompt: string, apiKey?: string) {
  const client = createClaudeClient(apiKey);

  if (!client) {
    return {
      tool,
      content: "ANTHROPIC_API_KEY não configurada. Esta é uma resposta mock para desenvolvimento local."
    };
  }

  const result = await client.messages.create({
    model: MODEL,
    max_tokens: 1600,
    messages: [{ role: "user", content: prompt }]
  });

  const content = result.content
    .map((item) => (item.type === "text" ? item.text : ""))
    .join("\n")
    .trim();

  return { tool, content };
}

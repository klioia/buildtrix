import type { ToolName } from "@buildtrix/shared";

export function buildPrompt(tool: ToolName, input: Record<string, unknown>) {
  return [
    `Ferramenta: ${tool}`,
    "Objetivo: gerar um resultado profissional pronto para uso.",
    "Dados fornecidos:",
    JSON.stringify(input, null, 2)
  ].join("\n\n");
}

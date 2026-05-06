"use client";

import { FormEvent, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolField, ToolInput, ToolSurface, ToolTextarea } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type AnalyzerResult = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  triggersUsed: string[];
  triggersMissing: string[];
  suggestions: Array<{
    title: string;
    explanation: string;
    example: string;
  }>;
};

export function CopyAnalyzerBuilder({ userId }: { userId: string }) {
  const [content, setContent] = useState("");
  const [objective, setObjective] = useState("aumentar conversao");
  const { loading, error, message, setMessage, credits, result, generate } = useToolGeneration<AnalyzerResult>(
    "copy-analyzer",
    userId
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = await generate({ content, objective });
    if (next) setMessage("Analise concluida.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <ToolBuilderShell
        badge="Analisador de Copy"
        title="Diagnostico completo da sua copy de vendas"
        creditHint="Esta geracao consome 1 credito."
        loading={loading}
        loadingLabel="Analisando copy..."
        submitLabel="Analisar agora"
        credits={credits}
        error={error}
        message={message}
        fields={
          <>
            <ToolField label="Objetivo da copy" className="md:col-span-2">
              <ToolInput
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
              />
            </ToolField>

            <ToolField label="Texto da copy ou pagina de vendas" className="md:col-span-2">
              <ToolTextarea
                required
                minLength={40}
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Cole aqui sua copy completa para analise..."
              />
            </ToolField>
          </>
        }
      >
        {result ? (
          <section className="space-y-4">
            <ToolSurface title="Score estimado de conversao">
              <p className="mt-2 text-4xl font-bold">{result.score}/100</p>
            </ToolSurface>

            <ToolSurface title="Gatilhos">
              <p className="mt-3 text-sm text-zinc-300">Usados: {result.triggersUsed.join(", ") || "nenhum"}</p>
              <p className="mt-1 text-sm text-zinc-300">Faltando: {result.triggersMissing.join(", ") || "nenhum"}</p>
            </ToolSurface>

            <div className="grid gap-4 md:grid-cols-2">
              <ToolSurface title="Pontos fortes">
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
                  {result.strengths.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                  ))}
                </ul>
              </ToolSurface>

              <ToolSurface title="Pontos fracos">
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
                  {result.weaknesses.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                  ))}
                </ul>
              </ToolSurface>
            </div>

            <ToolSurface title="Sugestoes de melhoria">
              <div className="mt-3 grid gap-3">
                {result.suggestions.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-black/20 p-3">
                    <strong>{item.title}</strong>
                    <p className="mt-1 text-sm text-zinc-300">{item.explanation}</p>
                    <p className="mt-2 text-sm text-blue-200">{item.example}</p>
                  </div>
                ))}
              </div>
            </ToolSurface>
          </section>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolActionButton, ToolField, ToolInput, ToolSurface } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type InstagramAnalysisResult = {
  username: string;
  score: number;
  breakdown: { bio: number; consistency: number; engagement: number; niche: number };
  profile: { followersCount: number; followsCount: number; postsCount: number; engagementRate: number; bestHours: string[]; biography?: string };
  strengths: string[];
  weaknesses: string[];
  actionPlan: string[];
  ideas: string[];
  reportHtml: string;
};

export function InstagramAnalysisBuilder({ userId }: { userId: string }) {
  const [username, setUsername] = useState("");
  const { loading, error, message, setMessage, credits, result, generate } = useToolGeneration<InstagramAnalysisResult>("instagram-analysis", userId);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = await generate({ username });
    if (next) setMessage("Analise concluida com sucesso.");
  }

  function downloadReportHtml() {
    if (!result) return;
    const blob = new Blob([result.reportHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analise-instagram-${result.username}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <form onSubmit={handleSubmit}>
      <ToolBuilderShell
        badge="Analise de Instagram"
        title="Score, diagnostico e plano de acao em minutos"
        creditHint="Esta geracao consome 3 creditos."
        loading={loading}
        loadingLabel="Analisando perfil..."
        submitLabel="Gerar analise"
        credits={credits}
        error={error}
        message={message}
        actions={
          result ? (
            <ToolActionButton type="button" onClick={downloadReportHtml}>
              Baixar relatorio (HTML)
            </ToolActionButton>
          ) : null
        }
        fields={
          <ToolField label="Username publico" className="md:col-span-2">
            <ToolInput required value={username} onChange={(e) => setUsername(e.target.value)} placeholder="@perfil" />
          </ToolField>
        }
      >
        {result ? (
          <section className="space-y-4">
            <ToolSurface title="Resumo do perfil" className="grid gap-3 md:grid-cols-5">
              <div className="md:col-span-2"><p className="text-sm text-zinc-400">@{result.username}</p><p className="text-4xl font-bold">{result.score}</p><p className="text-sm text-zinc-300">Score geral /100</p></div>
              <div><p className="text-sm text-zinc-400">Seguidores</p><p className="font-semibold">{result.profile.followersCount}</p></div>
              <div><p className="text-sm text-zinc-400">Posts</p><p className="font-semibold">{result.profile.postsCount}</p></div>
              <div><p className="text-sm text-zinc-400">Engajamento</p><p className="font-semibold">{result.profile.engagementRate}%</p></div>
            </ToolSurface>

            <ToolSurface title="Breakdown do score">
              <div className="mt-3 grid gap-3 md:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">Bio: {result.breakdown.bio}</div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">Consistencia: {result.breakdown.consistency}</div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">Engajamento: {result.breakdown.engagement}</div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">Nicho: {result.breakdown.niche}</div>
              </div>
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

            <ToolSurface title="Plano de acao">
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-200">
                {result.actionPlan.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ol>
            </ToolSurface>

            <ToolSurface title="Ideias de post">
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-200">
                {result.ideas.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            </ToolSurface>
          </section>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

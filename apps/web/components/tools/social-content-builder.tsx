"use client";

import { FormEvent, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolActionButton, ToolField, ToolInput, ToolSurface } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type SocialPayload = {
  niche: string;
  frequencyPerWeek: number;
  voice: string;
  objective: string;
};

type CalendarItem = {
  week: number;
  day: string;
  format: string;
  theme: string;
  hook: string;
};

type SocialResult = {
  title: string;
  summary: string;
  calendar: CalendarItem[];
  captions: {
    carrossel: string;
    reels: string;
    feed: string;
  };
  thread: string[];
  linkedinPost: string;
  ideas: string[];
};

const initialForm: SocialPayload = {
  niche: "",
  frequencyPerWeek: 4,
  voice: "Direto e humano",
  objective: "gerar mais autoridade e leads"
};

export function SocialContentBuilder({ userId }: { userId: string }) {
  const [form, setForm] = useState<SocialPayload>(initialForm);
  const { loading, error, message, setMessage, credits, result, generate } = useToolGeneration<SocialResult>(
    "social-content",
    userId
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await generate(form, (next) => next.summary);
  }

  async function copyText(value: string) {
    await navigator.clipboard.writeText(value);
    setMessage("Conteudo copiado.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <ToolBuilderShell
        badge="Conteudo para Redes"
        title="Calendario mensal e copies prontas"
        creditHint="Esta geracao consome 1 credito."
        loading={loading}
        loadingLabel="Gerando plano social..."
        submitLabel="Gerar com IA"
        credits={credits}
        error={error}
        message={message}
        fields={
          <>
            <ToolField label="Nicho">
              <ToolInput
                required
                value={form.niche}
                onChange={(e) => setForm((s) => ({ ...s, niche: e.target.value }))}
              />
            </ToolField>

            <ToolField label="Frequencia semanal">
              <ToolInput
                required
                min={1}
                max={7}
                type="number"
                value={form.frequencyPerWeek}
                onChange={(e) => setForm((s) => ({ ...s, frequencyPerWeek: Number(e.target.value) }))}
              />
            </ToolField>

            <ToolField label="Tom de voz">
              <ToolInput
                required
                value={form.voice}
                onChange={(e) => setForm((s) => ({ ...s, voice: e.target.value }))}
              />
            </ToolField>

            <ToolField label="Objetivo">
              <ToolInput
                required
                value={form.objective}
                onChange={(e) => setForm((s) => ({ ...s, objective: e.target.value }))}
              />
            </ToolField>
          </>
        }
      >
        {result ? (
          <section className="space-y-4">
            <ToolSurface title="Calendario editorial">
              <div className="grid gap-2">
                {result.calendar.map((item, idx) => (
                  <div key={`${item.week}-${item.day}-${idx}`} className="rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">
                    <strong>Semana {item.week} · {item.day}</strong> · {item.format}
                    <p className="mt-1 text-zinc-200">{item.theme}</p>
                    <p className="text-zinc-400">Hook: {item.hook}</p>
                  </div>
                ))}
              </div>
            </ToolSurface>

            <ToolSurface title="Legendas prontas">
              <div className="grid gap-3 md:grid-cols-3">
                {Object.entries(result.captions).map(([key, value]) => (
                  <div key={key} className="rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">
                    <strong className="uppercase">{key}</strong>
                    <p className="mt-2 text-zinc-200">{value}</p>
                    <ToolActionButton type="button" onClick={() => copyText(value)} className="mt-3 px-3 py-2 text-xs">
                      Copiar
                    </ToolActionButton>
                  </div>
                ))}
              </div>
            </ToolSurface>

            <ToolSurface
              title="Thread para X/Twitter"
              action={
                <ToolActionButton type="button" onClick={() => copyText(result.thread.join("\n"))} className="px-3 py-2 text-xs">
                  Copiar thread
                </ToolActionButton>
              }
            >
              <pre className="whitespace-pre-wrap text-sm text-zinc-200">{result.thread.join("\n")}</pre>
            </ToolSurface>

            <ToolSurface
              title="Post para LinkedIn"
              action={
                <ToolActionButton type="button" onClick={() => copyText(result.linkedinPost)} className="px-3 py-2 text-xs">
                  Copiar post
                </ToolActionButton>
              }
            >
              <pre className="whitespace-pre-wrap text-sm text-zinc-200">{result.linkedinPost}</pre>
            </ToolSurface>

            <ToolSurface title="30 ideias de pauta">
              <ol className="list-decimal pl-5 text-sm text-zinc-200">
                {result.ideas.map((idea, index) => (
                  <li key={`${idea}-${index}`}>{idea.replace(/^\d+\.\s*/, "")}</li>
                ))}
              </ol>
            </ToolSurface>
          </section>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

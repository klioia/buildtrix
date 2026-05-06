"use client";

import { FormEvent, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolActionButton, ToolField, ToolInput, ToolSelect, ToolSurface } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type ScriptSubtype = "youtube" | "reels" | "vsl" | "podcast" | "stories";

type ScriptPayload = {
  subtype: ScriptSubtype;
  theme: string;
  productOrService: string;
  audience: string;
  duration: string;
  platform: string;
};

type ScriptBlock = {
  timestamp: string;
  title: string;
  speech: string;
  direction: string;
};

type ScriptResult = {
  summary: string;
  blocks: ScriptBlock[];
  subtype: ScriptSubtype;
};

const subtypeOptions: Record<ScriptSubtype, string> = {
  youtube: "Roteiro para YouTube",
  reels: "Roteiro para Reels/TikTok",
  vsl: "Roteiro para VSL",
  podcast: "Roteiro para podcast",
  stories: "Script para stories de vendas"
};

const initialForm: ScriptPayload = {
  subtype: "youtube",
  theme: "",
  productOrService: "",
  audience: "",
  duration: "10 minutos",
  platform: "YouTube"
};

export function ScriptBuilder({ userId }: { userId: string }) {
  const [form, setForm] = useState<ScriptPayload>(initialForm);
  const { loading, error, message, setMessage, credits, result, generate } = useToolGeneration<ScriptResult>("script", userId);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await generate(
      { ...form, productOrService: form.productOrService || undefined },
      (next) => next.summary
    );
  }

  async function copyFullScript() {
    if (!result?.blocks?.length) return;
    const text = result.blocks
      .map((block) => `[${block.timestamp}] ${block.title}\nFala: ${block.speech}\nDirecao: ${block.direction}`)
      .join("\n\n");
    await navigator.clipboard.writeText(text);
    setMessage("Roteiro copiado para a area de transferencia.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <ToolBuilderShell
        badge="Gerador de Roteiro"
        title="Roteiros prontos para gravacao e venda"
        creditHint="Esta geracao consome 1 credito."
        loading={loading}
        loadingLabel="Gerando roteiro..."
        submitLabel="Gerar com IA"
        credits={credits}
        error={error}
        message={message}
        actions={
          result?.blocks?.length ? (
            <ToolActionButton type="button" onClick={copyFullScript}>
              Copiar roteiro completo
            </ToolActionButton>
          ) : null
        }
        fields={
          <>
            <ToolField label="Tipo de roteiro" className="md:col-span-2">
              <ToolSelect
                value={form.subtype}
                onChange={(e) => setForm((s) => ({ ...s, subtype: e.target.value as ScriptSubtype }))}
              >
                {(Object.keys(subtypeOptions) as ScriptSubtype[]).map((key) => (
                  <option key={key} value={key}>
                    {subtypeOptions[key]}
                  </option>
                ))}
              </ToolSelect>
            </ToolField>

            <ToolField label="Tema" className="md:col-span-2" hint="Ex.: como vender todos os dias com conteudo.">
              <ToolInput
                required
                value={form.theme}
                onChange={(e) => setForm((s) => ({ ...s, theme: e.target.value }))}
              />
            </ToolField>

            <ToolField label="Produto ou servico" hint="Opcional">
              <ToolInput
                value={form.productOrService}
                onChange={(e) => setForm((s) => ({ ...s, productOrService: e.target.value }))}
                placeholder="Ex.: Mentoria de vendas"
              />
            </ToolField>

            <ToolField label="Publico">
              <ToolInput
                required
                value={form.audience}
                onChange={(e) => setForm((s) => ({ ...s, audience: e.target.value }))}
              />
            </ToolField>

            <ToolField label="Duracao">
              <ToolInput
                required
                value={form.duration}
                onChange={(e) => setForm((s) => ({ ...s, duration: e.target.value }))}
                placeholder="Ex.: 30 segundos, 8 minutos"
              />
            </ToolField>

            <ToolField label="Plataforma">
              <ToolInput
                required
                value={form.platform}
                onChange={(e) => setForm((s) => ({ ...s, platform: e.target.value }))}
                placeholder="Ex.: YouTube, Instagram"
              />
            </ToolField>
          </>
        }
      >
        {result?.blocks?.length ? (
          <section className="space-y-3">
            {result.blocks.map((block, index) => (
              <ToolSurface key={`${block.timestamp}-${index}`} title={block.title}>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2 py-1 text-blue-200">{block.timestamp}</span>
                </div>
                <p className="mt-3 text-sm text-zinc-200">
                  <span className="font-semibold text-white">Fala:</span> {block.speech}
                </p>
                <p className="mt-2 text-sm text-zinc-300">
                  <span className="font-semibold text-white">Direcao:</span> {block.direction}
                </p>
              </ToolSurface>
            ))}
          </section>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

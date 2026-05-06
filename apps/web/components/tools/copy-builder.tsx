"use client";

import { FormEvent, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolActionButton, ToolField, ToolInput, ToolSelect, ToolSurface } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type CopySubtype = "ads" | "email" | "instagram-bio" | "whatsapp" | "headlines";

type CopyPayload = {
  subtype: CopySubtype;
  product: string;
  audience: string;
  objective: string;
  tone: string;
};

type CopyVariant = {
  title: string;
  content: string;
};

type CopyResult = {
  subtype: CopySubtype;
  variants: CopyVariant[];
  summary: string;
};

const subtypeLabels: Record<CopySubtype, string> = {
  ads: "Copy para anuncio",
  email: "Copy para e-mail",
  "instagram-bio": "Copy para bio do Instagram",
  whatsapp: "Copy para WhatsApp",
  headlines: "Headline poderosa"
};

const initialForm: CopyPayload = {
  subtype: "ads",
  product: "",
  audience: "",
  objective: "",
  tone: "Direto e persuasivo"
};

export function CopyBuilder({ userId }: { userId: string }) {
  const [form, setForm] = useState<CopyPayload>(initialForm);
  const { loading, error, message, setMessage, credits, result, generate } = useToolGeneration<CopyResult>("copy", userId);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await generate(form, (next) => next.summary);
  }

  async function copyVariant(text: string) {
    await navigator.clipboard.writeText(text);
    setMessage("Copy copiada para a area de transferencia.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <ToolBuilderShell
        badge="Gerador de Copy"
        title="Gere multiplas versoes para vender melhor"
        creditHint="Esta geracao consome 1 credito."
        loading={loading}
        loadingLabel="Gerando copies..."
        submitLabel="Gerar com IA"
        credits={credits}
        error={error}
        message={message}
        fields={
          <>
            <ToolField label="Subtipo de copy" className="md:col-span-2">
              <ToolSelect
                value={form.subtype}
                onChange={(e) => setForm((s) => ({ ...s, subtype: e.target.value as CopySubtype }))}
              >
                {(Object.keys(subtypeLabels) as CopySubtype[]).map((key) => (
                  <option key={key} value={key}>
                    {subtypeLabels[key]}
                  </option>
                ))}
              </ToolSelect>
            </ToolField>

            <ToolField label="Produto ou servico">
              <ToolInput
                required
                value={form.product}
                onChange={(e) => setForm((s) => ({ ...s, product: e.target.value }))}
              />
            </ToolField>

            <ToolField label="Publico">
              <ToolInput
                required
                value={form.audience}
                onChange={(e) => setForm((s) => ({ ...s, audience: e.target.value }))}
              />
            </ToolField>

            <ToolField label="Objetivo">
              <ToolInput
                required
                value={form.objective}
                onChange={(e) => setForm((s) => ({ ...s, objective: e.target.value }))}
              />
            </ToolField>

            <ToolField label="Tom">
              <ToolInput
                required
                value={form.tone}
                onChange={(e) => setForm((s) => ({ ...s, tone: e.target.value }))}
              />
            </ToolField>
          </>
        }
      >
        {result?.variants?.length ? (
          <section className="space-y-3">
            {result.variants.map((variant) => (
              <ToolSurface
                key={variant.title}
                title={variant.title}
                action={
                  <ToolActionButton type="button" onClick={() => copyVariant(variant.content)} className="px-3 py-2 text-xs">
                    Copiar
                  </ToolActionButton>
                }
              >
                <pre className="mt-3 whitespace-pre-wrap text-sm text-zinc-200">{variant.content}</pre>
              </ToolSurface>
            ))}
          </section>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolActionButton, ToolField, ToolInput, ToolSelect, ToolSurface } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type EbookPayload = {
  theme: string;
  audience: string;
  chapters: number;
  tone: "didatico" | "direto" | "inspiracional";
  goal: "vender" | "capturar-lead" | "educar";
};

type EbookResult = {
  title: string;
  subtitle: string;
  toc: string[];
  html: string;
};

const initialForm: EbookPayload = {
  theme: "",
  audience: "",
  chapters: 5,
  tone: "didatico",
  goal: "educar"
};

export function EbookBuilder({ userId }: { userId: string }) {
  const [form, setForm] = useState<EbookPayload>(initialForm);
  const [previewHtml, setPreviewHtml] = useState("");
  const [summary, setSummary] = useState<string[]>([]);
  const { loading, error, message, setMessage, credits, generate } = useToolGeneration<EbookResult>("ebook", userId);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await generate(form);
    if (!result) return;
    setPreviewHtml(result.html);
    setSummary(result.toc);
    setMessage("Ebook gerado com sucesso.");
  }

  async function exportFile(format: "html" | "pdf" | "docx") {
    if (!previewHtml) return;
    if (format === "html") {
      const blob = new Blob([previewHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ebook-buildtrix.html";
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    const response = await fetch("/api/exports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ format, title: form.theme || "ebook-buildtrix", html: previewHtml })
    });
    if (!response.ok) return setMessage("Falha ao exportar arquivo.");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ebook-buildtrix.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <form onSubmit={handleSubmit}>
      <ToolBuilderShell
        badge="Gerador de Ebook"
        title="Crie ebook completo com capa e capitulos"
        creditHint="Esta geracao consome 5 creditos."
        loading={loading}
        loadingLabel="Gerando ebook..."
        submitLabel="Gerar com IA"
        credits={credits}
        error={error}
        message={message}
        actions={
          summary.length ? (
            <>
              <ToolActionButton type="button" onClick={() => navigator.clipboard.writeText(summary.join("\n"))}>Copiar sumario</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("html")}>HTML</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("pdf")}>PDF</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("docx")}>Word</ToolActionButton>
            </>
          ) : null
        }
        fields={
          <>
            <ToolField label="Tema" className="md:col-span-2"><ToolInput required value={form.theme} onChange={(e) => setForm((s) => ({ ...s, theme: e.target.value }))} /></ToolField>
            <ToolField label="Publico-alvo"><ToolInput required value={form.audience} onChange={(e) => setForm((s) => ({ ...s, audience: e.target.value }))} /></ToolField>
            <ToolField label="Numero de capitulos (3 a 12)"><ToolInput required type="number" min={3} max={12} value={form.chapters} onChange={(e) => setForm((s) => ({ ...s, chapters: Number(e.target.value) }))} /></ToolField>
            <ToolField label="Tom"><ToolSelect value={form.tone} onChange={(e) => setForm((s) => ({ ...s, tone: e.target.value as EbookPayload["tone"] }))}><option value="didatico">Didatico</option><option value="direto">Direto</option><option value="inspiracional">Inspiracional</option></ToolSelect></ToolField>
            <ToolField label="Objetivo"><ToolSelect value={form.goal} onChange={(e) => setForm((s) => ({ ...s, goal: e.target.value as EbookPayload["goal"] }))}><option value="vender">Vender</option><option value="capturar-lead">Capturar lead</option><option value="educar">Educar</option></ToolSelect></ToolField>
          </>
        }
      >
        {summary.length ? (
          <ToolSurface title="Sumario gerado">
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-zinc-200">{summary.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ol>
          </ToolSurface>
        ) : null}
        {previewHtml ? (
          <ToolSurface title="Preview do ebook" className="p-3">
            <iframe title="Ebook preview" srcDoc={previewHtml} className="h-[820px] w-full rounded-lg border border-white/15 bg-white" />
          </ToolSurface>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

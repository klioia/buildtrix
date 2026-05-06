"use client";

import { FormEvent, useMemo, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolActionButton, ToolField, ToolInput, ToolSurface } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type LandingPayload = {
  productOrService: string;
  targetAudience: string;
  mainBenefit: string;
  toneOfVoice: string;
  preferredColors: string;
  paymentLink: string;
};

type EditableFields = {
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  faqQuestion: string;
  faqAnswer: string;
};

type LandingResult = {
  slug: string;
  html: string;
  editable: EditableFields;
};

const initialForm: LandingPayload = {
  productOrService: "",
  targetAudience: "",
  mainBenefit: "",
  toneOfVoice: "Direto e confiante",
  preferredColors: "Azul eletrico e preto",
  paymentLink: "https://checkout.stripe.com/seu-link"
};

function applyEditsToHtml(html: string, editable: EditableFields) {
  return html
    .replace(/(<span class="eyebrow">)([\s\S]*?)(<\/span>)/, `$1${editable.eyebrow}$3`)
    .replace(/(<h1>)([\s\S]*?)(<\/h1>)/, `$1${editable.heroTitle}$3`)
    .replace(/(<h1>[\s\S]*?<\/h1>\s*<p>)([\s\S]*?)(<\/p>)/, `$1${editable.heroSubtitle}$3`)
    .replace(/(<a class="cta"[\s\S]*?>)([\s\S]*?)(<\/a>)/, `$1${editable.primaryCta}$3`)
    .replace(/(<section class="card faq">\s*<strong>)([\s\S]*?)(<\/strong>)/, `$1${editable.faqQuestion}$3`)
    .replace(/(<section class="card faq">[\s\S]*?<p>)([\s\S]*?)(<\/p>)/, `$1${editable.faqAnswer}$3`);
}

export function LandingPageBuilder({ userId }: { userId: string }) {
  const [form, setForm] = useState<LandingPayload>(initialForm);
  const [rawHtml, setRawHtml] = useState("");
  const [slug, setSlug] = useState("");
  const [generationId, setGenerationId] = useState<string | null>(null);
  const [editable, setEditable] = useState<EditableFields | null>(null);
  const [loadingLabel, setLoadingLabel] = useState("Gerando com IA...");
  const { loading, error, message, setMessage, credits, generate } = useToolGeneration<LandingResult>("landing-page", userId);

  const previewHtml = useMemo(() => {
    if (!rawHtml || !editable) return rawHtml;
    return applyEditsToHtml(rawHtml, editable);
  }, [rawHtml, editable]);

  async function handleGenerate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const labels = [
      "Analisando publico...",
      "Estruturando proposta...",
      "Montando secoes...",
      "Finalizando HTML..."
    ];
    let idx = 0;
    setLoadingLabel(labels[idx] ?? "Gerando com IA...");
    const timer = window.setInterval(() => {
      idx = (idx + 1) % labels.length;
      setLoadingLabel(labels[idx] ?? "Gerando com IA...");
    }, 1200);
    const result = await generate(form);
    window.clearInterval(timer);
    setLoadingLabel("Gerando com IA...");
    if (!result) return;
    setRawHtml(result.html);
    setEditable(result.editable);
    setSlug(result.slug);
    setGenerationId((result as LandingResult & { generationId?: string }).generationId ?? null);
    setMessage("Landing pronta. Edite, exporte e publique.");
  }

  async function exportFile(format: "html" | "pdf" | "docx") {
    if (!previewHtml) return;
    if (format === "html") {
      const blob = new Blob([previewHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slug || "landing-buildtrix"}.html`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    const response = await fetch("/api/exports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ format, title: slug || "landing-buildtrix", html: previewHtml })
    });
    if (!response.ok) return setMessage("Falha ao exportar arquivo.");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug || "landing-buildtrix"}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handlePublish() {
    if (!previewHtml || !slug) return;
    const response = await fetch("/api/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, tool: "landing-page", title: `Landing ${slug}`, html: previewHtml, generationId: generationId ?? undefined })
    });
    const payload = (await response.json()) as { ok: boolean; error?: string; url?: string };
    if (!response.ok || !payload.ok) return setMessage(payload.error ?? "Nao foi possivel publicar.");
    setMessage(`Pagina publicada em ${payload.url}`);
  }

  return (
    <form onSubmit={handleGenerate}>
      <ToolBuilderShell
        badge="Gerador de Landing Page"
        title="Responda 6 perguntas e gere uma pagina pronta"
        creditHint="Esta geracao consome 1 credito."
        loading={loading}
        loadingLabel={loadingLabel}
        submitLabel="Gerar com IA"
        credits={credits}
        error={error}
        message={message}
        fields={
          <>
            <ToolField label="Produto ou servico"><ToolInput required value={form.productOrService} onChange={(e) => setForm((s) => ({ ...s, productOrService: e.target.value }))} /></ToolField>
            <ToolField label="Publico-alvo"><ToolInput required value={form.targetAudience} onChange={(e) => setForm((s) => ({ ...s, targetAudience: e.target.value }))} /></ToolField>
            <ToolField label="Principal beneficio" className="md:col-span-2"><ToolInput required value={form.mainBenefit} onChange={(e) => setForm((s) => ({ ...s, mainBenefit: e.target.value }))} /></ToolField>
            <ToolField label="Tom de voz"><ToolInput required value={form.toneOfVoice} onChange={(e) => setForm((s) => ({ ...s, toneOfVoice: e.target.value }))} /></ToolField>
            <ToolField label="Cores preferidas"><ToolInput required value={form.preferredColors} onChange={(e) => setForm((s) => ({ ...s, preferredColors: e.target.value }))} /></ToolField>
            <ToolField label="Link de pagamento" className="md:col-span-2"><ToolInput required type="url" value={form.paymentLink} onChange={(e) => setForm((s) => ({ ...s, paymentLink: e.target.value }))} /></ToolField>
          </>
        }
        actions={
          previewHtml ? (
            <>
              <ToolActionButton type="button" onClick={() => navigator.clipboard.writeText(previewHtml)}>Copiar HTML</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("html")}>HTML</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("pdf")}>PDF</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("docx")}>Word</ToolActionButton>
              <ToolActionButton type="button" onClick={handlePublish} className="border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/15">Publicar</ToolActionButton>
            </>
          ) : null
        }
      >
        {editable ? (
          <ToolSurface title="Editor inline">
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {Object.entries(editable).map(([key, value]) => (
                <ToolField key={key} label={key}>
                  <ToolInput value={value} onChange={(e) => setEditable((p) => (p ? { ...p, [key]: e.target.value } : p))} />
                </ToolField>
              ))}
            </div>
          </ToolSurface>
        ) : null}
        {previewHtml ? (
          <ToolSurface title="Preview ao vivo" className="p-3">
            <iframe title="Landing Page Preview" className="h-[680px] w-full rounded-lg border border-white/15 bg-white" srcDoc={previewHtml} />
          </ToolSurface>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

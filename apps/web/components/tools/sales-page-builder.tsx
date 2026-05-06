"use client";

import { FormEvent, useState } from "react";
import { ToolBuilderShell } from "./tool-builder-shell";
import { ToolActionButton, ToolField, ToolInput, ToolSurface, ToolTextarea } from "./tool-ui";
import { useToolGeneration } from "./use-tool-generation";

type SalesPayload = {
  productName: string;
  originalPrice: string;
  discountPrice: string;
  targetAudience: string;
  mainPains: string;
  transformations: string;
  bonuses: string;
  testimonials: string;
  guarantee: string;
  checkoutLink: string;
};

type SalesResult = { slug: string; html: string };

const initialForm: SalesPayload = {
  productName: "",
  originalPrice: "R$997",
  discountPrice: "R$297",
  targetAudience: "",
  mainPains: "",
  transformations: "",
  bonuses: "",
  testimonials: "",
  guarantee: "Garantia incondicional de 7 dias.",
  checkoutLink: "https://checkout.stripe.com/seu-link"
};

export function SalesPageBuilder({ userId }: { userId: string }) {
  const [form, setForm] = useState<SalesPayload>(initialForm);
  const [html, setHtml] = useState("");
  const [slug, setSlug] = useState("");
  const { loading, error, message, setMessage, credits, generate } = useToolGeneration<SalesResult>("sales-page", userId);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await generate(form);
    if (!result) return;
    setHtml(result.html);
    setSlug(result.slug);
    setMessage("Pagina de vendas pronta para publicar.");
  }

  async function exportFile(format: "html" | "pdf" | "docx") {
    if (!html) return;
    if (format === "html") {
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slug || "pagina-vendas"}.html`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    const response = await fetch("/api/exports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ format, title: slug || "pagina-vendas", html })
    });
    if (!response.ok) return setMessage("Falha ao exportar arquivo.");
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug || "pagina-vendas"}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <form onSubmit={handleSubmit}>
      <ToolBuilderShell
        badge="Gerador de Pagina de Vendas"
        title="Monte sua pagina persuasiva com IA"
        creditHint="Esta geracao consome 1 credito."
        loading={loading}
        loadingLabel="Gerando pagina de vendas..."
        submitLabel="Gerar com IA"
        credits={credits}
        error={error}
        message={message}
        actions={
          html ? (
            <>
              <ToolActionButton type="button" onClick={() => navigator.clipboard.writeText(html)}>Copiar HTML</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("html")}>HTML</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("pdf")}>PDF</ToolActionButton>
              <ToolActionButton type="button" onClick={() => exportFile("docx")}>Word</ToolActionButton>
            </>
          ) : null
        }
        fields={
          <>
            <ToolField label="Nome do produto"><ToolInput required value={form.productName} onChange={(e) => setForm((s) => ({ ...s, productName: e.target.value }))} /></ToolField>
            <ToolField label="Publico-alvo"><ToolInput required value={form.targetAudience} onChange={(e) => setForm((s) => ({ ...s, targetAudience: e.target.value }))} /></ToolField>
            <ToolField label="Preco original"><ToolInput required value={form.originalPrice} onChange={(e) => setForm((s) => ({ ...s, originalPrice: e.target.value }))} /></ToolField>
            <ToolField label="Preco com desconto"><ToolInput required value={form.discountPrice} onChange={(e) => setForm((s) => ({ ...s, discountPrice: e.target.value }))} /></ToolField>
            <ToolField label="Principais dores" className="md:col-span-2"><ToolTextarea required rows={3} value={form.mainPains} onChange={(e) => setForm((s) => ({ ...s, mainPains: e.target.value }))} /></ToolField>
            <ToolField label="Principais transformacoes" className="md:col-span-2"><ToolTextarea required rows={3} value={form.transformations} onChange={(e) => setForm((s) => ({ ...s, transformations: e.target.value }))} /></ToolField>
            <ToolField label="Bonus incluidos" className="md:col-span-2"><ToolTextarea required rows={2} value={form.bonuses} onChange={(e) => setForm((s) => ({ ...s, bonuses: e.target.value }))} /></ToolField>
            <ToolField label="Depoimentos" hint="Opcional" className="md:col-span-2"><ToolTextarea rows={2} value={form.testimonials} onChange={(e) => setForm((s) => ({ ...s, testimonials: e.target.value }))} /></ToolField>
            <ToolField label="Garantia"><ToolInput required value={form.guarantee} onChange={(e) => setForm((s) => ({ ...s, guarantee: e.target.value }))} /></ToolField>
            <ToolField label="Link de checkout"><ToolInput required type="url" value={form.checkoutLink} onChange={(e) => setForm((s) => ({ ...s, checkoutLink: e.target.value }))} /></ToolField>
          </>
        }
      >
        {html ? (
          <ToolSurface title="Preview ao vivo" className="p-3">
            <iframe title="Sales Page Preview" className="h-[760px] w-full rounded-lg border border-white/15 bg-white" srcDoc={html} />
          </ToolSurface>
        ) : null}
      </ToolBuilderShell>
    </form>
  );
}

import { FileSearch, FileText, Instagram, LayoutTemplate, Megaphone, Radar, Sparkles, Video } from "lucide-react";
import { CREDIT_COSTS, TOOL_CATALOG } from "@buildtrix/shared";
import type { Route } from "next";
import Link from "next/link";

const toolLinks: Partial<Record<(typeof TOOL_CATALOG)[number]["tool"], Route>> = {
  "landing-page": "/tools/landing-page",
  "sales-page": "/tools/sales-page",
  copy: "/tools/copy",
  script: "/tools/script",
  ebook: "/tools/ebook",
  "social-content": "/tools/social-content",
  "instagram-analysis": "/tools/instagram-analysis",
  "copy-analyzer": "/tools/copy-analyzer"
};

const iconMap = {
  "landing-page": LayoutTemplate,
  "sales-page": Megaphone,
  copy: Sparkles,
  script: Video,
  ebook: FileText,
  "social-content": Radar,
  "instagram-analysis": Instagram,
  "copy-analyzer": FileSearch
} as const;

export default function ToolsPage() {
  return (
    <main className="space-y-6">
      <section className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.94),rgba(7,9,14,0.92))] p-6 md:p-7">
        <p className="text-xs uppercase tracking-[0.2em] text-blue-300">Ferramentas</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Escolha um fluxo pronto para executar</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
          Cada ferramenta foi estruturada para conduzir o usuario ate uma entrega real. Selecione o modulo, preencha o briefing e deixe a Buildtrix operar.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {TOOL_CATALOG.map((tool) => {
          const href = toolLinks[tool.tool];
          const Icon = iconMap[tool.tool];
          const credits = CREDIT_COSTS[tool.tool] ?? 1;

          return (
            <article key={tool.tool} className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.84),rgba(8,10,16,0.9))] p-5 transition hover:border-blue-400/25 hover:bg-blue-500/[0.04]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
                  <Icon className="h-5 w-5 text-blue-300" />
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  {credits} credito{credits > 1 ? "s" : ""}
                </span>
              </div>

              <h2 className="mt-6 text-lg font-semibold text-white">{tool.name}</h2>
              <p className="mt-2 text-sm leading-7 text-zinc-300">{tool.description}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-zinc-500">Disponivel em {tool.plans.join(", ")}</p>

              {href ? (
                <Link href={href} className="mt-6 inline-flex rounded-2xl bg-[#2563eb] px-4 py-2.5 text-sm font-medium text-white shadow-[0_16px_40px_rgba(37,99,235,0.22)]">
                  Abrir fluxo
                </Link>
              ) : (
                <button disabled className="mt-6 rounded-2xl border border-white/15 px-4 py-2.5 text-sm text-zinc-400">
                  Em breve
                </button>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}

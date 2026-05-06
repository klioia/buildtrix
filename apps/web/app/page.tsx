import { BuildtrixBrand } from "@/components/buildtrix-brand";
import { AppBackground, AppContainer, SectionCard } from "@/components/ui/app-shell";
import { ArrowUpRight, Bot, FileText, LayoutTemplate, PenTool, Sparkles } from "lucide-react";
import Link from "next/link";

const tools = [
  { name: "Landing Pages", desc: "Estruture promessa, secoes, CTA e preview publicavel.", icon: LayoutTemplate },
  { name: "Copy de vendas", desc: "Gere variacoes persuasivas para anuncios, e-mails e bios.", icon: Sparkles },
  { name: "Ebooks", desc: "Monte capitulos, sumario e exporte em formatos prontos.", icon: FileText },
  { name: "Roteiros", desc: "Crie scripts para video, VSL, reels, podcast e stories.", icon: PenTool }
];

export default function HomePage() {
  return (
    <AppBackground>
      <AppContainer className="space-y-8 py-8 md:py-10">
        <section className="overflow-hidden rounded-[36px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.94),rgba(7,9,14,0.92))] p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <BuildtrixBrand href="/" />
            <div className="hidden items-center gap-3 md:flex">
              <Link href="/marketing" className="rounded-2xl border border-white/12 px-4 py-2.5 text-sm text-zinc-200">Produto</Link>
              <Link href="/login" className="rounded-2xl bg-[#2563eb] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_16px_48px_rgba(37,99,235,0.32)]">Entrar</Link>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] md:text-6xl">
                Construa paginas, ofertas, conteudo e execucao com uma IA que realmente opera.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300 md:text-lg">
                Buildtrix transforma objetivos em entregas reais: landing pages, paginas de vendas, ebooks, roteiros e analises dentro de um workspace unico.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/register" className="rounded-2xl bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_48px_rgba(37,99,235,0.32)]">
                  Criar conta gratis
                </Link>
                <Link href="/marketing" className="rounded-2xl border border-white/12 px-5 py-3 text-sm text-zinc-100">
                  Ver experiencia completa
                </Link>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Preview</p>
                  <h2 className="mt-2 text-xl font-semibold">Buildtrix Console</h2>
                </div>
                <Bot className="h-5 w-5 text-blue-300" />
              </div>
              <div className="mt-4 rounded-[22px] border border-white/10 bg-[#04070d] p-4 text-xs leading-7 text-zinc-300">
                <p>{"> objective: criar landing page + copy + ebook de lead magnet"}</p>
                <p>{"> planner: decomposicao concluida"}</p>
                <p>{"> agents: design, copy, ebook, publish"}</p>
                <p>{"> status: pronto para executar"}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tools.map((tool) => (
            <SectionCard key={tool.name} className="rounded-[28px] border-white/10 bg-white/[0.03] p-5">
              <tool.icon className="h-5 w-5 text-blue-300" />
              <h2 className="mt-6 text-lg font-semibold text-white">{tool.name}</h2>
              <p className="mt-2 text-sm leading-7 text-zinc-300">{tool.desc}</p>
            </SectionCard>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <SectionCard className="rounded-[28px] border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Como funciona</p>
            <div className="mt-5 grid gap-4">
              {[
                "Voce descreve o objetivo com contexto suficiente.",
                "Buildtrix estrutura a tarefa e ativa os modulos certos.",
                "O sistema entrega saida pronta para editar, exportar ou publicar."
              ].map((step, index) => (
                <div key={step} className="flex items-start gap-4 rounded-2xl border border-white/8 bg-black/20 px-4 py-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-sm text-white">
                    0{index + 1}
                  </div>
                  <p className="text-sm leading-7 text-zinc-300">{step}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard className="rounded-[28px] border-white/10 bg-[linear-gradient(180deg,rgba(37,99,235,0.12),rgba(255,255,255,0.02))] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-blue-200">Ir para o app</p>
            <h2 className="mt-3 text-2xl font-semibold">Entre no workspace e veja a Buildtrix operando.</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-200">
              O foco aqui nao e so gerar texto. E abrir um fluxo de criacao que termina em algo usavel.
            </p>
            <Link href="/login" className="mt-8 inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-black/25 px-5 py-3 text-sm text-white">
              Abrir workspace
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </SectionCard>
        </section>
      </AppContainer>
    </AppBackground>
  );
}

import { BuildtrixBrand } from "@/components/buildtrix-brand";
import { AppBackground, AppContainer, SectionCard } from "@/components/ui/app-shell";
import { ArrowUpRight, BadgeDollarSign, FileText, LayoutTemplate, Sparkles, Video } from "lucide-react";
import Link from "next/link";

const plans = [
  { name: "Starter", monthly: "R$47", annual: "R$507,60", desc: "30 geracoes por mes" },
  { name: "Pro", monthly: "R$97", annual: "R$1.047,60", desc: "150 geracoes por mes", featured: true },
  { name: "Agencia", monthly: "R$197", annual: "R$2.127,60", desc: "Ilimitado + workspaces" }
];

const tools = [
  { title: "Landing Pages", icon: LayoutTemplate, desc: "Paginas estruturadas para publicar rapido." },
  { title: "Copy de Vendas", icon: Sparkles, desc: "Variacoes de copy prontas para ads, email e bio." },
  { title: "Ebooks", icon: FileText, desc: "Conteudo longo com organizacao e exportacao." },
  { title: "Roteiros", icon: Video, desc: "Scripts prontos para gravar, vender e explicar." }
];

export default function MarketingPage() {
  return (
    <AppBackground>
      <AppContainer className="space-y-8 py-8 md:py-10">
        <section className="overflow-hidden rounded-[36px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.95),rgba(7,9,14,0.92))] p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <BuildtrixBrand href="/" />
            <div className="hidden items-center gap-3 md:flex">
              <Link href="/login" className="rounded-2xl border border-white/12 px-4 py-2.5 text-sm text-zinc-200">Entrar</Link>
              <Link href="/register" className="rounded-2xl bg-[#2563eb] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_16px_48px_rgba(37,99,235,0.32)]">Comecar</Link>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <h1 className="max-w-4xl text-4xl font-semibold leading-[1.04] md:text-6xl">
                Crie landing pages, ebooks, roteiros e muito mais em minutos com IA.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300 md:text-lg">
                Buildtrix foi desenhada para quem precisa produzir com velocidade sem perder estrutura, clareza e cara de produto profissional.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/register" className="rounded-2xl bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_48px_rgba(37,99,235,0.32)]">
                  Criar conta gratis
                </Link>
                <Link href="/login" className="rounded-2xl border border-white/12 px-5 py-3 text-sm text-zinc-100">
                  Entrar na plataforma
                </Link>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Demonstracao</p>
                  <h2 className="mt-2 text-xl font-semibold">Execucao guiada</h2>
                </div>
                <BadgeDollarSign className="h-5 w-5 text-blue-300" />
              </div>
              <div className="mt-4 rounded-[22px] border border-white/10 bg-[#04070d] p-4 text-xs leading-7 text-zinc-300">
                <p>{"> objetivo: vender mentoria com landing + copy + roteiro"}</p>
                <p>{"> buildtrix-core: plano estruturado"}</p>
                <p>{"> agente copy: proposta principal pronta"}</p>
                <p>{"> agente design: pagina em montagem"}</p>
                <p>{"> status: entrega pronta para revisao"}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tools.map((tool) => (
            <SectionCard key={tool.title} className="rounded-[28px] border-white/10 bg-white/[0.03] p-5">
              <tool.icon className="h-5 w-5 text-blue-300" />
              <h2 className="mt-6 text-lg font-semibold">{tool.title}</h2>
              <p className="mt-2 text-sm leading-7 text-zinc-300">{tool.desc}</p>
            </SectionCard>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <SectionCard
              key={plan.name}
              className={plan.featured ? "rounded-[28px] border-blue-400/30 bg-[linear-gradient(180deg,rgba(37,99,235,0.16),rgba(255,255,255,0.03))] p-6" : "rounded-[28px] border-white/10 bg-white/[0.03] p-6"}
            >
              {plan.featured ? <p className="text-xs uppercase tracking-[0.18em] text-blue-200">Mais popular</p> : null}
              <h2 className="mt-2 text-2xl font-semibold">{plan.name}</h2>
              <p className="mt-2 text-sm text-zinc-300">{plan.desc}</p>
              <p className="mt-6 text-4xl font-semibold">{plan.monthly}<span className="text-base font-normal text-zinc-400">/mes</span></p>
              <p className="mt-2 text-sm text-zinc-400">{plan.annual}/ano · 10% off</p>
            </SectionCard>
          ))}
        </section>

        <section className="rounded-[32px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.92),rgba(7,9,14,0.9))] p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Proximo passo</p>
              <h2 className="mt-3 text-3xl font-semibold">Entre no workspace e veja a Buildtrix operando.</h2>
            </div>
            <Link href="/register" className="inline-flex items-center gap-2 rounded-2xl bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_48px_rgba(37,99,235,0.32)]">
              Criar conta agora
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </AppContainer>
    </AppBackground>
  );
}

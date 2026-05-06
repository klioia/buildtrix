import { auth } from "@/auth";
import { getPlanLabel, getUsageStats } from "@/lib/plans";
import { prisma } from "@buildtrix/database";
import { ArrowUpRight, Bot, BrainCircuit, FileStack, Gauge, Layers3, Sparkles, Zap } from "lucide-react";
import { redirect } from "next/navigation";

const modules = [
  { name: "Dev Engine", status: "Online" },
  { name: "Ebook Studio", status: "Ready" },
  { name: "Automation Engine", status: "Standby" },
  { name: "Marketing Engine", status: "Online" },
  { name: "Local Assistant", status: "Authorized" }
];

const quickActions = [
  { href: "/tools/landing-page", label: "Nova Landing", desc: "Estruturar oferta e publicar pagina." },
  { href: "/tools/copy", label: "Gerar Copy", desc: "Criar variacoes persuasivas para venda." },
  { href: "/tools/ebook", label: "Criar Ebook", desc: "Montar sumario, capitulos e exportacao." }
];

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const workspace = await (async () => {
    try {
      return await prisma.workspace.findFirst({
        where: { userId: session.user.id },
        orderBy: { createdAt: "asc" },
        select: {
          generations: {
            orderBy: { createdAt: "desc" },
            take: 8,
            select: { id: true, tool: true, status: true, createdAt: true }
          }
        }
      });
    } catch {
      return null;
    }
  })();

  const usage = getUsageStats(session.user.plan, session.user.credits);
  const planName = getPlanLabel(session.user.plan);

  return (
    <main className="grid gap-5 2xl:grid-cols-[1.5fr_0.95fr]">
      <section className="space-y-5">
        <article className="overflow-hidden rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.96),rgba(7,9,14,0.92))] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-blue-300">Buildtrix Core</p>
              <h1 className="mt-3 text-3xl font-semibold">Command Center</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
                Um painel central para abrir fluxos completos de geracao, coordenar modulos e transformar pedidos em entregas utilizaveis.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
              Core status · READY
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[240px_1fr]">
            <div className="space-y-4">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-black/25">
                    <BrainCircuit className="h-4 w-4 text-blue-300" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Plano {planName}</p>
                    <p className="text-xs text-zinc-400">Creditos atuais: {session.user.credits}</p>
                  </div>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/8">
                  <div className="h-2 rounded-full bg-[#2563eb]" style={{ width: `${usage.percentage}%` }} />
                </div>
                <p className="mt-3 text-xs text-zinc-400">
                  {usage.used}/{usage.total === 999999 ? "Ilimitado" : usage.total} usados neste ciclo
                </p>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Modules</p>
                <div className="mt-4 space-y-2">
                  {modules.map((module) => (
                    <div key={module.name} className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/20 px-3 py-3">
                      <span className="text-sm text-zinc-200">{module.name}</span>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">{module.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,10,16,0.92),rgba(4,5,10,0.96))] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Execution Console</p>
                  <p className="mt-1 text-sm text-zinc-400">Orquestracao em tempo real dos agentes e modulos ativos.</p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-blue-200">
                  <Bot className="h-3.5 w-3.5" />
                  Live session
                </div>
              </div>

              <div className="mt-4 h-[420px] overflow-auto rounded-[20px] border border-white/10 bg-[#04070d] p-4 text-xs leading-7 text-zinc-300">
                <p>{"> boot buildtrix-core --profile=workspace"}</p>
                <p>{"> load memory signature:user-default"}</p>
                <p>{"> planner -> objective decomposition complete"}</p>
                <p>{"> agents online: dev, copy, analyst, product"}</p>
                <p>{"> modules online: landing-page, copy, ebook, script"}</p>
                <p>{"> queue status: idle, ready for next objective"}</p>
                <p className="mt-4 text-zinc-500">Sugestao: "Crie minha landing page + checkout + copy principal"</p>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-2 text-zinc-200"><Gauge className="h-4 w-4 text-blue-300" /> Performance</div>
                  <p className="mt-2 text-2xl font-semibold text-white">98%</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-2 text-zinc-200"><Layers3 className="h-4 w-4 text-blue-300" /> Pipelines</div>
                  <p className="mt-2 text-2xl font-semibold text-white">12</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center gap-2 text-zinc-200"><Zap className="h-4 w-4 text-blue-300" /> Throughput</div>
                  <p className="mt-2 text-2xl font-semibold text-white">Fast</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="space-y-5">
        <article className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.92),rgba(7,9,14,0.9))] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Activity</p>
              <h2 className="mt-2 text-xl font-semibold">Agent Timeline</h2>
            </div>
            <Sparkles className="h-4 w-4 text-blue-300" />
          </div>
          <div className="mt-4 space-y-3">
            {workspace?.generations?.length ? (
              workspace.generations.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <strong className="text-sm text-zinc-100">{item.tool}</strong>
                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">status: {item.status}</p>
                    </div>
                    <span className="text-xs text-zinc-500">{new Date(item.createdAt).toLocaleString("pt-BR")}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-zinc-400">Sem execucoes recentes.</p>
            )}
          </div>
        </article>

        <article className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.92),rgba(7,9,14,0.9))] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Launchers</p>
              <h2 className="mt-2 text-xl font-semibold">Quick Actions</h2>
            </div>
            <FileStack className="h-4 w-4 text-blue-300" />
          </div>
          <div className="mt-4 grid gap-3">
            {quickActions.map((action) => (
              <a key={action.href} href={action.href} className="group rounded-2xl border border-white/10 bg-black/20 px-4 py-4 transition hover:border-blue-400/25 hover:bg-blue-500/[0.06]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{action.label}</p>
                    <p className="mt-1 text-sm leading-6 text-zinc-400">{action.desc}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:text-blue-300" />
                </div>
              </a>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}

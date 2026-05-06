import { auth } from "@/auth";
import { BuildtrixBrand } from "@/components/buildtrix-brand";
import { Bot, CreditCard, FolderKanban, LayoutDashboard, Settings2, Sparkles, TerminalSquare } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Command Center", icon: LayoutDashboard },
  { href: "/tools", label: "Tools", icon: Sparkles },
  { href: "/history", label: "History", icon: FolderKanban },
  { href: "/settings", label: "Settings", icon: Settings2 },
  { href: "/plans", label: "Plans", icon: CreditCard }
] as Array<{ href: Route; label: string; icon: React.ComponentType<{ className?: string }> }>;

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06080f] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_16%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.07]" />
        <div className="absolute -left-24 top-[-80px] h-[260px] w-[260px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute right-[-110px] top-[120px] h-[320px] w-[320px] rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative grid min-h-screen grid-cols-1 xl:grid-cols-[288px_1fr]">
        <aside className="hidden border-r border-white/10 bg-[linear-gradient(180deg,rgba(4,5,10,0.94),rgba(8,10,18,0.88))] p-5 xl:flex xl:flex-col">
          <BuildtrixBrand href="/dashboard" />

          <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04]">
                <Bot className="h-5 w-5 text-blue-300" />
              </div>
              <div>
                <p className="text-sm font-medium">{session.user.name ?? "Workspace"}</p>
                <p className="text-xs text-zinc-400">{session.user.email}</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-xs text-blue-100">
              Core online · Modulos prontos para ativacao
            </div>
          </div>

          <nav className="mt-6 space-y-1.5">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-zinc-200 transition hover:bg-white/[0.06]">
                <item.icon className="h-4 w-4 text-zinc-500" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8 rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-4">
            <div className="flex items-center gap-3">
              <TerminalSquare className="h-4 w-4 text-blue-300" />
              <p className="text-sm font-medium text-white">Execution mode</p>
            </div>
            <p className="mt-2 text-xs leading-6 text-zinc-400">
              Use Buildtrix para abrir um fluxo completo: estrategia, copy, estrutura e entrega final em um unico workspace.
            </p>
          </div>

          <div className="mt-auto pt-4">
            <Link href="/marketing" className="block rounded-2xl border border-white/15 bg-white/[0.03] px-3 py-3 text-center text-sm text-zinc-100">
              Buildtrix Site
            </Link>
          </div>
        </aside>

        <div className="flex min-h-screen flex-col">
          <header className="border-b border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl md:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="xl:hidden">
                <BuildtrixBrand href="/dashboard" compact />
              </div>
              <div className="flex-1 rounded-2xl border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] px-4 py-3 text-xs text-zinc-300">
                Buildtrix Console · Descreva um objetivo para gerar produto, automacao, copy ou codigo
              </div>
              <div className="rounded-2xl border border-blue-400/25 bg-blue-500/10 px-3 py-3 text-xs text-blue-200">LIVE</div>
            </div>
          </header>

          <main className="flex-1 px-4 py-4 md:px-6 md:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

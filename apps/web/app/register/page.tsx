"use client";

import { BuildtrixBrand } from "@/components/buildtrix-brand";
import { AuthCard, AuthFeature, AuthShell, AuthShowcase } from "@/components/ui/app-shell";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

type AuthProvidersResponse = Record<string, { id: string; name: string }> | null;

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [providersLoaded, setProvidersLoaded] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadProviders() {
      try {
        const response = await fetch("/api/auth/providers");
        const providers = (await response.json()) as AuthProvidersResponse;
        if (!ignore) {
          setGoogleEnabled(Boolean(providers?.google));
          setProvidersLoaded(true);
        }
      } catch {
        if (!ignore) {
          setGoogleEnabled(false);
          setProvidersLoaded(true);
        }
      }
    }

    loadProviders();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const payload = (await response.json()) as { ok: boolean; error?: string };
    if (!response.ok || !payload.ok) {
      setError(payload.error ?? "Nao foi possivel cadastrar.");
      setLoading(false);
      return;
    }

    const loginResult = await signIn("credentials", { email, password, redirect: false, callbackUrl: "/dashboard" });
    setLoading(false);

    if (!loginResult || loginResult.error) {
      router.push("/login");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <AuthShell>
      <div className="grid w-full max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <AuthShowcase
          title="Comece com uma base pronta para criar e vender mais rapido."
          description="Sua conta abre acesso ao dashboard, creditos, ferramentas e historico. A ideia e sair do cadastro ja produzindo algo util."
        >
          <AuthFeature title="Workspace unificado" description="Tudo fica no mesmo ambiente: geracao, revisao, historico e proximas acoes." />
          <AuthFeature title="Fluxo orientado" description="Cada ferramenta conduz o usuario com campos claros e uma entrega utilizavel." />
          <AuthFeature title="Base para escalar" description="O produto ja nasce com cara de SaaS e estrutura para novos modulos." />
        </AuthShowcase>

        <AuthCard>
          <BuildtrixBrand />
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Nova conta</p>
            <h1 className="mt-3 text-3xl font-semibold">Criar conta</h1>
            <p className="mt-3 text-sm leading-7 text-zinc-300">Acesse seu workspace e gere conteudo profissional com IA desde o primeiro login.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div><label className="mb-2 block text-sm text-zinc-300" htmlFor="name">Nome</label><input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none ring-blue-500/70 transition focus:ring-2" /></div>
            <div><label className="mb-2 block text-sm text-zinc-300" htmlFor="email">Email</label><input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none ring-blue-500/70 transition focus:ring-2" /></div>
            <div><label className="mb-2 block text-sm text-zinc-300" htmlFor="password">Senha</label><input id="password" type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none ring-blue-500/70 transition focus:ring-2" /></div>
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            <button type="submit" disabled={loading} className="w-full rounded-2xl bg-[#2563eb] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_48px_rgba(37,99,235,0.35)] disabled:opacity-60">{loading ? "Criando conta..." : "Criar conta"}</button>
          </form>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                if (!googleEnabled) {
                  setError("Google ainda nao esta configurado neste ambiente.");
                  return;
                }
                void signIn("google", { callbackUrl: "/dashboard" });
              }}
              disabled={!googleEnabled || !providersLoaded}
              className="w-full rounded-2xl border border-white/15 bg-white/[0.02] px-4 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            >
              {providersLoaded
                ? googleEnabled
                  ? "Continuar com Google"
                  : "Google indisponivel neste ambiente"
                : "Verificando Google..."}
            </button>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm text-zinc-400">
            <span>Ja possui conta?</span>
            <Link href="/login" className="text-blue-300 hover:text-blue-200">Entrar</Link>
          </div>
        </AuthCard>
      </div>
    </AuthShell>
  );
}


"use client";

import { BuildtrixBrand } from "@/components/buildtrix-brand";
import { AuthCard, AuthFeature, AuthShell, AuthShowcase } from "@/components/ui/app-shell";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type AuthProvidersResponse = Record<string, { id: string; name: string }> | null;

export default function LoginPage() {
  const [callbackUrl, setCallbackUrl] = useState("/dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [providersLoaded, setProvidersLoaded] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const callback = params.get("callbackUrl");
    if (callback) setCallbackUrl(callback);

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

    const result = await signIn("credentials", { email, password, redirect: false, callbackUrl });

    setLoading(false);
    if (!result || result.error) {
      setError("Email ou senha invalidos.");
      return;
    }

    window.location.href = result.url ?? callbackUrl;
  }

  async function handleDemoLogin() {
    setLoading(true);
    setError(null);

    const result = await signIn("credentials", {
      email: "demo@buildtrix.app",
      password: "buildtrix123",
      redirect: false,
      callbackUrl
    });

    setLoading(false);

    if (!result || result.error) {
      setError("Nao foi possivel entrar no modo demo.");
      return;
    }

    window.location.href = result.url ?? callbackUrl;
  }

  return (
    <AuthShell>
      <div className="grid w-full max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <AuthShowcase
          title="Um workspace de IA feito para construir, vender e operar."
          description="Buildtrix organiza execucao, conteudo e automacao em um unico fluxo. A proposta aqui e entrar e ja comecar a produzir."
        >
          <AuthFeature title="Command Center real" description="Acompanhe geracoes, agentes, creditos e historico em uma interface unica e clara." />
          <AuthFeature title="Ferramentas prontas" description="Landing pages, ebooks, roteiros, analises e copy com estrutura profissional." />
          <AuthFeature title="Modo demo imediato" description="Entre em segundos para validar a experiencia antes de configurar tudo." />
        </AuthShowcase>

        <AuthCard>
          <BuildtrixBrand />
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Acesso seguro</p>
            <h1 className="mt-3 text-3xl font-semibold">Entrar na plataforma</h1>
            <p className="mt-3 text-sm leading-7 text-zinc-300">Demo local: <span className="text-white">demo@buildtrix.app</span> / <span className="text-white">buildtrix123</span></p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-zinc-300" htmlFor="email">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none ring-blue-500/70 transition focus:ring-2" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-zinc-300" htmlFor="password">Senha</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none ring-blue-500/70 transition focus:ring-2" />
            </div>
            {error ? <p className="text-sm text-rose-300">{error}</p> : null}
            <button type="submit" disabled={loading} className="w-full rounded-2xl bg-[#2563eb] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_48px_rgba(37,99,235,0.35)] disabled:opacity-60">{loading ? "Entrando..." : "Entrar com email"}</button>
          </form>

          <div className="mt-4 grid gap-3">
            <button
              type="button"
              onClick={() => {
                if (!googleEnabled) {
                  setError("Google ainda nao esta configurado neste ambiente.");
                  return;
                }
                void signIn("google", { callbackUrl });
              }}
              disabled={!googleEnabled || !providersLoaded}
              className="w-full rounded-2xl border border-white/15 bg-white/[0.02] px-4 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            >
              {providersLoaded
                ? googleEnabled
                  ? "Entrar com Google"
                  : "Google indisponivel neste ambiente"
                : "Verificando Google..."}
            </button>
            <button type="button" onClick={handleDemoLogin} className="w-full rounded-2xl border border-blue-400/25 bg-blue-500/10 px-4 py-3 text-sm font-medium text-blue-100">
              Entrar no modo demo
            </button>
          </div>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm text-zinc-400">
            <span>Ainda nao tem conta?</span>
            <Link href="/register" className="text-blue-300 hover:text-blue-200">Criar conta</Link>
          </div>
        </AuthCard>
      </div>
    </AuthShell>
  );
}



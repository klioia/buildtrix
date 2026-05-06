"use client";

import { ReactNode } from "react";

type Credits = {
  debited: number;
  remaining: number;
};

type ToolBuilderShellProps = {
  badge: string;
  title: string;
  creditHint: string;
  loading: boolean;
  loadingLabel: string;
  submitLabel: string;
  credits: Credits | null;
  error: string | null;
  message: string | null;
  fields: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
};

export function ToolBuilderShell({
  badge,
  title,
  creditHint,
  loading,
  loadingLabel,
  submitLabel,
  credits,
  error,
  message,
  fields,
  actions,
  children
}: ToolBuilderShellProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
        <p className="text-xs uppercase tracking-[0.18em] text-blue-300">{badge}</p>
        <h1 className="mt-2 text-3xl font-semibold text-zinc-100">{title}</h1>
        <p className="mt-2 text-sm text-zinc-400">{creditHint}</p>
      </section>

      <div className="grid gap-4 rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.84),rgba(8,10,16,0.9))] p-6 md:grid-cols-2">
        {fields}

        <div className="md:col-span-2 flex flex-wrap items-center gap-3">
          <button disabled={loading} className="rounded-2xl bg-[#2563eb] px-4 py-3 text-sm font-medium text-white shadow-[0_16px_40px_rgba(37,99,235,0.22)] disabled:opacity-60">
            {loading ? loadingLabel : submitLabel}
          </button>
          {actions}
          {credits ? (
            <span className="text-sm text-zinc-400">
              Creditos: -{credits.debited} · Restantes: {credits.remaining}
            </span>
          ) : null}
        </div>

        {error ? <p className="md:col-span-2 text-sm text-rose-300">{error}</p> : null}
        {message ? <p className="md:col-span-2 text-sm text-emerald-300">{message}</p> : null}
      </div>

      {children}
    </div>
  );
}

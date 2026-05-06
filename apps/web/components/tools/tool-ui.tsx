"use client";

import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function ToolField({
  label,
  hint,
  className,
  children
}: {
  label: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("space-y-2 text-sm", className)}>
      <span className="block font-medium text-zinc-100">{label}</span>
      {hint ? <span className="block text-xs leading-6 text-zinc-500">{hint}</span> : null}
      {children}
    </label>
  );
}

export function ToolInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-2xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-blue-400/30 focus:bg-black/25 focus:ring-2 focus:ring-blue-500/20",
        props.className
      )}
    />
  );
}

export function ToolTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-2xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-blue-400/30 focus:bg-black/25 focus:ring-2 focus:ring-blue-500/20",
        props.className
      )}
    />
  );
}

export function ToolSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "w-full rounded-2xl border border-white/12 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-400/30 focus:bg-black/25 focus:ring-2 focus:ring-blue-500/20",
        props.className
      )}
    />
  );
}

export function ToolSurface({
  title,
  action,
  className,
  children
}: {
  title: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={cn("rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.84),rgba(8,10,16,0.9))] p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </article>
  );
}

export function ToolActionButton({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "rounded-2xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-100 transition hover:border-blue-400/25 hover:bg-blue-500/[0.06] disabled:opacity-50",
        className
      )}
    >
      {children}
    </button>
  );
}

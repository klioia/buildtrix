import type { ReactNode } from "react";

type ToolPageFrameProps = {
  category: string;
  title: string;
  description: string;
  credits: string;
  plans: string[];
  children: ReactNode;
};

export function ToolPageFrame({
  category,
  title,
  description,
  credits,
  plans,
  children
}: ToolPageFrameProps) {
  return (
    <main className="space-y-6">
      <section className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.94),rgba(7,9,14,0.92))] p-6 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-blue-300">{category}</p>
            <h1 className="mt-3 text-3xl font-semibold md:text-4xl">{title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">{description}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-right">
            <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">Consumo</p>
            <p className="mt-1 text-sm text-white">{credits}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {plans.map((plan) => (
            <span key={plan} className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              {plan}
            </span>
          ))}
        </div>
      </section>

      {children}
    </main>
  );
}

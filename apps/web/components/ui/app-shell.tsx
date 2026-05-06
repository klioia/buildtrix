import { cn } from "@/lib/cn";

export function AppBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070910] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.18),transparent_26%),radial-gradient(circle_at_85%_15%,rgba(37,99,235,0.12),transparent_22%),linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent_18%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.08]" />
        <div className="absolute -left-24 top-[-120px] h-[320px] w-[320px] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-24 top-[120px] h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-3xl" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export function AppContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-14", className)}>{children}</div>;
}

export function SectionCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-3xl border border-white/15 bg-black/35 p-6 backdrop-blur-xl", className)}>{children}</section>;
}

export function HeroHeader({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <SectionCard className="p-7 md:p-8">
      <p className="text-sm tracking-wide text-blue-300">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-sm text-zinc-200 md:text-base">{description}</p>
      {children ? <div className="mt-6 flex flex-wrap gap-3">{children}</div> : null}
    </SectionCard>
  );
}

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <AppBackground>
      <div className="relative flex min-h-screen items-center justify-center p-4 md:p-8">{children}</div>
    </AppBackground>
  );
}

export function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full rounded-[32px] border border-white/12 bg-[linear-gradient(180deg,rgba(15,18,26,0.96),rgba(8,10,16,0.92))] p-7 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:p-8">
      {children}
    </div>
  );
}

export function AuthShowcase({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="hidden min-h-[640px] flex-col justify-between rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,9,16,0.98),rgba(4,6,12,0.96))] p-8 lg:flex">
      <div>
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_left,rgba(37,99,235,0.3),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] p-8">
          <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full border border-blue-400/25 bg-blue-500/10 blur-2xl" />
          <div className="absolute right-6 top-6 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,1)]" />
          <h2 className="max-w-sm text-4xl font-semibold leading-tight text-white">{title}</h2>
          <p className="mt-4 max-w-md text-base leading-8 text-zinc-300">{description}</p>
        </div>
      </div>

      <div className="grid gap-4">{children}</div>
    </div>
  );
}

export function AuthFeature({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4">
      <div className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_14px_rgba(96,165,250,0.8)]" />
      <div>
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="mt-1 text-sm leading-6 text-zinc-400">{description}</p>
      </div>
    </div>
  );
}


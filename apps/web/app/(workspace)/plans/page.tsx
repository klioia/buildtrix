const plans = [
  {
    id: "starter",
    name: "Starter",
    monthly: "R$47",
    annual: "R$507,60",
    credits: "30 geracoes por mes",
    highlight: false,
    features: ["Landing Page", "Pagina de Vendas", "Copy", "Conteudo para Redes"]
  },
  {
    id: "pro",
    name: "Pro",
    monthly: "R$97",
    annual: "R$1.047,60",
    credits: "150 geracoes por mes",
    highlight: true,
    features: ["Todas as ferramentas", "Export HTML, PDF e Word", "Publicacao em subdominio", "Suporte prioritario"]
  },
  {
    id: "agency",
    name: "Agencia",
    monthly: "R$197",
    annual: "R$2.127,60",
    credits: "Geracoes ilimitadas",
    highlight: false,
    features: ["Tudo do Pro", "Ate 5 workspaces", "White-label", "API de acesso"]
  }
];

export default function PlansPage() {
  return (
    <main className="space-y-6">
      <section className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.94),rgba(7,9,14,0.92))] p-6 md:p-7">
        <p className="text-xs uppercase tracking-[0.2em] text-blue-300">Planos</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Escolha o plano ideal para o seu ritmo</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
          Todos os planos incluem o workspace da Buildtrix. No anual, o desconto aplicado e de 10% sobre a recorrencia mensal.
        </p>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={
              plan.highlight
                ? "rounded-[28px] border border-blue-400/30 bg-[linear-gradient(180deg,rgba(37,99,235,0.16),rgba(255,255,255,0.03))] p-6"
                : "rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-6"
            }
          >
            {plan.highlight ? <p className="text-xs uppercase tracking-[0.18em] text-blue-200">Mais popular</p> : null}
            <h2 className="mt-2 text-2xl font-semibold text-white">{plan.name}</h2>
            <p className="mt-2 text-sm text-zinc-300">{plan.credits}</p>
            <p className="mt-6 text-4xl font-semibold text-white">
              {plan.monthly}
              <span className="ml-1 text-base font-normal text-zinc-400">/mes</span>
            </p>
            <p className="mt-2 text-sm text-zinc-400">{plan.annual}/ano · 10% off</p>

            <ul className="mt-6 space-y-3 text-sm text-zinc-200">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  {feature}
                </li>
              ))}
            </ul>

            <button className="mt-8 w-full rounded-2xl bg-[#2563eb] px-4 py-3 text-sm font-medium text-white shadow-[0_16px_40px_rgba(37,99,235,0.22)]">
              Selecionar {plan.name}
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}

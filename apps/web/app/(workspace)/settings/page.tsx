import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
  const databaseConfigured = Boolean(process.env.DATABASE_URL);

  return (
    <main className="space-y-6">
      <section className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.94),rgba(7,9,14,0.92))] p-6 md:p-7">
        <p className="text-xs uppercase tracking-[0.2em] text-blue-300">Configuracoes</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Conta e workspace</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
          Informacoes principais do usuario e da base de operacao atual dentro da Buildtrix.
        </p>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-5">
          <h2 className="text-xl font-semibold text-white">Perfil</h2>
          <dl className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">Nome</dt>
              <dd className="mt-2 text-sm text-white">{session.user.name ?? "Nao definido"}</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">E-mail</dt>
              <dd className="mt-2 text-sm text-white">{session.user.email}</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">Plano</dt>
              <dd className="mt-2 text-sm text-white">{session.user.plan}</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <dt className="text-xs uppercase tracking-[0.18em] text-zinc-500">Creditos atuais</dt>
              <dd className="mt-2 text-sm text-white">{session.user.credits}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-5">
          <h2 className="text-xl font-semibold text-white">Estado do workspace</h2>
          <div className="mt-5 space-y-3">
            {[
              "Buildtrix Core online e pronta para receber novos objetivos.",
              "Modulos podem ser ativados conforme o fluxo escolhido.",
              "Creditos e historico permanecem vinculados ao usuario autenticado."
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm leading-7 text-zinc-300">
                {item}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-5">
        <h2 className="text-xl font-semibold text-white">Integracoes e ambiente</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Google OAuth</p>
            <p className="mt-2 text-sm text-white">{googleEnabled ? "Configurado" : "Nao configurado"}</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {googleEnabled
                ? "O login com Google esta disponivel neste ambiente."
                : "Preencha GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET para liberar o botao de Google."}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Banco de dados</p>
            <p className="mt-2 text-sm text-white">{databaseConfigured ? "Configurado" : "Nao configurado"}</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              O app fica mais estavel localmente quando o Postgres da Buildtrix esta ativo antes de usar cadastro e historico persistente.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

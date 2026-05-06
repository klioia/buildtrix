import { auth } from "@/auth";
import { prisma } from "@buildtrix/database";
import Link from "next/link";
import { redirect } from "next/navigation";

type SearchParams = {
  q?: string;
  tool?: string;
  status?: string;
};

export default async function HistoryPage({
  searchParams
}: {
  searchParams?: SearchParams;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const query = (searchParams?.q ?? "").trim();
  const tool = (searchParams?.tool ?? "").trim();
  const status = (searchParams?.status ?? "").trim();

  const workspace = await (async () => {
    try {
      return await prisma.workspace.findFirst({
        where: { userId: session.user.id },
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          generations: {
            where: {
              ...(tool ? { tool } : {}),
              ...(status ? { status: status as never } : {}),
              ...(query
                ? {
                    OR: [
                      { tool: { contains: query, mode: "insensitive" } },
                      { prompt: { contains: query, mode: "insensitive" } }
                    ]
                  }
                : {})
            },
            orderBy: { createdAt: "desc" },
            take: 100,
            select: {
              id: true,
              tool: true,
              status: true,
              createdAt: true
            }
          },
          publishedPages: {
            orderBy: { publishedAt: "desc" },
            take: 20,
            select: {
              id: true,
              slug: true,
              tool: true,
              title: true,
              publishedAt: true
            }
          }
        }
      });
    } catch (error) {
      console.error("[history] failed to load workspace history", error);
      return null;
    }
  })();

  return (
    <main className="space-y-6">
      <section className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(12,14,22,0.94),rgba(7,9,14,0.92))] p-6 md:p-7">
        <p className="text-xs uppercase tracking-[0.2em] text-blue-300">Historico</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Geracoes e publicacoes</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
          Acompanhe o que ja foi gerado, filtre por tipo de fluxo e revise as paginas publicadas em um unico painel.
        </p>
      </section>

      <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-5">
        <form className="grid gap-3 lg:grid-cols-4" method="GET">
          <input
            name="q"
            defaultValue={query}
            placeholder="Buscar por termo..."
            className="rounded-2xl border border-white/15 bg-black/20 px-4 py-3 text-sm"
          />
          <select name="tool" defaultValue={tool} className="rounded-2xl border border-white/15 bg-black/20 px-4 py-3 text-sm">
            <option value="">Todas as ferramentas</option>
            <option value="landing-page">landing-page</option>
            <option value="sales-page">sales-page</option>
            <option value="copy">copy</option>
            <option value="script">script</option>
            <option value="ebook">ebook</option>
            <option value="social-content">social-content</option>
            <option value="instagram-analysis">instagram-analysis</option>
            <option value="copy-analyzer">copy-analyzer</option>
          </select>
          <select name="status" defaultValue={status} className="rounded-2xl border border-white/15 bg-black/20 px-4 py-3 text-sm">
            <option value="">Todos os status</option>
            <option value="completed">completed</option>
            <option value="processing">processing</option>
            <option value="queued">queued</option>
            <option value="failed">failed</option>
          </select>
          <button type="submit" className="rounded-2xl bg-[#2563eb] px-4 py-3 text-sm font-medium text-white">
            Filtrar
          </button>
        </form>
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-5">
          <h2 className="text-xl font-semibold text-white">Ultimas geracoes</h2>
          <div className="mt-4 space-y-3">
            {workspace?.generations.length ? (
              workspace.generations.map((item) => (
                <article key={item.id} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <strong className="text-zinc-100">{item.tool}</strong>
                    <span className="text-zinc-500">{new Date(item.createdAt).toLocaleString("pt-BR")}</span>
                  </div>
                  <p className="mt-2 text-zinc-300">Status: {item.status}</p>
                </article>
              ))
            ) : (
              <p className="text-sm text-zinc-400">Nenhuma geracao encontrada com os filtros atuais.</p>
            )}
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(12,14,22,0.86),rgba(8,10,16,0.92))] p-5">
          <h2 className="text-xl font-semibold text-white">Paginas publicadas</h2>
          <div className="mt-4 space-y-3">
            {workspace?.publishedPages.length ? (
              workspace.publishedPages.map((item) => (
                <article key={item.id} className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <strong className="text-zinc-100">{item.title}</strong>
                    <span className="text-zinc-500">{new Date(item.publishedAt).toLocaleString("pt-BR")}</span>
                  </div>
                  <p className="mt-2 text-zinc-300">Ferramenta: {item.tool}</p>
                  <Link href={`/p/${item.slug}`} className="mt-3 inline-block text-blue-300">
                    /p/{item.slug}
                  </Link>
                </article>
              ))
            ) : (
              <p className="text-sm text-zinc-400">Nenhuma pagina publicada ate agora.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

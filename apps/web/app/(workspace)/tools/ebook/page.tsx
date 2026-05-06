import { auth } from "@/auth";
import { EbookBuilder } from "@/components/tools/ebook-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function EbookToolPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Ebook Studio"
      description="Produza um material completo com sumario, capitulos e exportacao para lead magnet, venda ou educacao."
      credits="5 creditos por geracao"
      plans={["Pro", "Agencia"]}
    >
      <EbookBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

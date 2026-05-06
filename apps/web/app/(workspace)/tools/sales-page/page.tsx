import { auth } from "@/auth";
import { SalesPageBuilder } from "@/components/tools/sales-page-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function SalesPageToolPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Sales Page Builder"
      description="Monte uma estrutura de vendas mais agressiva, com dores, transformacoes, bonus e saida pronta para publicar."
      credits="1 credito por geracao"
      plans={["Starter", "Pro", "Agencia"]}
    >
      <SalesPageBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

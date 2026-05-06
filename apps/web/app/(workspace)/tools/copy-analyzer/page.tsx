import { auth } from "@/auth";
import { CopyAnalyzerBuilder } from "@/components/tools/copy-analyzer-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function CopyAnalyzerPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Copy Analyzer"
      description="Audite uma copy ou pagina de vendas, identifique gargalos de conversao e receba melhorias praticas."
      credits="1 credito por geracao"
      plans={["Pro", "Agencia"]}
    >
      <CopyAnalyzerBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

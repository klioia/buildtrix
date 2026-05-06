import { auth } from "@/auth";
import { InstagramAnalysisBuilder } from "@/components/tools/instagram-analysis-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function InstagramAnalysisPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Instagram Analysis"
      description="Avalie posicionamento, consistencia e potencial de crescimento com relatorio acionavel e ideias de conteudo."
      credits="3 creditos por geracao"
      plans={["Pro", "Agencia"]}
    >
      <InstagramAnalysisBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

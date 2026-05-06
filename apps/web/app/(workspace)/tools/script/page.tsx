import { auth } from "@/auth";
import { ScriptBuilder } from "@/components/tools/script-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function ScriptToolPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Script Generator"
      description="Crie roteiros com estrutura pronta para gravacao, venda, conteudo organico ou explicacao tecnica."
      credits="1 credito por geracao"
      plans={["Pro", "Agencia"]}
    >
      <ScriptBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

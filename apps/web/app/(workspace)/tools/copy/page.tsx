import { auth } from "@/auth";
import { CopyBuilder } from "@/components/tools/copy-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function CopyToolPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Copy Generator"
      description="Gere variacoes de copy com foco comercial para anuncio, bio, e-mail, WhatsApp ou headline principal."
      credits="1 credito por geracao"
      plans={["Starter", "Pro", "Agencia"]}
    >
      <CopyBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

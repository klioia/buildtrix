import { auth } from "@/auth";
import { SocialContentBuilder } from "@/components/tools/social-content-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function SocialContentToolPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Social Content Planner"
      description="Planeje o mes de conteudo com calendario editorial, legendas e ideias adaptadas ao seu nicho."
      credits="1 credito por geracao"
      plans={["Starter", "Pro", "Agencia"]}
    >
      <SocialContentBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

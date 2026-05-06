import { auth } from "@/auth";
import { LandingPageBuilder } from "@/components/tools/landing-page-builder";
import { ToolPageFrame } from "@/components/tools/tool-page-frame";
import { redirect } from "next/navigation";

export default async function LandingPageToolPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <ToolPageFrame
      category="Tool Flow"
      title="Landing Page Builder"
      description="Construa uma pagina completa para oferta, captura ou validacao com briefing guiado, preview e exportacao."
      credits="1 credito por geracao"
      plans={["Starter", "Pro", "Agencia"]}
    >
      <LandingPageBuilder userId={session.user.id} />
    </ToolPageFrame>
  );
}

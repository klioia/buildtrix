import { auth } from "@/auth";
import { prisma } from "@buildtrix/database";
import { NextResponse } from "next/server";
import { z } from "zod";

const publishSchema = z.object({
  slug: z.string().min(3).max(64).regex(/^[a-z0-9-]+$/),
  tool: z.string().min(2),
  title: z.string().min(2),
  html: z.string().min(20),
  generationId: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ ok: false, error: "Não autenticado." }, { status: 401 });
    }

    if (session.user.plan === "STARTER") {
      return NextResponse.json(
        { ok: false, error: "Publicação em subdomínio disponível apenas para PRO e AGÊNCIA." },
        { status: 403 }
      );
    }

    const payload = publishSchema.parse(await request.json());

    const workspace = await prisma.workspace.findFirst({
      where: { userId: session.user.id },
      orderBy: { createdAt: "asc" },
      select: { id: true }
    });

    if (!workspace) {
      return NextResponse.json({ ok: false, error: "Workspace não encontrado." }, { status: 404 });
    }

    const existing = await prisma.publishedPage.findUnique({
      where: { slug: payload.slug },
      select: { id: true, workspaceId: true }
    });

    if (existing && existing.workspaceId !== workspace.id) {
      return NextResponse.json({ ok: false, error: "Slug já está em uso." }, { status: 409 });
    }

    const page = existing
      ? await prisma.publishedPage.update({
          where: { id: existing.id },
          data: {
            tool: payload.tool,
            title: payload.title,
            html: payload.html,
            generationId: payload.generationId
          }
        })
      : await prisma.publishedPage.create({
          data: {
            slug: payload.slug,
            tool: payload.tool,
            title: payload.title,
            html: payload.html,
            workspaceId: workspace.id,
            generationId: payload.generationId
          }
        });

    return NextResponse.json({ ok: true, slug: page.slug, url: `/p/${page.slug}` });
  } catch (error) {
    console.error("[publish] failed", error);
    return NextResponse.json({ ok: false, error: "Falha ao publicar página." }, { status: 400 });
  }
}

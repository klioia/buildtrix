import { toDocx, toHtml, toPdf } from "@buildtrix/exporters";
import { NextResponse } from "next/server";
import { z } from "zod";

const exportSchema = z.object({
  format: z.enum(["html", "pdf", "docx"]),
  title: z.string().min(1).default("buildtrix-export"),
  html: z.string().min(1)
});

function safeFilename(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "buildtrix-export";
}

export async function POST(request: Request) {
  try {
    const payload = exportSchema.parse(await request.json());
    const name = safeFilename(payload.title);

    if (payload.format === "html") {
      const content = toHtml({ title: payload.title, html: payload.html });
      return new Response(content, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Disposition": `attachment; filename="${name}.html"`
        }
      });
    }

    if (payload.format === "pdf") {
      const buffer = await toPdf({ title: payload.title, html: payload.html });
      return new Response(buffer, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${name}.pdf"`
        }
      });
    }

    const buffer = await toDocx({ title: payload.title, html: payload.html });
    return new Response(buffer, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${name}.docx"`
      }
    });
  } catch (error) {
    console.error("[exports] failed", error);
    return NextResponse.json({ ok: false, error: "Falha ao exportar arquivo." }, { status: 400 });
  }
}

import { prisma } from "@buildtrix/database";
import { CREDIT_COSTS, TOOL_CATALOG, type ToolName } from "@buildtrix/shared";
import { Router } from "express";
import { z } from "zod";
import { analyzeCopy } from "../lib/copy-analyzer.js";
import { generateCopy } from "../lib/copy-generator.js";
import { generateEbook } from "../lib/ebook-generator.js";
import { analyzeInstagramProfile } from "../lib/instagram-analysis.js";
import { generateLandingPage } from "../lib/landing-page.js";
import { generateSalesPage } from "../lib/sales-page.js";
import { generateSocialContent } from "../lib/social-content-generator.js";
import { generateScript } from "../lib/script-generator.js";

const generationSchema = z.object({
  userId: z.string().min(1),
  workspaceId: z.string().min(1).optional(),
  tool: z.enum([
    "landing-page",
    "sales-page",
    "ebook",
    "script",
    "instagram-analysis",
    "copy",
    "social-content",
    "copy-analyzer"
  ]),
  input: z.record(z.any()),
  refinement: z.boolean().optional().default(false)
});

const landingInputSchema = z.object({
  productOrService: z.string().min(3),
  targetAudience: z.string().min(3),
  mainBenefit: z.string().min(3),
  toneOfVoice: z.string().min(2),
  preferredColors: z.string().min(2),
  paymentLink: z.string().url()
});

const salesInputSchema = z.object({
  productName: z.string().min(3),
  originalPrice: z.string().min(2),
  discountPrice: z.string().min(2),
  targetAudience: z.string().min(3),
  mainPains: z.string().min(3),
  transformations: z.string().min(3),
  bonuses: z.string().min(3),
  testimonials: z.string().optional(),
  guarantee: z.string().min(3),
  checkoutLink: z.string().url()
});

const copyInputSchema = z.object({
  subtype: z.enum(["ads", "email", "instagram-bio", "whatsapp", "headlines"]),
  product: z.string().min(3),
  audience: z.string().min(3),
  objective: z.string().min(3),
  tone: z.string().min(2)
});

const scriptInputSchema = z.object({
  subtype: z.enum(["youtube", "reels", "vsl", "podcast", "stories"]),
  theme: z.string().min(3),
  productOrService: z.string().optional(),
  audience: z.string().min(3),
  duration: z.string().min(1),
  platform: z.string().min(2)
});

const ebookInputSchema = z.object({
  theme: z.string().min(3),
  audience: z.string().min(3),
  chapters: z.number().int().min(3).max(12),
  tone: z.enum(["didatico", "direto", "inspiracional"]),
  goal: z.enum(["vender", "capturar-lead", "educar"])
});

const socialInputSchema = z.object({
  niche: z.string().min(3),
  frequencyPerWeek: z.number().int().min(1).max(7),
  voice: z.string().min(2),
  objective: z.string().min(3)
});

const instagramInputSchema = z.object({
  username: z.string().min(2)
});

const copyAnalyzerInputSchema = z.object({
  content: z.string().min(40),
  objective: z.string().optional()
});

const toolSet = new Set<ToolName>(TOOL_CATALOG.map((item) => item.tool));
const demoState = {
  credits: 999
};

type InstagramPersistPayload = { username: string; data: unknown; report: string } | null;

async function computeGeneratedResult(
  tool: ToolName,
  input: Record<string, unknown>
): Promise<{ generatedResult: any; instagramPersist: InstagramPersistPayload }> {
  let instagramPersist: InstagramPersistPayload = null;

  const generatedResult = await (async () => {
    if (tool === "landing-page") {
      const landingParsed = landingInputSchema.safeParse(input);
      if (!landingParsed.success) {
        throw new Error("Dados incompletos para geracao de landing page.");
      }

      const landing = generateLandingPage(landingParsed.data);
      return {
        title: `Landing page para ${landingParsed.data.productOrService}`,
        summary: "Landing page gerada com estrutura pronta para publicacao.",
        ...landing
      };
    }

    if (tool === "sales-page") {
      const salesParsed = salesInputSchema.safeParse(input);
      if (!salesParsed.success) {
        throw new Error("Dados incompletos para geracao de pagina de vendas.");
      }

      const page = generateSalesPage(salesParsed.data);
      return {
        title: `Pagina de vendas para ${salesParsed.data.productName}`,
        summary: "Pagina persuasiva gerada com urgencia, escassez, prova social e garantia.",
        ...page
      };
    }

    if (tool === "copy") {
      const copyParsed = copyInputSchema.safeParse(input);
      if (!copyParsed.success) {
        throw new Error("Dados incompletos para geracao de copy.");
      }

      const copy = generateCopy(copyParsed.data);
      return {
        title: `Copy para ${copyParsed.data.product}`,
        summary: copy.summary,
        subtype: copyParsed.data.subtype,
        variants: copy.variants
      };
    }

    if (tool === "script") {
      const scriptParsed = scriptInputSchema.safeParse(input);
      if (!scriptParsed.success) {
        throw new Error("Dados incompletos para geracao de roteiro.");
      }

      const script = generateScript(scriptParsed.data);
      return {
        title: `Roteiro para ${scriptParsed.data.theme}`,
        summary: script.summary,
        subtype: scriptParsed.data.subtype,
        blocks: script.blocks
      };
    }

    if (tool === "ebook") {
      const ebookParsed = ebookInputSchema.safeParse(input);
      if (!ebookParsed.success) {
        throw new Error("Dados incompletos para geracao de ebook.");
      }

      const ebook = generateEbook(ebookParsed.data);
      return {
        title: ebook.title,
        summary: `Ebook com ${ebookParsed.data.chapters} capitulos gerado com sucesso.`,
        subtitle: ebook.subtitle,
        description: ebook.description,
        toc: ebook.toc,
        chapters: ebook.chapters,
        html: ebook.html
      };
    }

    if (tool === "social-content") {
      const socialParsed = socialInputSchema.safeParse(input);
      if (!socialParsed.success) {
        throw new Error("Dados incompletos para geracao de conteudo social.");
      }

      const social = generateSocialContent(socialParsed.data);
      return {
        title: `Conteudo social para ${socialParsed.data.niche}`,
        summary: social.summary,
        calendar: social.calendar,
        captions: social.captions,
        thread: social.thread,
        linkedinPost: social.linkedinPost,
        ideas: social.ideas
      };
    }

    if (tool === "instagram-analysis") {
      const instagramParsed = instagramInputSchema.safeParse(input);
      if (!instagramParsed.success) {
        throw new Error("Dados incompletos para analise de Instagram.");
      }

      const analysis = await analyzeInstagramProfile(instagramParsed.data);
      instagramPersist = {
        username: analysis.username,
        data: {
          profile: analysis.profile,
          score: analysis.score,
          breakdown: analysis.breakdown,
          strengths: analysis.strengths,
          weaknesses: analysis.weaknesses,
          actionPlan: analysis.actionPlan,
          ideas: analysis.ideas
        },
        report: analysis.reportText
      };

      return {
        title: `Analise do perfil @${analysis.username}`,
        summary: `Score ${analysis.score}/100 com plano de acao priorizado.`,
        username: analysis.username,
        profile: analysis.profile,
        score: analysis.score,
        breakdown: analysis.breakdown,
        strengths: analysis.strengths,
        weaknesses: analysis.weaknesses,
        actionPlan: analysis.actionPlan,
        ideas: analysis.ideas,
        reportHtml: analysis.reportHtml
      };
    }

    if (tool === "copy-analyzer") {
      const analyzerParsed = copyAnalyzerInputSchema.safeParse(input);
      if (!analyzerParsed.success) {
        throw new Error("Dados incompletos para analise de copy.");
      }

      const analyzed = analyzeCopy(analyzerParsed.data);
      return {
        title: "Analise de copy concluida",
        summary: `Score estimado de conversao: ${analyzed.score}/100.`,
        ...analyzed
      };
    }

    return {
      title: `Saida inicial para ${tool}`,
      summary: "Pipeline de creditos ativo com resultado base.",
      output: input
    };
  })();

  return {
    generatedResult,
    instagramPersist
  };
}

export const generationsRouter = Router();

generationsRouter.post("/generations", async (req, res) => {
  const parsed = generationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: "Payload invalido para geracao.",
      issues: parsed.error.flatten()
    });
  }

  const { userId, tool, input, refinement } = parsed.data;

  if (!toolSet.has(tool)) {
    return res.status(400).json({ ok: false, error: "Ferramenta invalida." });
  }

  if (userId === "demo-user") {
    const demoCost = refinement ? (CREDIT_COSTS.refinement ?? 1) : (CREDIT_COSTS[tool] ?? 1);
    if (demoState.credits < demoCost) {
      return res.status(402).json({
        ok: false,
        error: "Creditos insuficientes no modo demo.",
        required: demoCost,
        available: demoState.credits
      });
    }

    const { generatedResult } = await computeGeneratedResult(tool, input);
    demoState.credits = Math.max(0, demoState.credits - demoCost);

    return res.json({
      ok: true,
      generationId: `demo-${Date.now()}`,
      status: "completed",
      tool,
      credits: { debited: demoCost, remaining: demoState.credits },
      result: generatedResult
    });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, credits: true, plan: true }
  });

  if (!user) {
    return res.status(404).json({ ok: false, error: "Usuario nao encontrado." });
  }

  const workspace = parsed.data.workspaceId
    ? await prisma.workspace.findFirst({
        where: { id: parsed.data.workspaceId, userId }
      })
    : await prisma.workspace.findFirst({
        where: { userId },
        orderBy: { createdAt: "asc" }
      });

  if (!workspace) {
    return res.status(404).json({ ok: false, error: "Workspace nao encontrado para este usuario." });
  }

  const creditCost = refinement ? (CREDIT_COSTS.refinement ?? 1) : (CREDIT_COSTS[tool] ?? 1);

  if (user.credits < creditCost) {
    return res.status(402).json({
      ok: false,
      error: "Creditos insuficientes.",
      required: creditCost,
      available: user.credits
    });
  }

  const startedAt = Date.now();

  try {
    const draft = await prisma.generation.create({
      data: {
        workspaceId: workspace.id,
        tool,
        prompt: JSON.stringify(input),
        status: "processing"
      }
    });

    const { generatedResult, instagramPersist } = await computeGeneratedResult(tool, input);

    const result = await prisma.$transaction(async (tx) => {
      const updatedUser = await tx.user.update({
        where: { id: user.id },
        data: { credits: { decrement: creditCost } },
        select: { credits: true }
      });

      const generation = await tx.generation.update({
        where: { id: draft.id },
        data: { status: "completed", result: generatedResult as any }
      });

      if (instagramPersist) {
        await tx.instagramAnalysis.create({
          data: {
            workspaceId: workspace.id,
            username: instagramPersist.username,
            data: instagramPersist.data as any,
            report: instagramPersist.report
          }
        });
      }

      return { generation, updatedUser };
    });

    return res.json({
      ok: true,
      generationId: result.generation.id,
      status: result.generation.status,
      tool,
      credits: {
        debited: creditCost,
        remaining: result.updatedUser.credits
      },
      durationMs: Date.now() - startedAt,
      result: generatedResult
    });
  } catch (error) {
    console.error("[generation] failed", error);
    return res.status(500).json({
      ok: false,
      error: "Falha ao processar geracao. Creditos nao foram debitados."
    });
  }
});

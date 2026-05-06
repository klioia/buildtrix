export type Plan = "STARTER" | "PRO" | "AGENCY";

export type ToolName =
  | "landing-page"
  | "sales-page"
  | "ebook"
  | "script"
  | "instagram-analysis"
  | "copy"
  | "social-content"
  | "copy-analyzer";

export type GenerationStatus = "queued" | "processing" | "completed" | "failed";

export interface GenerationPayload {
  workspaceId: string;
  tool: ToolName;
  input: Record<string, unknown>;
}

export interface CreditCostMap {
  [key: string]: number;
}

export const CREDIT_COSTS: CreditCostMap = {
  "landing-page": 1,
  "sales-page": 1,
  copy: 1,
  script: 1,
  "social-content": 1,
  "copy-analyzer": 1,
  "instagram-analysis": 3,
  ebook: 5,
  refinement: 1
};

export const PLAN_MONTHLY_CREDITS: Record<Plan, number> = {
  STARTER: 30,
  PRO: 150,
  AGENCY: 999999
};

export const PLAN_LABELS: Record<Plan, string> = {
  STARTER: "Starter",
  PRO: "Pro",
  AGENCY: "Agencia"
};

export type ToolCatalogItem = {
  tool: ToolName;
  name: string;
  description: string;
  plans: Plan[];
};

export const TOOL_CATALOG: ToolCatalogItem[] = [
  {
    tool: "landing-page",
    name: "Gerador de Landing Page",
    description: "Cria landing pages completas com CTA, FAQ e prova social.",
    plans: ["STARTER", "PRO", "AGENCY"]
  },
  {
    tool: "sales-page",
    name: "Gerador de Pagina de Vendas",
    description: "Monta estrutura de vendas com gatilhos e oferta pronta.",
    plans: ["STARTER", "PRO", "AGENCY"]
  },
  {
    tool: "copy",
    name: "Gerador de Copy",
    description: "Gera copies para ads, e-mail, WhatsApp e headlines.",
    plans: ["STARTER", "PRO", "AGENCY"]
  },
  {
    tool: "social-content",
    name: "Conteudo para Redes",
    description: "Planeja calendario editorial e legendas por nicho.",
    plans: ["STARTER", "PRO", "AGENCY"]
  },
  {
    tool: "ebook",
    name: "Gerador de Ebook",
    description: "Produz sumario e capitulos completos para exportar.",
    plans: ["PRO", "AGENCY"]
  },
  {
    tool: "script",
    name: "Gerador de Roteiro",
    description: "Cria roteiros para YouTube, Reels, VSL e podcast.",
    plans: ["PRO", "AGENCY"]
  },
  {
    tool: "instagram-analysis",
    name: "Analise de Instagram",
    description: "Avalia perfil, engajamento e plano de acao pratico.",
    plans: ["PRO", "AGENCY"]
  },
  {
    tool: "copy-analyzer",
    name: "Analisador de Copy",
    description: "Audita textos de vendas com score de conversao.",
    plans: ["PRO", "AGENCY"]
  }
];

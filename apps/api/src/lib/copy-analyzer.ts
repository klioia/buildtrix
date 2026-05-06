type CopyAnalyzerInput = {
  content: string;
  objective?: string;
};

type AnalyzerResult = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  triggersUsed: string[];
  triggersMissing: string[];
  suggestions: Array<{
    title: string;
    explanation: string;
    example: string;
  }>;
};

const triggerMap = [
  { key: "urgencia", pattern: /\b(hoje|agora|ultim[ao]s?|prazo|encerra)\b/i },
  { key: "escassez", pattern: /\b(vagas?|limitad[oa]|restam|dispon[ií]vel)\b/i },
  { key: "prova-social", pattern: /\b(clientes?|alunos?|depoimento|caso real|resultado)\b/i },
  { key: "garantia", pattern: /\b(garantia|reembolso|sem risco)\b/i },
  { key: "cta", pattern: /\b(clique|compre|entre|fale comigo|quero)\b/i },
  { key: "ancoragem", pattern: /\b(de\s*r\$|por\s*r\$|antes|agora)\b/i }
];

function hasHeadline(content: string) {
  return (content.split("\n")[0]?.trim().length ?? 0) >= 20;
}

function sentenceCount(content: string) {
  return content
    .split(/[.!?]/)
    .map((part) => part.trim())
    .filter(Boolean).length;
}

function paragraphCount(content: string) {
  return content
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean).length;
}

function scoreContent(content: string, used: string[], missing: string[]) {
  let score = 45;

  if (hasHeadline(content)) score += 10;
  if (sentenceCount(content) >= 10) score += 8;
  if (paragraphCount(content) >= 4) score += 7;
  score += used.length * 5;
  score -= missing.length * 4;

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function analyzeCopy(input: CopyAnalyzerInput): AnalyzerResult {
  const content = input.content.trim();
  const used = triggerMap.filter((item) => item.pattern.test(content)).map((item) => item.key);
  const missing = triggerMap.filter((item) => !item.pattern.test(content)).map((item) => item.key);
  const score = scoreContent(content, used, missing);

  const strengths: string[] = [];
  const weaknesses: string[] = [];

  if (hasHeadline(content)) strengths.push("Headline inicial presente e com tamanho aceitável.");
  else weaknesses.push("Falta uma headline forte no início para prender atenção.");

  if (paragraphCount(content) >= 4) strengths.push("Estrutura em blocos facilita leitura e retenção.");
  else weaknesses.push("Texto muito compacto; falta quebrar em blocos com respiros visuais.");

  if (used.includes("cta")) strengths.push("Há chamada para ação identificável.");
  else weaknesses.push("CTA fraco ou ausente.");

  if (used.includes("prova-social")) strengths.push("Existe elemento de prova social no texto.");
  else weaknesses.push("Sem prova social clara para reforçar confiança.");

  const suggestions = [
    {
      title: "Reforçar abertura com promessa clara",
      explanation: "Abra com resultado mensurável e público específico para aumentar retenção inicial.",
      example: "Exemplo: \"Como [público] pode [resultado] em [prazo] sem [objeção]\"."
    },
    {
      title: "Adicionar bloco de prova social",
      explanation: "Depoimentos curtos ou mini estudos de caso elevam credibilidade e reduzem objeção.",
      example: "Exemplo: \"Em 21 dias, João saiu de X para Y com este método\"."
    },
    {
      title: "Intensificar CTA final",
      explanation: "Fechamento deve ser inequívoco, com ação direta e próxima etapa definida.",
      example: "Exemplo: \"Clique no botão agora e garanta sua vaga nesta condição\"."
    },
    {
      title: "Inserir urgência e escassez reais",
      explanation: "Janelas temporais e limites de vagas aumentam decisão imediata quando verdadeiros.",
      example: "Exemplo: \"Inscrições até sexta às 23:59 ou enquanto houver 20 vagas\"."
    }
  ];

  return {
    score,
    strengths,
    weaknesses,
    triggersUsed: used,
    triggersMissing: missing,
    suggestions
  };
}

type SocialInput = {
  niche: string;
  frequencyPerWeek: number;
  voice: string;
  objective: string;
};

type CalendarItem = {
  week: number;
  day: string;
  format: "carrossel" | "reels" | "feed" | "live";
  theme: string;
  hook: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function makeCalendar(input: SocialInput): CalendarItem[] {
  const freq = clamp(input.frequencyPerWeek, 1, 7);
  const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const formats: CalendarItem["format"][] = ["carrossel", "reels", "feed", "reels", "carrossel", "feed", "live"];
  const total = 4 * freq;
  return Array.from({ length: total }, (_, idx) => {
    const week = Math.floor(idx / freq) + 1;
    const slot = idx % freq;
    const day = days[slot] ?? "Seg";
    const format = formats[(idx + week) % formats.length] ?? "feed";
    return {
      week,
      day,
      format,
      theme: `${input.niche}: tema prático ${idx + 1}`,
      hook: `Como ${input.objective} usando ${input.niche} sem complicação`
    };
  });
}

function makeIdeas(niche: string): string[] {
  return Array.from({ length: 30 }, (_, idx) => `${idx + 1}. Ideia de conteúdo para ${niche} com foco em resultado prático`);
}

export function generateSocialContent(input: SocialInput) {
  const calendar = makeCalendar(input);
  const captions = {
    carrossel: `Carrossel (${input.voice}): 5 passos para ${input.objective} em ${input.niche}. CTA: salve para aplicar.`,
    reels: `Reels (${input.voice}): erro comum em ${input.niche} + correção em 20 segundos. CTA: envie para alguém.`,
    feed: `Post feed (${input.voice}): bastidor real de ${input.niche} e lição prática da semana.`
  };

  const thread = [
    `1/7 ${input.niche}: por que a maioria trava em ${input.objective}.`,
    "2/7 O problema não é falta de esforço, é falta de sistema.",
    "3/7 Comece com diagnóstico simples.",
    "4/7 Defina execução semanal com metas reais.",
    "5/7 Revise com dados, não com achismo.",
    "6/7 Repita o que funciona e corte ruído.",
    `7/7 Resultado: progresso consistente em ${input.objective}.`
  ];

  const linkedinPost =
    `Se você atua em ${input.niche}, ${input.objective} não depende de sorte.\n\n` +
    "Depende de processo, repetição e revisão.\n\n" +
    "Nos últimos projetos, o padrão foi claro: clareza operacional gera escala.\n\n" +
    "Qual etapa está mais fraca hoje no seu processo?";

  return {
    summary: "Pacote social completo gerado: calendário, legendas, thread, LinkedIn e 30 ideias.",
    calendar,
    captions,
    thread,
    linkedinPost,
    ideas: makeIdeas(input.niche)
  };
}

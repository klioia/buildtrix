type ScriptInput = {
  subtype: "youtube" | "reels" | "vsl" | "podcast" | "stories";
  theme: string;
  productOrService?: string;
  audience: string;
  duration: string;
  platform: string;
};

type ScriptBlock = {
  timestamp: string;
  title: string;
  speech: string;
  direction: string;
};

function normalizeDuration(duration: string, fallbackSeconds: number) {
  const onlyNumber = Number.parseInt(duration.replace(/[^\d]/g, ""), 10);
  if (Number.isNaN(onlyNumber)) return fallbackSeconds;
  return onlyNumber;
}

function toTimestamp(seconds: number) {
  const mm = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const ss = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mm}:${ss}`;
}

function buildYoutube(input: ScriptInput): ScriptBlock[] {
  const total = normalizeDuration(input.duration, 480);
  const cut1 = total * 0.12;
  const cut2 = total * 0.5;
  const cut3 = total * 0.82;
  return [
    {
      timestamp: `${toTimestamp(0)} - ${toTimestamp(cut1)}`,
      title: "Gancho",
      speech: `Se você é ${input.audience} e quer resolver ${input.theme}, este vídeo vai te mostrar um caminho direto e aplicável.`,
      direction: "Plano fechado, energia alta, corte rápido nos 3 primeiros segundos."
    },
    {
      timestamp: `${toTimestamp(cut1)} - ${toTimestamp(cut2)}`,
      title: "Contexto",
      speech: `O problema central de ${input.theme} é falta de processo. Vou simplificar em passos objetivos para ${input.platform}.`,
      direction: "Alternar talking head e tela com bullets."
    },
    {
      timestamp: `${toTimestamp(cut2)} - ${toTimestamp(cut3)}`,
      title: "Estratégia prática",
      speech: `Passo 1: diagnóstico rápido. Passo 2: execução semanal. Passo 3: revisão com métrica. Isso acelera resultado para ${input.audience}.`,
      direction: "Inserir exemplos visuais e transições curtas."
    },
    {
      timestamp: `${toTimestamp(cut3)} - ${toTimestamp(total)}`,
      title: "CTA",
      speech: input.productOrService
        ? `Se você quer encurtar esse caminho, ${input.productOrService} foi criado para isso. Link na descrição.`
        : "Se este conteúdo fez sentido, curta, compartilhe e comente sua maior dificuldade.",
      direction: "Plano médio com legenda de CTA."
    }
  ];
}

function buildReels(input: ScriptInput): ScriptBlock[] {
  const total = normalizeDuration(input.duration, 30);
  const cut1 = total * 0.2;
  const cut2 = total * 0.65;
  return [
    {
      timestamp: `${toTimestamp(0)} - ${toTimestamp(cut1)}`,
      title: "Hook",
      speech: `Quer destravar ${input.theme} em poucos passos?`,
      direction: "Câmera próxima + texto grande na tela."
    },
    {
      timestamp: `${toTimestamp(cut1)} - ${toTimestamp(cut2)}`,
      title: "Valor",
      speech: `Para ${input.audience}: comece com uma ação simples por dia, mantenha consistência e ajuste com base no retorno.`,
      direction: "Cortes rápidos a cada frase."
    },
    {
      timestamp: `${toTimestamp(cut2)} - ${toTimestamp(total)}`,
      title: "CTA",
      speech: input.productOrService
        ? `Quer o passo a passo pronto? ${input.productOrService}.`
        : "Salva este vídeo para aplicar ainda hoje.",
      direction: "Encerrar com tela limpa e CTA central."
    }
  ];
}

function buildVsl(input: ScriptInput): ScriptBlock[] {
  return [
    {
      timestamp: "00:00 - 00:40",
      title: "Abertura persuasiva",
      speech: `Hoje você vai entender por que ${input.audience} continuam travados em ${input.theme} e como virar esse jogo.`,
      direction: "Voz firme, música de fundo leve, visual premium."
    },
    {
      timestamp: "00:40 - 02:00",
      title: "Dor e amplificação",
      speech: `Sem método, o custo de oportunidade cresce toda semana. Isso drena tempo, energia e receita.`,
      direction: "Usar exemplos de cenário real e contraste antes/depois."
    },
    {
      timestamp: "02:00 - 04:00",
      title: "Solução",
      speech: input.productOrService
        ? `${input.productOrService} organiza execução, foco e escala para quem busca evolução real.`
        : `A solução é simples: estrutura + rotina + correção contínua aplicada em ${input.platform}.`,
      direction: "Mostrar framework visual em 3 passos."
    },
    {
      timestamp: "04:00 - 05:00",
      title: "Oferta e CTA",
      speech: "Se você quer avançar agora, este é o momento de agir e aplicar com suporte.",
      direction: "Tela de oferta com botão evidente."
    }
  ];
}

function buildPodcast(input: ScriptInput): ScriptBlock[] {
  return [
    {
      timestamp: "00:00 - 03:00",
      title: "Abertura",
      speech: `No episódio de hoje: ${input.theme} para ${input.audience}.`,
      direction: "Introdução com contexto e promessa de valor."
    },
    {
      timestamp: "03:00 - 18:00",
      title: "Bloco principal",
      speech: "Perguntas sugeridas: Qual erro mais comum? O que muda em 30 dias? Como medir progresso?",
      direction: "Conduzir com perguntas abertas e exemplos práticos."
    },
    {
      timestamp: "18:00 - 25:00",
      title: "Aplicação prática",
      speech: "Resumo em três ações objetivas para o ouvinte aplicar ainda hoje.",
      direction: "Tom didático e direto."
    },
    {
      timestamp: "25:00 - 30:00",
      title: "Encerramento",
      speech: input.productOrService
        ? `Para aprofundar, conheça ${input.productOrService}.`
        : "Convide para seguir e enviar dúvidas para próximos episódios.",
      direction: "Fecho com CTA claro."
    }
  ];
}

function buildStories(input: ScriptInput): ScriptBlock[] {
  return [
    {
      timestamp: "Story 1",
      title: "Atenção",
      speech: `Você também sente dificuldade com ${input.theme}?`,
      direction: "Vídeo selfie curto com texto na tela."
    },
    {
      timestamp: "Story 2",
      title: "Dor",
      speech: `A maioria de ${input.audience} trava por falta de direção simples.`,
      direction: "Fundo limpo + legenda grande."
    },
    {
      timestamp: "Story 3",
      title: "Virada",
      speech: `Quando você segue processo, ${input.theme} vira resultado previsível.`,
      direction: "Mostrar bastidor ou print de resultado."
    },
    {
      timestamp: "Story 4",
      title: "Oferta",
      speech: input.productOrService
        ? `Eu uso ${input.productOrService} para acelerar essa execução.`
        : "Tenho um passo a passo para quem quer aplicar agora.",
      direction: "Sticker de enquete ou pergunta."
    },
    {
      timestamp: "Story 5",
      title: "CTA",
      speech: "Responde aqui com \"quero\" e eu te envio os próximos passos.",
      direction: "Tela com CTA forte e espaço para interação."
    }
  ];
}

export function generateScript(input: ScriptInput) {
  const generators = {
    youtube: buildYoutube,
    reels: buildReels,
    vsl: buildVsl,
    podcast: buildPodcast,
    stories: buildStories
  };

  const blocks = generators[input.subtype](input);

  return {
    summary: `Roteiro ${input.subtype.toUpperCase()} gerado para ${input.platform}.`,
    blocks
  };
}

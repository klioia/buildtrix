type CopyInput = {
  subtype: "ads" | "email" | "instagram-bio" | "whatsapp" | "headlines";
  product: string;
  audience: string;
  objective: string;
  tone: string;
};

type CopyVariant = {
  title: string;
  content: string;
};

function buildAdCopies(input: CopyInput): CopyVariant[] {
  return [
    {
      title: "Anúncio 1 (direto)",
      content: `${input.audience}, pare de perder tempo com soluções genéricas. ${input.product} foi criado para ${input.objective}. Resultado prático com tom ${input.tone}.`
    },
    {
      title: "Anúncio 2 (dor + solução)",
      content: `Se você é ${input.audience}, sabe como é frustrante não alcançar ${input.objective}. Com ${input.product}, você transforma isso em execução clara e previsível.`
    },
    {
      title: "Anúncio 3 (prova + CTA)",
      content: `Profissionais ${input.audience} estão usando ${input.product} para acelerar ${input.objective}. Clique e veja como aplicar hoje mesmo.`
    }
  ];
}

function buildEmailCopies(input: CopyInput): CopyVariant[] {
  return [
    {
      title: "E-mail 1",
      content: `Assunto: Como ${input.audience} podem alcançar ${input.objective}\n\nOlá,\n\nSe você busca ${input.objective}, ${input.product} foi pensado para isso. A proposta é simples: execução objetiva, linguagem ${input.tone} e foco em resultado.\n\nQuer ver na prática?\n`
    },
    {
      title: "E-mail 2",
      content: `Assunto: Você está a um passo de ${input.objective}\n\n${input.audience},\n\nMuita gente trava por falta de clareza no processo. ${input.product} organiza o caminho e entrega direção para atingir ${input.objective} com consistência.\n\nResponder este e-mail já é um bom começo.\n`
    },
    {
      title: "E-mail 3",
      content: `Assunto: Último lembrete para ${input.objective}\n\nPassando para lembrar: ${input.product} é ideal para ${input.audience} que querem ${input.objective} com velocidade e estratégia.\n\nMe diga se quer os próximos passos.\n`
    }
  ];
}

function buildBioCopies(input: CopyInput): CopyVariant[] {
  return [
    {
      title: "Bio 1",
      content: `${input.product} para ${input.audience}\nAjudo você a ${input.objective}\nMétodo ${input.tone}\n⬇️ Comece aqui`
    },
    {
      title: "Bio 2",
      content: `${input.audience} | ${input.product}\nTransforme ${input.objective} em processo\nConteúdo ${input.tone} e prático\n👇`
    },
    {
      title: "Bio 3",
      content: `Estratégia para ${input.audience}\n${input.product}\nFoco em ${input.objective}\nClique para saber mais`
    }
  ];
}

function buildWhatsAppCopies(input: CopyInput): CopyVariant[] {
  return [
    {
      title: "WhatsApp 1 (abertura)",
      content: `Oi! Vi que você é ${input.audience}. Posso te mostrar como ${input.product} ajuda a ${input.objective} de forma ${input.tone}?`
    },
    {
      title: "WhatsApp 2 (follow-up)",
      content: `Passando para reforçar: ${input.product} foi criado para ${input.audience} que querem ${input.objective} com menos tentativa e erro. Quer que eu te envie um resumo rápido?`
    },
    {
      title: "WhatsApp 3 (reengajamento)",
      content: `Ainda faz sentido para você evoluir em ${input.objective}? Se sim, eu te mostro como aplicar ${input.product} ainda esta semana.`
    }
  ];
}

function buildHeadlines(input: CopyInput): CopyVariant[] {
  const lines = [
    `Como ${input.audience} podem finalmente ${input.objective}`,
    `${input.product}: o caminho mais direto para ${input.objective}`,
    `Pare de travar: ${input.objective} começa com o método certo`,
    `O sistema usado por ${input.audience} para acelerar resultados`,
    `De esforço desorganizado para ${input.objective} com clareza`,
    `${input.objective} sem complicação: comece por aqui`,
    `A virada de chave para ${input.audience} crescerem com consistência`,
    `${input.product} aplicado com estratégia ${input.tone}`,
    `Se seu foco é ${input.objective}, esta é sua próxima decisão`,
    `A headline que vende para ${input.audience} hoje`
  ];

  return lines.map((line, index) => ({
    title: `Headline #${index + 1}`,
    content: line
  }));
}

export function generateCopy(input: CopyInput) {
  const map = {
    ads: buildAdCopies,
    email: buildEmailCopies,
    "instagram-bio": buildBioCopies,
    whatsapp: buildWhatsAppCopies,
    headlines: buildHeadlines
  };

  const variants = map[input.subtype](input);

  return {
    summary: `Geradas ${variants.length} variações para ${input.subtype}.`,
    variants
  };
}

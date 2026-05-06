type EbookInput = {
  theme: string;
  audience: string;
  chapters: number;
  tone: "didatico" | "direto" | "inspiracional";
  goal: "vender" | "capturar-lead" | "educar";
};

type EbookChapter = {
  title: string;
  subtitle: string;
  content: string;
  highlight: string;
};

function buildChapter(theme: string, audience: string, tone: string, index: number): EbookChapter {
  const chapterNumber = index + 1;
  return {
    title: `Capítulo ${chapterNumber}: ${theme} em ação`,
    subtitle: `Estratégia prática para ${audience}`,
    content:
      `Este capítulo apresenta uma aplicação objetiva de ${theme} para ${audience}. ` +
      `No tom ${tone}, a proposta é sair da teoria e executar com clareza. ` +
      `Use este bloco como roteiro para implantação semanal, acompanhando evolução e pontos de ajuste.`,
    highlight: `Ação-chave: defina um objetivo mensurável para os próximos 7 dias e execute sem pular etapas.`
  };
}

function goalText(goal: EbookInput["goal"]) {
  if (goal === "vender") return "converter leitores em compradores";
  if (goal === "capturar-lead") return "gerar leads qualificados";
  return "educar com profundidade e aplicação prática";
}

export function generateEbook(input: EbookInput) {
  const chapters = Array.from({ length: input.chapters }, (_, index) =>
    buildChapter(input.theme, input.audience, input.tone, index)
  );

  const summary = chapters.map((chapter) => chapter.title);
  const subtitle = `Guia prático para ${input.audience}`;
  const description = `Ebook criado para ${goalText(input.goal)} sobre ${input.theme}.`;

  const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${input.theme} | Ebook</title>
    <style>
      body { margin: 0; font-family: Inter, system-ui, sans-serif; background:#0b1020; color:#f8fafc; }
      .container { max-width: 860px; margin: 0 auto; padding: 40px 20px 80px; }
      .cover, .card { border: 1px solid rgba(255,255,255,.14); border-radius: 18px; background: rgba(255,255,255,.04); }
      .cover { padding: 38px; background: linear-gradient(160deg, rgba(37,99,235,.28), rgba(124,58,237,.2)); }
      h1 { margin: 0; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.08; }
      .subtitle { margin-top: 10px; color: #c7d2fe; }
      .meta { margin-top: 20px; color: rgba(248,250,252,.78); font-size: 14px; }
      h2 { margin: 0 0 14px; font-size: 1.3rem; }
      .toc, .chapter { margin-top: 20px; padding: 22px; }
      ol { margin: 0; padding-left: 20px; display: grid; gap: 8px; }
      .chapter p { color: rgba(248,250,252,.84); line-height: 1.72; }
      .highlight { margin-top: 14px; border-left: 3px solid #60a5fa; padding-left: 12px; color: #bfdbfe; }
    </style>
  </head>
  <body>
    <div class="container">
      <section class="cover">
        <h1>${input.theme}</h1>
        <p class="subtitle">${subtitle}</p>
        <p class="meta">${description}</p>
      </section>

      <section class="card toc">
        <h2>Sumário</h2>
        <ol>
          ${summary.map((item) => `<li>${item}</li>`).join("")}
        </ol>
      </section>

      ${chapters
        .map(
          (chapter) => `<section class="card chapter">
            <h2>${chapter.title}</h2>
            <p><strong>${chapter.subtitle}</strong></p>
            <p>${chapter.content}</p>
            <p class="highlight">${chapter.highlight}</p>
          </section>`
        )
        .join("")}
    </div>
  </body>
</html>`;

  return {
    title: input.theme,
    subtitle,
    description,
    toc: summary,
    chapters,
    html
  };
}

type LandingInput = {
  productOrService: string;
  targetAudience: string;
  mainBenefit: string;
  toneOfVoice: string;
  preferredColors: string;
  paymentLink: string;
};

type LandingEditable = {
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  faqQuestion: string;
  faqAnswer: string;
};

function safeSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function parsePalette(preferredColors: string) {
  const normalized = preferredColors.toLowerCase();
  if (normalized.includes("verde")) return ["#0b1220", "#16a34a", "#bbf7d0"];
  if (normalized.includes("vermelho")) return ["#0f0a0a", "#dc2626", "#fecaca"];
  if (normalized.includes("roxo")) return ["#0a0a12", "#7c3aed", "#ddd6fe"];
  if (normalized.includes("laranja")) return ["#140e08", "#ea580c", "#fed7aa"];
  return ["#0a0a0f", "#2563eb", "#dbeafe"];
}

export function generateLandingPage(input: LandingInput) {
  const [bgColor, accentColor, softColor] = parsePalette(input.preferredColors);
  const slug = safeSlug(input.productOrService || "landing-buildtrix");
  const editable: LandingEditable = {
    eyebrow: `${input.productOrService} para ${input.targetAudience}`,
    heroTitle: `Conquiste ${input.mainBenefit} com uma oferta feita para ${input.targetAudience}`,
    heroSubtitle: `Landing page gerada no tom ${input.toneOfVoice}. Ajuste textos, publique e escale vendas sem travar no design.`,
    primaryCta: "Quero começar agora",
    faqQuestion: `Essa solução funciona para ${input.targetAudience}?`,
    faqAnswer: `Sim. A estrutura foi criada para falar com ${input.targetAudience} e direcionar para ${input.mainBenefit}.`
  };

  const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${input.productOrService} | Buildtrix</title>
    <style>
      :root {
        --bg: ${bgColor};
        --accent: ${accentColor};
        --soft: ${softColor};
        --text: #f8fafc;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        background: radial-gradient(circle at top right, rgba(37,99,235,.25), transparent 40%), var(--bg);
        color: var(--text);
      }
      .wrap { max-width: 1040px; margin: 0 auto; padding: 56px 20px 80px; }
      .hero, .card { border: 1px solid rgba(255,255,255,.12); border-radius: 20px; background: rgba(255,255,255,.04); }
      .hero { padding: 44px; }
      .eyebrow { color: var(--soft); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; }
      h1 { font-size: clamp(2rem, 4vw, 3.3rem); margin: 12px 0 10px; line-height: 1.1; }
      p { color: rgba(248,250,252,.82); line-height: 1.65; }
      .cta { display: inline-block; margin-top: 18px; padding: 12px 18px; border-radius: 999px; background: var(--accent); color: white; text-decoration: none; font-weight: 700; }
      .grid { display: grid; gap: 16px; margin-top: 18px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }
      .card { padding: 22px; }
      .price { margin-top: 24px; font-size: 2rem; font-weight: 800; color: var(--soft); }
      .faq { margin-top: 24px; }
      .faq strong { display: block; margin-bottom: 8px; }
      .footer { margin-top: 36px; font-size: 13px; color: rgba(248,250,252,.6); }
    </style>
  </head>
  <body>
    <div class="wrap">
      <section class="hero">
        <span class="eyebrow">${editable.eyebrow}</span>
        <h1>${editable.heroTitle}</h1>
        <p>${editable.heroSubtitle}</p>
        <a class="cta" href="${input.paymentLink}" target="_blank" rel="noreferrer">${editable.primaryCta}</a>
      </section>

      <section class="grid">
        <article class="card">
          <h3>Benefício principal</h3>
          <p>${input.mainBenefit}</p>
        </article>
        <article class="card">
          <h3>Para quem é</h3>
          <p>${input.targetAudience}</p>
        </article>
        <article class="card">
          <h3>Tom de comunicação</h3>
          <p>${input.toneOfVoice}</p>
        </article>
      </section>

      <section class="card price">
        Oferta especial para ${input.targetAudience}
      </section>

      <section class="card faq">
        <strong>${editable.faqQuestion}</strong>
        <p>${editable.faqAnswer}</p>
      </section>

      <div class="footer">Página gerada com Buildtrix • ${new Date().toLocaleDateString("pt-BR")}</div>
    </div>
  </body>
</html>`;

  return { slug, html, editable };
}

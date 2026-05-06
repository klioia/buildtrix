type SalesInput = {
  productName: string;
  originalPrice: string;
  discountPrice: string;
  targetAudience: string;
  mainPains: string;
  transformations: string;
  bonuses: string;
  testimonials?: string;
  guarantee: string;
  checkoutLink: string;
};

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function listFromText(text: string) {
  return text
    .split(/\n|,|;/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6);
}

export function generateSalesPage(input: SalesInput) {
  const slug = slugify(`oferta-${input.productName}`);
  const pains = listFromText(input.mainPains);
  const gains = listFromText(input.transformations);
  const bonusList = listFromText(input.bonuses);
  const testimonials = input.testimonials?.trim()
    ? listFromText(input.testimonials)
    : [
        "Fechei mais clientes em 14 dias aplicando esta estrutura.",
        "A clareza da oferta dobrou minha taxa de conversão.",
        "Consegui vender com previsibilidade mesmo com audiência pequena."
      ];

  const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${input.productName} | Oferta Oficial</title>
    <style>
      :root { --bg:#080b14; --card:#10172a; --accent:#f59e0b; --primary:#2563eb; --text:#f8fafc; }
      * { box-sizing: border-box; }
      body { margin:0; font-family: Inter, system-ui, sans-serif; color:var(--text); background:linear-gradient(180deg,#06080f,#080b14 35%,#05070c); }
      .container { max-width: 1040px; margin: 0 auto; padding: 38px 20px 80px; }
      .hero, .card { border:1px solid rgba(255,255,255,.1); border-radius:20px; background:rgba(16,23,42,.82); }
      .hero { padding:34px; position:relative; overflow:hidden; }
      .urgency { display:inline-block; background:rgba(245,158,11,.16); color:#fde68a; border:1px solid rgba(245,158,11,.45); padding:6px 10px; border-radius:999px; font-size:12px; letter-spacing:.04em; }
      h1 { font-size:clamp(2rem,4vw,3.2rem); line-height:1.08; margin:14px 0 12px; }
      p { color:rgba(248,250,252,.82); line-height:1.65; }
      .price { margin-top: 18px; }
      .price-old { text-decoration: line-through; color: rgba(248,250,252,.55); margin-right:10px; }
      .price-new { font-size:2rem; font-weight:800; color:#93c5fd; }
      .cta { display:inline-block; margin-top:18px; padding:12px 18px; border-radius:999px; background:var(--primary); color:white; text-decoration:none; font-weight:700; }
      .grid { margin-top:20px; display:grid; gap:14px; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); }
      .card { padding:18px; }
      .card h3 { margin:0 0 10px; font-size:1rem; }
      ul { margin:0; padding-left:18px; display:grid; gap:8px; }
      .scarcity { margin-top:20px; background:rgba(239,68,68,.13); border:1px solid rgba(239,68,68,.38); border-radius:14px; padding:12px; color:#fecaca; }
      .timer { margin-top:12px; font-weight:700; color:#fcd34d; }
      .mobile-fab { position:fixed; left:50%; transform:translateX(-50%); bottom:16px; background:var(--primary); color:white; text-decoration:none; padding:12px 18px; border-radius:999px; font-weight:700; box-shadow:0 10px 35px rgba(37,99,235,.4); z-index:20; }
      .exit-popup { position:fixed; inset:0; display:none; align-items:center; justify-content:center; background:rgba(2,6,23,.7); z-index:30; }
      .exit-popup.show { display:flex; }
      .popup-card { max-width:460px; background:#0f172a; border:1px solid rgba(255,255,255,.16); border-radius:16px; padding:22px; }
      .close { margin-top:12px; background:transparent; border:1px solid rgba(255,255,255,.2); color:white; padding:8px 12px; border-radius:10px; cursor:pointer; }
      @media (min-width: 840px) { .mobile-fab { display:none; } }
    </style>
  </head>
  <body>
    <div class="container">
      <section class="hero">
        <span class="urgency">Oferta por tempo limitado</span>
        <h1>${input.productName} para ${input.targetAudience}</h1>
        <p>Elimine as dores mais comuns e acelere sua transformação com uma página de vendas estruturada para conversão.</p>
        <div class="price">
          <span class="price-old">De ${input.originalPrice}</span>
          <span class="price-new">por ${input.discountPrice}</span>
        </div>
        <a class="cta" href="${input.checkoutLink}" target="_blank" rel="noreferrer">Garantir minha vaga agora</a>
        <div class="scarcity">
          Restam poucas vagas nesta condição especial.
          <div class="timer">Timer regressivo: 14:59:59</div>
        </div>
      </section>

      <section class="grid">
        <article class="card">
          <h3>Principais dores que resolvemos</h3>
          <ul>${pains.map((pain) => `<li>${pain}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <h3>Transformações esperadas</h3>
          <ul>${gains.map((gain) => `<li>${gain}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <h3>Bônus incluídos</h3>
          <ul>${bonusList.map((bonus) => `<li>${bonus}</li>`).join("")}</ul>
        </article>
      </section>

      <section class="grid" style="margin-top:14px;">
        <article class="card">
          <h3>Prova social</h3>
          <ul>${testimonials.map((item) => `<li>${item}</li>`).join("")}</ul>
        </article>
        <article class="card">
          <h3>Garantia</h3>
          <p>${input.guarantee}</p>
        </article>
      </section>
    </div>

    <a class="mobile-fab" href="${input.checkoutLink}" target="_blank" rel="noreferrer">Comprar agora</a>

    <div id="exit-popup" class="exit-popup">
      <div class="popup-card">
        <h3>Antes de sair...</h3>
        <p>Você pode garantir o valor promocional agora e começar imediatamente.</p>
        <a class="cta" href="${input.checkoutLink}" target="_blank" rel="noreferrer">Quero aproveitar a oferta</a>
        <button class="close" onclick="document.getElementById('exit-popup').classList.remove('show')">Fechar</button>
      </div>
    </div>

    <script>
      let shown = false;
      document.addEventListener('mouseout', (event) => {
        if (!shown && event.clientY <= 8) {
          shown = true;
          document.getElementById('exit-popup').classList.add('show');
        }
      });
    </script>
  </body>
</html>`;

  return { slug, html };
}

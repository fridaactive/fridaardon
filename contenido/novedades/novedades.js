// Sección "Novedades" del landing. Lee window.FA_NOVEDADES (novedades-datos.js).
(function () {
  var css = `
  #pl-novedades{background:linear-gradient(180deg,#F7F1DE 0%,#F5ECCB 100%);padding:4.5rem 0 4.8rem;position:relative}
  #pl-novedades .nv-head{text-align:center;margin-bottom:2.4rem}
  #pl-novedades .nv-kicker{font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#1C55E5;margin-bottom:.7rem}
  #pl-novedades h2{font-family:'Archivo Black',sans-serif;font-weight:400;font-size:clamp(1.7rem,4.2vw,2.5rem);line-height:1.05;color:#0D1B3E;margin:0 0 .6rem}
  #pl-novedades .nv-sub{color:#4a5675;font-size:1rem;margin:0}
  #pl-novedades .nv-grid{display:flex;align-items:flex-start;overflow-x:auto;scroll-snap-type:x mandatory;gap:1.1rem;margin:0;padding:0;-webkit-overflow-scrolling:touch;scrollbar-width:none;-ms-overflow-style:none}
  #pl-novedades .nv-grid::-webkit-scrollbar{display:none}
  #pl-novedades .nv-grid>.nv-card{flex:0 0 100%;scroll-snap-align:center}
  #pl-novedades .nv-card{display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 18px 40px rgba(13,27,62,.10);border:1px solid rgba(13,27,62,.06)}
  @media(min-width:560px){#pl-novedades .nv-card{flex-direction:row}}
  #pl-novedades .nv-img{flex:none;display:block;background:#0D1B3E}
  #pl-novedades .nv-img img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
  @media(min-width:560px){#pl-novedades .nv-img{width:42%;display:flex;align-items:center;background:#0D1B3E}#pl-novedades .nv-img img{height:auto}}
  #pl-novedades .nv-body{padding:1.4rem 1.4rem 1.5rem;display:flex;flex-direction:column;gap:.7rem;min-width:0;min-height:410px}
  @media(min-width:560px){#pl-novedades .nv-body{min-height:0}}
  #pl-novedades .nv-top{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .7rem}
  #pl-novedades .nv-tag{font-size:.68rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;padding:.32rem .7rem;border-radius:99px;color:#fff;background:#1C55E5}
  #pl-novedades .nv-tag.t-regalo{background:#F2C46B;color:#0D1B3E}
  #pl-novedades .nv-tag.t-promo{background:#F0645A}
  #pl-novedades .nv-tag.t-nuevo{background:#0D1B3E}
  #pl-novedades .nv-fecha{font-size:.82rem;font-weight:700;color:#4a5675}
  #pl-novedades h3{font-family:'Archivo Black',sans-serif;font-weight:400;font-size:1.32rem;line-height:1.12;color:#0D1B3E;margin:0}
  #pl-novedades .nv-texto{font-size:.95rem;line-height:1.5;color:#3b4766;margin:0}
  #pl-novedades ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.38rem}
  #pl-novedades li{display:flex;gap:.55rem;align-items:flex-start;font-size:.9rem;font-weight:600;color:#0D1B3E}
  #pl-novedades li::before{content:'';flex:none;width:18px;height:18px;margin-top:1px;border-radius:50%;background:#1C55E5 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.5l4 4 8-9'/%3E%3C/svg%3E") center/11px no-repeat}
  #pl-novedades .nv-precios{display:flex;flex-wrap:wrap;gap:.45rem}
  #pl-novedades .nv-precio{font-size:.8rem;font-weight:700;padding:.38rem .7rem;border-radius:10px;background:#EEF3FF;color:#1C55E5}
  #pl-novedades .nv-precio:first-child{background:#0D1B3E;color:#F5ECCB}
  #pl-novedades .nv-precio.nv-precio-tachado{background:none;box-shadow:none;color:#8a7a52;text-decoration:line-through;padding-left:0;padding-right:0}
  #pl-novedades .nv-btn{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:.5rem;background:#1C55E5;color:#fff;text-decoration:none;font-weight:700;font-size:.92rem;padding:.78rem 1.25rem;border-radius:99px;box-shadow:0 8px 18px rgba(28,85,229,.28);transition:transform .15s}
  #pl-novedades .nv-btn:hover{transform:translateY(-2px)}
  #pl-novedades .pl-carousel-dots{display:flex !important}

  #pl-novedades .nv-img{position:relative}
  #pl-novedades .nv-sello{position:absolute;top:16px;right:16px;width:118px;height:118px;border-radius:50%;background:#F5ECCB;color:#0D1B3E;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(-10deg);box-shadow:0 10px 24px rgba(0,0,0,.35);outline:2px dashed rgba(13,27,62,.35);outline-offset:-8px}
  #pl-novedades .nv-sello b{font-family:'Archivo Black',sans-serif;font-weight:400;font-size:2.3rem;line-height:1;color:#1C55E5}
  #pl-novedades .nv-sello span{font-size:.66rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;margin-top:.2rem}
  #pl-novedades h3 .nv-pct{display:block;font-size:3.4rem;line-height:.95;color:#1C55E5;margin-bottom:.15rem}
  #pl-novedades .nv-tag.t-promo~.nv-fecha{color:#D84A40}

  @media(min-width:900px){
    #pl-novedades .nv-grid{gap:1.4rem}
    #pl-novedades .nv-grid>.nv-card{flex:0 0 calc((100% - 2.8rem)/3)}
    #pl-novedades .nv-card{flex-direction:column}
    #pl-novedades .nv-img{width:100%;display:block}
    #pl-novedades .nv-img img{height:auto}
    #pl-novedades .nv-body{min-height:430px}
    #pl-novedades h3 .nv-pct{font-size:2.6rem}
  }
  `;

  function hoySV() {
    // fecha de hoy en El Salvador (UTC-6), formato AAAA-MM-DD
    var d = new Date(Date.now() - 6 * 3600 * 1000);
    return d.toISOString().slice(0, 10);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function render() {
    var sec = document.getElementById('pl-novedades');
    if (!sec) return;
    var hoy = hoySV();
    var items = (window.FA_NOVEDADES || []).filter(function (n) {
      return (!n.desde || n.desde <= hoy) && (!n.hasta || hoy <= n.hasta);
    });
    var link = document.getElementById('pl-nav-novedades');
    var linkMobile = document.getElementById('pl-nav-novedades-mobile');
    if (!items.length) { sec.hidden = true; if (link) link.hidden = true; if (linkMobile) linkMobile.hidden = true; return; }

    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var cards = items.map(function (n) {
      var precios = (n.precios || []).filter(function (p) { return !p.hasta || hoy <= p.hasta; });
      var arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
      return '<article class="nv-card">' +
        (n.imagen ? '<a class="nv-img" href="' + esc(n.imagen) + '" target="_blank" rel="noopener"><img src="' + esc(n.imagen) + '" alt="' + esc(n.titulo) + '" loading="lazy">' + (n.sello ? '<span class="nv-sello" aria-hidden="true"><b>' + esc(n.sello.grande) + '</b><span>' + esc(n.sello.sub || '') + '</span></span>' : '') + '</a>' : '') +
        '<div class="nv-body">' +
          '<div class="nv-top"><span class="nv-tag t-' + esc((n.tipo || '').toLowerCase()) + '">' + esc(n.tipo) + '</span>' +
          (n.fecha ? '<span class="nv-fecha">' + esc(n.fecha) + '</span>' : '') + '</div>' +
          '<h3>' + (n.destacar && n.titulo.indexOf(n.destacar) === 0 ? '<span class="nv-pct">' + esc(n.destacar) + '</span>' + esc(n.titulo.slice(n.destacar.length).trim()) : esc(n.titulo)) + '</h3>' +
          (n.texto ? '<p class="nv-texto">' + esc(n.texto) + '</p>' : '') +
          ((n.puntos || []).length ? '<ul>' + n.puntos.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '') +
          (precios.length ? '<div class="nv-precios">' + precios.map(function (p) {
            var tachado = p.tachadoHasta && hoy <= p.tachadoHasta;
            return '<span class="nv-precio' + (tachado ? ' nv-precio-tachado' : '') + '">' + esc(p.texto) + '</span>';
          }).join('') + '</div>' : '') +
          (n.boton ? '<a class="nv-btn" href="' + esc(n.boton.url) + '"' + (String(n.boton.url).charAt(0) === '#' ? ' data-nv-scroll' : ' target="_blank" rel="noopener"') + '>' + esc(n.boton.texto) + arrow + '</a>' : '') +
        '</div></article>';
    }).join('');

    var swipeUI = items.length > 1 ?
      '<div class="pl-carousel-dots" aria-hidden="true"></div>' +
      '<div class="pl-swipe-hint" aria-hidden="true"><span>Desliza</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h12M13 7l5 5-5 5"/></svg></div>' : '';

    sec.innerHTML = '<div class="pl-wrap">' +
      '<div class="nv-head"><div class="nv-kicker">Novedades</div><h2>Lo nuevo este mes</h2>' +
      '<p class="nv-sub">Eventos, promociones y noticias para nuestra comunidad.</p></div>' +
      '<div class="nv-grid" data-fa-carousel' + (items.length > 1 ? ' data-fa-carousel-autoplay="5500"' : '') + '>' + cards + '</div>' + swipeUI + '</div>';
    sec.hidden = false;
    if (link) link.hidden = false;
    if (linkMobile) linkMobile.hidden = false;
    if (window.FA_initCarousel) window.FA_initCarousel(sec.querySelector('.nv-grid'));
    // botones internos (#seccion): bajan suave a esa parte de la página
    sec.querySelectorAll('a[data-nv-scroll]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var dest = document.querySelector(a.getAttribute('href'));
        if (!dest) return;
        e.preventDefault();
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        dest.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();

// Sección "Novedades" del landing. Lee window.FA_NOVEDADES (novedades-datos.js).
(function () {
  var css = `
  #pl-novedades{background:linear-gradient(180deg,#F7F1DE 0%,#F5ECCB 100%);padding:4.5rem 0 4.8rem;position:relative}
  #pl-novedades .nv-head{text-align:center;margin-bottom:2.4rem}
  #pl-novedades .nv-kicker{font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#1C55E5;margin-bottom:.7rem}
  #pl-novedades h2{font-family:'Archivo Black',sans-serif;font-weight:400;font-size:clamp(1.7rem,4.2vw,2.5rem);line-height:1.05;color:#0D1B3E;margin:0 0 .6rem}
  #pl-novedades .nv-sub{color:#4a5675;font-size:1rem;margin:0}
  #pl-novedades .nv-grid{display:flex;align-items:flex-start;overflow-x:auto;scroll-snap-type:x mandatory;gap:0;-webkit-overflow-scrolling:touch;scrollbar-width:none;-ms-overflow-style:none}
  #pl-novedades .nv-grid::-webkit-scrollbar{display:none}
  #pl-novedades .nv-grid>.nv-card{flex:0 0 100%;scroll-snap-align:center}
  #pl-novedades .nv-card{display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 18px 40px rgba(13,27,62,.10);border:1px solid rgba(13,27,62,.06)}
  @media(min-width:560px){#pl-novedades .nv-card{flex-direction:row}}
  #pl-novedades .nv-img{flex:none;display:block;background:#0D1B3E}
  #pl-novedades .nv-img img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
  @media(min-width:560px){#pl-novedades .nv-img{width:42%;display:flex;align-items:center;background:#0D1B3E}#pl-novedades .nv-img img{height:auto}}
  #pl-novedades .nv-body{padding:1.4rem 1.4rem 1.5rem;display:flex;flex-direction:column;gap:.7rem;min-width:0}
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

  /* ---- Cupón (ticket) ---- */
  #pl-novedades .nv-ticket{background:transparent;box-shadow:none;border:0;overflow:visible;filter:drop-shadow(0 18px 34px rgba(13,27,62,.16))}
  #pl-novedades .nv-stub{position:relative;flex:none;background:radial-gradient(ellipse at 30% 20%,#2a63ec 0%,#1747c8 45%,#0D1B3E 100%);color:#fff;border-radius:22px 22px 0 0;padding:1.6rem 1.5rem 1.5rem;display:flex;flex-direction:column;justify-content:center;overflow:hidden;min-height:220px}
  #pl-novedades .nv-stub::after{content:'%';position:absolute;right:-.08em;bottom:-.32em;font-family:'Archivo Black',sans-serif;font-size:15rem;line-height:1;color:rgba(255,255,255,.06);pointer-events:none}
  #pl-novedades .nv-stub .nv-tag{align-self:flex-start;background:#F0645A}
  #pl-novedades .nv-big{font-family:'Archivo Black',sans-serif;font-size:clamp(4.6rem,15vw,7.4rem);line-height:.9;letter-spacing:-.02em;color:#F5ECCB;margin:.9rem 0 .2rem;text-shadow:0 6px 24px rgba(0,0,0,.25)}
  #pl-novedades .nv-big b{color:#F2C46B;font-weight:400}
  #pl-novedades .nv-bigsub{font-family:'Archivo Black',sans-serif;font-size:1.25rem;text-transform:uppercase;letter-spacing:.04em;color:#fff}
  #pl-novedades .nv-nota{margin-top:.9rem;align-self:flex-start;font-size:.78rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#0D1B3E;background:#F5ECCB;padding:.38rem .75rem;border-radius:8px}
  #pl-novedades .nv-perf{position:relative;flex:none;height:0;border-top:2px dashed rgba(13,27,62,.22);margin:0 18px;background:#fff}
  #pl-novedades .nv-perf::before,#pl-novedades .nv-perf::after{content:'';position:absolute;top:-19px;width:36px;height:36px;border-radius:50%;background:#F5ECCB}
  #pl-novedades .nv-perf::before{left:-36px}
  #pl-novedades .nv-perf::after{right:-36px}
  #pl-novedades .nv-ticket .nv-tbody{position:relative;background:#fff;border-radius:0 0 22px 22px;padding:1.4rem 1.4rem 1.5rem;display:flex;flex-direction:column;gap:.8rem;flex:1;min-width:0}
  #pl-novedades .nv-perfwrap{background:#fff;height:2px;position:relative}
  #pl-novedades .nv-ticket .nv-fecha{align-self:flex-start;background:#FFF1EF;color:#D84A40;padding:.32rem .7rem;border-radius:99px;font-size:.78rem;font-weight:800}
  #pl-novedades .nv-filas{display:flex;flex-direction:column;gap:.55rem}
  #pl-novedades .nv-fila{display:flex;align-items:center;justify-content:space-between;gap:.8rem;background:#F4F7FF;border:1px solid #E2E9FB;border-radius:14px;padding:.7rem .9rem}
  #pl-novedades .nv-fila-n{font-weight:800;font-size:.95rem;color:#0D1B3E;line-height:1.2}
  #pl-novedades .nv-fila-n small{display:block;font-weight:600;font-size:.76rem;color:#6B7A99}
  #pl-novedades .nv-fila-p{display:flex;align-items:baseline;gap:.45rem;white-space:nowrap}
  #pl-novedades .nv-antes{font-size:.88rem;font-weight:700;color:#98a2bd;text-decoration:line-through;text-decoration-color:#F0645A;text-decoration-thickness:2px}
  #pl-novedades .nv-ahora{font-family:'Archivo Black',sans-serif;font-size:1.55rem;color:#1C55E5;line-height:1}
  #pl-novedades .nv-unidad{font-size:.78rem;font-weight:700;color:#6B7A99}
  #pl-novedades .nv-ticket .nv-btn{margin-top:.3rem}
  @media(min-width:560px){
    #pl-novedades .nv-ticket{flex-direction:row}
    #pl-novedades .nv-stub{width:40%;border-radius:22px 0 0 22px;padding:2rem 1.8rem}
    #pl-novedades .nv-perfwrap{width:2px;height:auto}
    #pl-novedades .nv-perf{height:auto;width:0;border-top:0;border-left:2px dashed rgba(13,27,62,.22);margin:18px 0;position:absolute;inset:0 auto 0 0}
    #pl-novedades .nv-perf::before,#pl-novedades .nv-perf::after{left:-19px;right:auto}
    #pl-novedades .nv-perf::before{top:-36px}
    #pl-novedades .nv-perf::after{top:auto;bottom:-36px}
    #pl-novedades .nv-ticket .nv-tbody{border-radius:0 22px 22px 0;padding:1.8rem 1.8rem 1.8rem 1.6rem;justify-content:center}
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
    if (!items.length) { sec.hidden = true; if (link) link.hidden = true; return; }

    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var cards = items.map(function (n) {
      var precios = (n.precios || []).filter(function (p) { return !p.hasta || hoy <= p.hasta; });
      var arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
      if (n.ticket) {
        var t = n.ticket, big = esc(t.grande).replace('%', '<b>%</b>');
        return '<article class="nv-card nv-ticket">' +
          '<div class="nv-stub"><span class="nv-tag t-promo">' + esc(n.tipo || 'Promo') + '</span>' +
            '<div class="nv-big">' + big + '</div><div class="nv-bigsub">' + esc(t.sub || '') + '</div>' +
            (t.nota ? '<div class="nv-nota">' + esc(t.nota) + '</div>' : '') + '</div>' +
          '<div class="nv-perfwrap"><div class="nv-perf"></div></div>' +
          '<div class="nv-tbody">' +
            (n.fecha ? '<span class="nv-fecha">' + esc(n.fecha) + '</span>' : '') +
            '<h3>' + esc(n.titulo) + '</h3>' +
            (n.texto ? '<p class="nv-texto">' + esc(n.texto) + '</p>' : '') +
            ((n.filas || []).length ? '<div class="nv-filas">' + n.filas.map(function (f) {
              return '<div class="nv-fila"><div class="nv-fila-n">' + esc(f.nombre) + (f.detalle ? '<small>' + esc(f.detalle) + '</small>' : '') + '</div>' +
                '<div class="nv-fila-p">' + (f.antes ? '<span class="nv-antes">' + esc(f.antes) + '</span>' : '') +
                '<span class="nv-ahora">' + esc(f.ahora) + '</span><span class="nv-unidad">' + esc(f.unidad || '') + '</span></div></div>';
            }).join('') + '</div>' : '') +
            (n.boton ? '<a class="nv-btn" href="' + esc(n.boton.url) + '" target="_blank" rel="noopener">' + esc(n.boton.texto) + arrow + '</a>' : '') +
          '</div></article>';
      }
      return '<article class="nv-card">' +
        (n.imagen ? '<a class="nv-img" href="' + esc(n.imagen) + '" target="_blank" rel="noopener"><img src="' + esc(n.imagen) + '" alt="' + esc(n.titulo) + '" loading="lazy"></a>' : '') +
        '<div class="nv-body">' +
          '<div class="nv-top"><span class="nv-tag t-' + esc((n.tipo || '').toLowerCase()) + '">' + esc(n.tipo) + '</span>' +
          (n.fecha ? '<span class="nv-fecha">' + esc(n.fecha) + '</span>' : '') + '</div>' +
          '<h3>' + esc(n.titulo) + '</h3>' +
          (n.texto ? '<p class="nv-texto">' + esc(n.texto) + '</p>' : '') +
          ((n.puntos || []).length ? '<ul>' + n.puntos.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '') +
          (precios.length ? '<div class="nv-precios">' + precios.map(function (p) {
            var tachado = p.tachadoHasta && hoy <= p.tachadoHasta;
            return '<span class="nv-precio' + (tachado ? ' nv-precio-tachado' : '') + '">' + esc(p.texto) + '</span>';
          }).join('') + '</div>' : '') +
          (n.boton ? '<a class="nv-btn" href="' + esc(n.boton.url) + '" target="_blank" rel="noopener">' + esc(n.boton.texto) + arrow + '</a>' : '') +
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
    if (window.FA_initCarousel) window.FA_initCarousel(sec.querySelector('.nv-grid'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();

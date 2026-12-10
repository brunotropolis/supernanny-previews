/* SEMANA DE NATAL ANTECIPADA (07/12, era a Semana da Black: mesma estrutura, cores de Natal, cupom NATAL30), barra no topo + contador (semana de segunda a domingo, conta até domingo 23h59 BRT; renova sozinho)
   + selo "Preço de Natal" com brilho e "de R$ 97 por R$ 67" no bloco de preço + cupom no link do checkout.
   Um arquivo só, igual em todas as páginas. Desligar = remover a tag <script src="black.js">. */
(function () {
  var CUPOM = window.BK_CUPOM || 'NATAL30'; // site do Manual usa NATALESPECIAL (20%)
  var DE = window.BK_DE || 'R$ 97';
  var OURO = '#E7C77D';
  // quiz (perfis): sem barra no topo pra não tirar a experiência do resultado; contador vai pro bloco do preço
  var MODO = window.BLACK_MODO || (location.hostname.indexOf('perfis.') === 0 || location.pathname.indexOf('/quiz/') === 0 ? 'preco' : 'barra');

  // enfeites de Natal (07/12, Bruno): gorro de Papai Noel e arvore em SVG, vermelho pra contrastar com o verde/dourado
  var GORRO = '<svg class="bk-gorro" viewBox="0 0 32 28" aria-hidden="true"><path d="M5 21C7 11 13 5 21 5c4 0 7 3 7 7l-3 1c-1-2-3-3-4-2 1 4 2 7 4 10z" fill="#C8102E"/><path d="M21 5c4 0 7 3 7 7l-3 1c-1-2-3-3-4-2z" fill="#9E0B23"/><rect x="3" y="19" width="24" height="7" rx="3.5" fill="#fff"/><circle cx="27" cy="13" r="3.4" fill="#fff"/></svg>';
  var ARVORE = '<svg class="bk-arv" viewBox="0 0 24 28" aria-hidden="true"><path d="M12 5l6 7h-3l5 6h-4l5 6H3l5-6H4l5-6H6z" fill="#2E9D62"/><path d="M12 5l6 7h-3l5 6h-4l5 6h-9z" fill="#23824F"/><rect x="10" y="24" width="4" height="3" fill="#8B5A2B"/><path d="M12 0.5l1.2 2.5 2.7.3-2 1.8.6 2.7L12 6.4 9.5 7.8l.6-2.7-2-1.8 2.7-.3z" fill="#F2C94C"/><circle cx="9.5" cy="15" r="1.3" fill="#E0233F"/><circle cx="14.5" cy="11.5" r="1.1" fill="#F2C94C"/><circle cx="15" cy="20.5" r="1.3" fill="#E0233F"/><circle cx="8" cy="21.5" r="1.1" fill="#F2C94C"/><circle cx="12.5" cy="17" r="1" fill="#fff"/></svg>';
  var css = '' +
    /* barra */
    '.bk-bar{position:sticky;top:0;z-index:10000;background:linear-gradient(180deg,#124532 0%,#0B2F22 100%);color:#fff;' +
    'font-family:Poppins,Quicksand,system-ui,sans-serif;padding:10px 16px 11px;box-shadow:0 6px 20px rgba(0,0,0,.28)}' +
    '.bk-bar:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;' +
    'background:repeating-linear-gradient(90deg,#C8102E 0 18px,' + OURO + ' 18px 24px,#fff 24px 30px,' + OURO + ' 30px 36px);background-size:200% 100%;animation:bk-linha 240s linear infinite}' +
    '.bk-in{max-width:760px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:20px}' +
    '.bk-tit{display:flex;flex-direction:column;align-items:flex-start;gap:7px}' +
    '.bk-nome{font-size:15px;font-weight:800;letter-spacing:.16em;line-height:1;color:#fff}' +
    '.bk-nome b{color:' + OURO + ';font-weight:800}' +
    '.bk-datas{display:inline-flex;align-items:center;gap:6px;border:1px solid ' + OURO + ';background:linear-gradient(180deg,#14402F,#0B2B1F);' +
    'box-shadow:0 0 10px rgba(231,199,125,.22),inset 0 1px 0 rgba(255,255,255,.06);color:' + OURO + ';border-radius:6px;padding:4px 10px 4px 8px;' +
    'font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;line-height:1.2;white-space:nowrap}' +
    '.bk-datas svg{flex:none}' +
    '.bk-datas i{font-style:normal;color:rgba(255,255,255,.55);font-weight:700}' +
    '.bk-cd{position:relative;display:flex;align-items:flex-start;gap:3px}.bk-n{position:relative}' +
    '.bk-cd .bk-gorro{position:absolute;width:26px;height:23px;left:-10px;top:-14px;transform:rotate(-24deg);z-index:2;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}' +
    '.bk-arv{width:15px;height:17px;flex:none;margin-right:6px}.bk-nome{display:flex;align-items:center}' +
    '.bk-cd-lbl{font-size:10px;font-weight:700;color:rgba(255,255,255,.55);text-transform:uppercase;letter-spacing:.12em;align-self:center;margin-right:6px;line-height:1.3;text-align:right}' +
    '.bk-n{display:flex;flex-direction:column;align-items:center;gap:3px}' +
    '.bk-n i{font-style:normal;min-width:36px;padding:6px 4px 5px;text-align:center;border-radius:8px;' +
    'background:linear-gradient(180deg,#14402F,#0B2B1F);border:1px solid rgba(231,199,125,.35);' +
    'color:' + OURO + ';font-size:18px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}' +
    '.bk-n em{font-style:normal;font-size:9px;font-weight:700;color:rgba(255,255,255,.7);text-transform:uppercase;letter-spacing:.1em}' +
    '.bk-sep{color:rgba(231,199,125,.6);font-weight:800;font-size:15px;line-height:30px;margin:0 -1px}' +
    '@media(max-width:560px){.bk-bar{padding:15px 12px 16px}.bk-arv{width:12px;height:14px;margin-right:4px}.bk-cd .bk-gorro{width:22px;height:20px;left:-8px;top:-12px}.bk-in{gap:10px}.bk-tit{gap:6px}' +
    '.bk-nome{font-size:12.5px;letter-spacing:.12em}.bk-bar .bk-nome{white-space:nowrap;font-size:11.5px;letter-spacing:.03em}.bk-in{gap:8px}.bk-datas{font-size:10px;padding:3px 8px 3px 6px}' +
    '.bk-cd-lbl{display:none}.bk-n i{min-width:31px;font-size:15.5px;padding:5px 3px 4px}.bk-n em{font-size:8.5px}.bk-sep{font-size:13px;line-height:26px}}' +
    '@media(max-width:350px){.bk-sep{display:none}.bk-bar .bk-nome{white-space:normal;line-height:1.15}}' +
    '.bk-ult .bk-nd,.bk-ult .bk-sd{display:none}' + /* sáb/dom: sem a casa de dias (é sempre 0) */
    /* preço */
    '.bk-preco{display:flex;flex-direction:column;align-items:center;gap:12px;margin-bottom:10px}.price-card .bk-preco{margin-bottom:14px}' +
    '.bk-selo{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:8px;background:linear-gradient(180deg,#D21B35,#A3102A);color:#fff;' +
    'font-family:Poppins,Quicksand,system-ui,sans-serif;font-size:11.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;' +
    'padding:7px 18px 7px 14px;border-radius:100px;border:1.5px solid ' + OURO + ';box-shadow:0 0 0 3px rgba(15,58,43,.12);animation:bk-pulso 2.4s ease-in-out infinite}' +
    '.bk-selo:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;transform:skewX(-20deg);' +
    'background:linear-gradient(90deg,transparent,rgba(255,240,190,.55),transparent);animation:bk-brilho 2.8s ease-in-out infinite}' +
    '.bk-selow{position:relative;display:inline-block}' +'.bk-selow .bk-gorro{position:absolute;width:30px;height:26px;left:-12px;top:-15px;transform:rotate(-22deg);z-index:2;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}' +'.bk-selo .bk-arv{width:15px;height:18px;margin:0}' +'.bk-selo b{color:' + OURO + ';font-weight:800}' +'.bk-selo .bk-dot{width:7px;height:7px;border-radius:50%;background:' + OURO + ';box-shadow:0 0 8px ' + OURO + '}' +
    '.bk-de{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;font-size:15px;font-weight:600;opacity:.85}' +
    '.bk-de s,.price-card .price-de s{text-decoration-thickness:2px;text-decoration-color:#e0483e}' +
    '.bk-eco{background:#0F3A2B;color:' + OURO + ';font-size:11.5px;font-weight:800;letter-spacing:.06em;padding:3px 9px;border-radius:6px;opacity:1}' +
    '.bk-box{position:relative;overflow:hidden;width:100%;max-width:340px;margin:0 auto 4px;background:linear-gradient(180deg,#124532,#0B2F22);border:1px solid rgba(231,199,125,.6);' +
    'border-radius:16px;padding:14px 14px 12px;display:flex;flex-direction:column;align-items:center;gap:10px;font-family:Poppins,Quicksand,system-ui,sans-serif;animation:bk-pulso 2.4s ease-in-out infinite}' +
    '.bk-box:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;transform:skewX(-20deg);pointer-events:none;' +
    'background:linear-gradient(90deg,transparent,rgba(255,240,190,.18),transparent);animation:bk-brilho 3.2s ease-in-out infinite}' +
    '.bk-box .bk-nome{font-size:14px}.bk-box .bk-tit{align-items:center}.bk-box .bk-n i{min-width:40px;font-size:19px}' +
    '@media (prefers-reduced-motion:reduce){.bk-box,.bk-box:after{animation:none}}' +
    '@keyframes bk-pulso{0%,100%{box-shadow:0 0 0 0 rgba(231,199,125,.0),0 6px 16px rgba(0,0,0,.25)}50%{box-shadow:0 0 0 6px rgba(231,199,125,.18),0 6px 22px rgba(231,199,125,.35)}}' +
    '@keyframes bk-brilho{0%{left:-60%}55%,100%{left:130%}}' +
    '@keyframes bk-linha{0%{background-position:200% 0}100%{background-position:-200% 0}}' +
    '@media (prefers-reduced-motion:reduce){.bk-selo,.bk-selo:after,.bk-bar:after{animation:none}}';
  var st = document.createElement('style'); st.textContent = css + "\n.bk-bar{background:linear-gradient(180deg,#A30F26 0%,#6B0717 100%)}\n.bk-bar:after{height:3px;background:repeating-linear-gradient(90deg,#1E7A4C 0 18px,#E7C77D 18px 24px,#fff 24px 30px,#E7C77D 30px 36px);background-size:200% 100%}\n.bk-box{background:radial-gradient(120% 90% at 50% 0%,#B3132C 0%,#7D0A1C 55%,#57040F 100%);border:2px solid #F0D28A;max-width:360px;padding:18px 14px 16px;gap:13px}\n.bk-nome b{color:#FFDF8E}.bk-box .bk-nome{font-size:15px;letter-spacing:.06em;white-space:nowrap}.bk-box .bk-arv{width:19px;height:22px}\n.bk-datas{background:rgba(60,2,10,.55);border-color:#F0D28A;color:#FFDF8E}.bk-datas i{color:#fff}\n.bk-n i{background:linear-gradient(180deg,#FFFDF6,#FBE9C4);border-color:#F0D28A;color:#8A0B1E;box-shadow:0 3px 8px rgba(40,0,8,.45)}\n.bk-n em{color:#fff;font-weight:800}.bk-sep,.bk-cd-lbl{color:#FFDF8E}\n.bk-box .bk-n i{min-width:50px;font-size:26px;padding:9px 4px 8px}.bk-box .bk-n em{font-size:10px}.bk-box .bk-sep{font-size:20px;line-height:44px}.bk-box .bk-cd{gap:5px}\n.bk-box .bk-cd .bk-gorro{width:30px;height:27px;left:-12px;top:-16px}\n.bk-gorro path:first-child{fill:#1E7A4C}.bk-gorro path:nth-child(2){fill:#125534}\n@media(max-width:560px){.bk-box .bk-nome{font-size:13.5px}.bk-bar .bk-n i{min-width:31px;font-size:16px}.bk-box .bk-n i{min-width:46px;font-size:24px}}\n@media(max-width:350px){.bk-box .bk-nome{font-size:12px;letter-spacing:.02em}.bk-box .bk-n i{min-width:42px;font-size:21px}}\n"; document.head.appendChild(st);

  // 30/11 (Bruno): volta o normal, semana de segunda a domingo, conta até domingo 23h59 BRT (no domingo some a casa de dias).
  // Simular hora: ?bk_t=2026-11-20T23:59:00-03:00 na URL.
  var OFF = 0; try { var q = new URLSearchParams(location.search).get('bk_t'); if (q && !isNaN(Date.parse(q))) OFF = Date.parse(q) - Date.now(); } catch (e) {}
  function agora() { return Date.now() + OFF; }
  function semana() {
    var agoraBrt = new Date(agora() - 3 * 3600e3);
    var dow = (agoraBrt.getUTCDay() + 6) % 7; // 0 = segunda ... 5 = sábado, 6 = domingo
    var hoje = Date.UTC(agoraBrt.getUTCFullYear(), agoraBrt.getUTCMonth(), agoraBrt.getUTCDate());
    var ini = hoje - dow * 864e5;
    var fim = ini + 7 * 864e5; // segunda 00:00 BRT = domingo meia-noite
    return { ultimo: dow === 6, dow: dow, ini: new Date(ini), fimDia: new Date(fim - 864e5), fimMs: fim + 3 * 3600e3 };
  }
  var MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  function dm(d) { return d.getUTCDate() + ' ' + MES[d.getUTCMonth()]; }

  var cal = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v2H2V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1zM2 11h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-8z"/></svg>';
  var titHtml = '<div class="bk-tit"><div class="bk-nome">' + ARVORE + 'SEMANA DE NATAL&nbsp;<b>ANTECIPADA</b></div><div class="bk-datas">' + cal + '<span class="bk-datas-txt"></span></div></div>';
  var cdHtml = function (lbl) { return '<div class="bk-cd" aria-live="off">' + (lbl ? '<span class="bk-cd-lbl">termina<br>em</span>' : '') +
    '<div class="bk-n bk-nd">' + GORRO + '<i class="bk-d">0</i><em>dias</em></div><span class="bk-sep bk-sd">:</span>' +
    '<div class="bk-n"><i class="bk-h">00</i><em>horas</em></div><span class="bk-sep">:</span>' +
    '<div class="bk-n"><i class="bk-m">00</i><em>min</em></div><span class="bk-sep">:</span>' +
    '<div class="bk-n"><i class="bk-s">00</i><em>seg</em></div></div>'; };
  if (MODO === 'barra') {
  var bar = document.createElement('div');
  bar.className = 'bk-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Semana de Natal Antecipada');
  bar.innerHTML = '<div class="bk-in">' + titHtml + cdHtml(true) + '</div>';
  document.body.insertBefore(bar, document.body.firstChild);
  }

  function tick() {
    var w = semana();
    var set = function (c, v, html) { document.querySelectorAll('.' + c).forEach(function (e) { if (html) e.innerHTML = v; else e.textContent = v; }); };
    document.documentElement.classList.toggle('bk-ult', w.ultimo);
    if (w.ultimo) {
      set('bk-nome', ARVORE + 'SEMANA DE NATAL&nbsp;<b>ANTECIPADA</b>', true);
      set('bk-datas-txt', dm(w.ini) + ' <i>até</i> ' + dm(w.fimDia), true);
    } else {
      set('bk-nome', ARVORE + 'SEMANA DE NATAL&nbsp;<b>ANTECIPADA</b>', true);
      set('bk-datas-txt', dm(w.ini) + ' <i>até</i> ' + dm(w.fimDia), true);
    }
    var r = Math.max(0, w.fimMs - agora()), t = Math.floor(r / 1000);
    var p = function (n) { return ('0' + n).slice(-2); };
    set('bk-d', Math.floor(t / 86400));
    set('bk-h', p(Math.floor(t % 86400 / 3600)));
    set('bk-m', p(Math.floor(t % 3600 / 60)));
    set('bk-s', p(t % 60));
  }

  var selo = MODO === 'preco' ? '<div class="bk-box">' + titHtml + cdHtml(false) + '</div>' : '<span class="bk-selow">' + GORRO + '<span class="bk-selo">' + ARVORE + 'Preço de <b>Natal</b></span></span>';
  var eco = '';
  // páginas Dream Baby (.preco-valor .de "Por apenas")
  document.querySelectorAll('.preco-valor').forEach(function (b) {
    var de = b.querySelector('.de');
    if (de) de.outerHTML = '<div class="bk-preco">' + selo + '<span class="bk-de">de <s>' + DE + '</s> por apenas ' + eco + '</span></div>';
  });
  // Guia (.price-card .price-de já diz "de R$ 97 por")
  document.querySelectorAll('.price-card').forEach(function (b) {
    if (b.querySelector('.bk-selo')) return;
    var alvo = b.querySelector('.price-de');
    var box = document.createElement('div'); box.className = 'bk-preco'; box.innerHTML = selo;
    b.insertBefore(box, alvo || b.firstChild);
    
  });

  // Manual do Recém-Nascido (.mrn-dealbox): selo + 'de R$ 697 por apenas' + etiqueta do desconto
  document.querySelectorAll('.mrn-dealbox').forEach(function (b) {
    if (b.querySelector('.bk-preco')) return;
    var por = b.querySelector('.mrn-por'); if (por) por.remove();
    var box = document.createElement('div'); box.className = 'bk-preco';
    box.innerHTML = selo + '<span class="bk-de">de <s>' + DE + '</s> por apenas' + (window.BK_ECO ? ' <span class="bk-eco">' + window.BK_ECO + '</span>' : '') + '</span>';
    b.insertBefore(box, b.firstChild);
  });

  tick(); setInterval(tick, 1000);

  // cupom aplicado direto no checkout (parâmetro ?cupom= do payfast)
  function comCupom(a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('payfast.greenn.com.br') < 0 || /[?&]cupom=/.test(h)) return;
    a.setAttribute('href', h + (h.indexOf('?') < 0 ? '?' : '&') + 'cupom=' + CUPOM);
  }
  document.querySelectorAll('a[href*="payfast.greenn.com.br"]').forEach(comCupom);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="payfast.greenn.com.br"]');
    if (a) comCupom(a);
  }, true);
})();

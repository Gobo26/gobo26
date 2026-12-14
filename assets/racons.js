/* Racons de Gobo26 — el fil comú que enllaça totes les webs de l'univers Gobo26.
 * Ús:
 *   <script src="/gobo26/assets/racons.js" data-mode="full" defer></script>  → bloc «Altres racons» abans del <footer>
 *   <script src="/gobo26/assets/racons.js" data-mode="mini" defer></script>  → el <footer> del joc passa a ser una línia d'enllaços
 * Per afegir o canviar un racó, només cal tocar la llista RACONS d'aquí sota.
 */
(function () {
  var script = document.currentScript;
  var mode = (script && script.getAttribute('data-mode')) || 'full';
  var path = location.pathname;

  var RACONS = [
    { id: 'jocs', nom: 'Jocs i eines', curt: 'Més jocs', url: 'https://gobo26.github.io/gobo26/',
      desc: 'Jocs, eines i aventures per mantenir la ment activa.', glif: '◆',
      soc: function () { return /\/gobo26\/(index\.html)?$/.test(path); } },
    { id: 'canconer', nom: 'Cançoner', curt: 'Cançoner', url: 'https://gobo26.github.io/gobo26/canconer/',
      desc: 'Partitures de Joan Martínez per compartir: havaneres, valsos i nadales.', glif: '♪',
      soc: function () { return path.indexOf('/canconer/') !== -1; } },
    { id: 'duosuay', nom: 'Duo Suay', curt: 'Duo Suay', url: 'https://duosuay.com/',
      desc: 'Espectacles musicals: la Taverna de la Lola, El Nadal [manual d’ús]…', glif: '❦',
      soc: function () { return false; } },
    { id: 'fusta', nom: 'Fustaventura', curt: 'Fustaventura', url: 'https://gobo26.github.io/fustaventura/',
      desc: 'Peces artesanals de fusta fetes a mà i per encàrrec.', glif: '✦',
      soc: function () { return false; } }
  ];

  var HEX = '<svg width="12" height="12" viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,3 93,27 93,73 50,97 7,73 7,27" fill="currentColor"/></svg>';

  function estil(css) {
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
  }

  function ext(r) { return r.url.indexOf('gobo26.github.io/gobo26') === -1; }

  function mini() {
    var f = document.querySelector('footer');
    if (!f) return;
    estil(
      '.racons-mini{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 14px;line-height:1.6}' +
      '.racons-mini a{color:inherit;text-decoration:none;opacity:.55;transition:opacity .2s;display:inline-flex;align-items:center;gap:6px}' +
      '.racons-mini a:hover,.racons-mini a:focus-visible{opacity:1}' +
      '.racons-mini .rm-marca{font-weight:700;opacity:.7}' +
      '.racons-mini .rm-sep{opacity:.3}' +
      '@media(max-width:430px){.racons-mini{gap:2px 7px;font-size:.66rem;letter-spacing:-.01em}.racons-mini svg{display:none}}'
    );
    var h = '<nav class="racons-mini" aria-label="Altres racons de Gobo26">' +
      '<a class="rm-marca" href="https://gobo26.github.io/gobo26/">' + HEX + 'Gobo26</a>';
    RACONS.forEach(function (r) {
      if (r.soc()) return;
      h += '<span class="rm-sep" aria-hidden="true">·</span><a href="' + r.url + '">' + r.curt + '</a>';
    });
    f.innerHTML = h + '</nav>';
  }

  function full() {
    if (!document.querySelector('link[href*="family=Caveat"]')) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap';
      document.head.appendChild(l);
    }
    estil(
      '.racons{background:#2a2420;color:#f3ead9;padding:56px 24px 60px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left}' +
      '.racons *{box-sizing:border-box}' +
      '.racons-in{max-width:1100px;margin:0 auto}' +
      '.racons-cap{display:flex;align-items:baseline;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-bottom:26px}' +
      '.racons-ull{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:#d9a441;font-weight:600;margin:0 0 6px}' +
      '.racons h2{font-family:Caveat,cursive;font-weight:700;font-size:2.6rem;line-height:1;margin:0;color:#f3ead9;letter-spacing:0}' +
      '.racons-nota{font-size:.85rem;color:#b9ab95;margin:0;max-width:340px}' +
      '.racons-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}' +
      '.racons a.raco{display:flex;flex-direction:column;gap:8px;padding:20px 20px 18px;border:1px solid rgba(243,234,217,.14);border-radius:14px;color:inherit;text-decoration:none;background:rgba(243,234,217,.03);transition:border-color .25s,background .25s,transform .25s}' +
      '.racons a.raco:hover,.racons a.raco:focus-visible{border-color:#d9a441;background:rgba(217,164,65,.08);transform:translateY(-2px)}' +
      '.racons .raco-top{display:flex;align-items:center;justify-content:space-between}' +
      '.racons .raco-glif{width:34px;height:34px;border-radius:50%;border:1px solid rgba(217,164,65,.55);color:#d9a441;display:grid;place-items:center;font-size:1rem;line-height:1}' +
      '.racons .raco-fle{color:#b9ab95;font-size:.95rem;transition:transform .25s,color .25s}' +
      '.racons a.raco:hover .raco-fle{transform:translateX(3px);color:#d9a441}' +
      '.racons .raco-nom{font-family:Caveat,cursive;font-weight:700;font-size:1.75rem;line-height:1.05;margin-top:6px}' +
      '.racons .raco-desc{font-size:.85rem;line-height:1.55;color:#c9bca6}' +
      '@media(max-width:600px){.racons{padding:44px 20px 48px}.racons h2{font-size:2.2rem}.racons-grid{grid-template-columns:1fr 1fr;gap:10px}.racons a.raco{padding:16px 14px}.racons .raco-nom{font-size:1.45rem}.racons .raco-desc{font-size:.8rem}}' +
      '@media(max-width:380px){.racons-grid{grid-template-columns:1fr}}' +
      '@media(prefers-reduced-motion:reduce){.racons a.raco,.racons .raco-fle{transition:none}}'
    );
    var cards = '';
    RACONS.forEach(function (r) {
      if (r.soc()) return;
      cards += '<a class="raco" href="' + r.url + '"' + (ext(r) ? ' rel="noopener"' : '') + '>' +
        '<span class="raco-top"><span class="raco-glif" aria-hidden="true">' + r.glif + '</span>' +
        '<span class="raco-fle" aria-hidden="true">' + (ext(r) ? '↗' : '→') + '</span></span>' +
        '<span class="raco-nom">' + r.nom + '</span>' +
        '<span class="raco-desc">' + r.desc + '</span></a>';
    });
    var sec = document.createElement('section');
    sec.className = 'racons';
    sec.setAttribute('aria-labelledby', 'racons-titol');
    sec.innerHTML = '<div class="racons-in"><div class="racons-cap"><div>' +
      '<p class="racons-ull">L’univers Gobo26</p><h2 id="racons-titol">Altres racons</h2></div>' +
      '<p class="racons-nota">Música, jocs i fusta: tot fet a casa, amb calma i amb ganes de compartir.</p></div>' +
      '<div class="racons-grid">' + cards + '</div></div>';
    var footers = document.querySelectorAll('body > footer, body footer');
    var peu = footers.length ? footers[footers.length - 1] : null;
    if (peu && peu.parentNode) peu.parentNode.insertBefore(sec, peu);
    else document.body.appendChild(sec);
  }

  function go() { mode === 'mini' ? mini() : full(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
  else go();
})();

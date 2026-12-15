'use strict';
// El contingut ja és a l'HTML; aquí només hi ha filtres, cerca, reproductor, menú i comptador.
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// Filtres i cerca
let activeFilter = 'all';
const normalize = v => v.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '').toLowerCase();
function filterSongs() {
  const q = normalize($('#search').value.trim());
  let count = 0;
  $$('.song').forEach(row => {
    const show = (activeFilter === 'all' || row.dataset.genre === activeFilter) && normalize(row.dataset.name).includes(q);
    row.hidden = !show;
    if (show) count++;
  });
  $('#result-count').textContent = count === 1 ? '1 partitura' : `${count} partitures`;
  $('#empty').hidden = count !== 0;
}
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  activeFilter = b.dataset.filter;
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  filterSongs();
}));
$('#search').addEventListener('input', filterSongs);
$('#reset-search').addEventListener('click', () => {
  $('#search').value = '';
  $('[data-filter="all"]').click();
  $('#search').focus();
});

// Reproductor
const dialog = $('#player');
let trigger;
$$('[data-play]').forEach(b => b.addEventListener('click', () => {
  const {title, audio, video, kind = 'Enregistrament'} = b.dataset;
  trigger = b;
  $('#player-title').textContent = title;
  $('#player-kind').textContent = kind;
  $('#player-external').href = audio;
  const frame = document.createElement('iframe');
  frame.title = `${kind} de ${title}`;
  frame.allow = 'autoplay; encrypted-media; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = video
    ? `https://www.youtube-nocookie.com/embed/${video}`
    : `https://w.soundcloud.com/player/?url=${encodeURIComponent(audio)}&color=%233d5646&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false`;
  $('#player-frame').classList.toggle('video', Boolean(video));
  $('#player-frame').replaceChildren(frame);
  dialog.showModal();
  document.body.classList.add('modal-open');
}));
$('#close-player').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', ev => {
  if (ev.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  $('#player-frame').replaceChildren();
  document.body.classList.remove('modal-open');
  trigger?.focus();
});

// Menú del mòbil
const menuButton = $('.menu-toggle'), menu = $('#menu');
const closeMenu = () => { menuButton.setAttribute('aria-expanded', 'false'); menu.classList.remove('open'); };
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); menuButton.focus(); }
});

// Enllaços antics
const legacyHash = {'#obres': '#canconer', '#digueu': '#contacte', '#sobre-mi': '#autor'};
if (legacyHash[location.hash]) location.replace(legacyHash[location.hash]);

// Enllaços dels posts (#nom-de-l-obra): si l'apartat temporal ja no hi és, porta a la fitxa de l'obra
{
  const obra = location.hash.slice(1);
  if (/^[a-z0-9-]+$/.test(obra) && !document.getElementById(obra) && document.getElementById('obra-' + obra)) location.replace('#obra-' + obra);
}

// Comptador: qualsevol descàrrega o obertura d'un PDF de partitura o d'un MP3
document.addEventListener('click', ev => {
  const link = ev.target.closest('a[href$=".pdf"], a[href$=".mp3"]');
  if (!link || !window.goatcounter?.count) return;
  window.goatcounter.count({path: 'canconer/baixada/' + link.getAttribute('href').split('/').pop(), title: link.getAttribute('href').endsWith('.mp3') ? 'Descàrrega MP3' : 'Descàrrega partitura', event: true});
});

// Codi QR de les partitures impreses: ?qr=<obra> → compta l'escaneig, neteja l'adreça i porta a l'obra
(() => {
  const obra = new URLSearchParams(location.search).get('qr');
  if (!obra || !/^[a-z0-9-]+$/.test(obra)) return;
  history.replaceState(null, '', location.pathname + '#obra-' + obra);
  const fitxa = document.getElementById('obra-' + obra);
  if (fitxa) {
    fitxa.querySelector('details')?.setAttribute('open', '');
    const ves = () => fitxa.scrollIntoView({block: 'start', behavior: 'instant'});
    ves();
    window.addEventListener('load', ves, {once: true});
  }
  let intents = 0;
  const compta = () => {
    if (window.goatcounter?.count) window.goatcounter.count({path: 'canconer/qr/' + obra, title: 'Escaneig QR partitura', event: true});
    else if (++intents < 40) setTimeout(compta, 250);
  };
  compta();
})();

// Hyttespillet i nettleseren. Alt lagres i localStorage; serveren (/api/chat, /api/bilde) får bare tilstanden.
import { HYTTER, AARSTIDER, FIGURER, HANDLINGER } from './verden.js';

const $ = id => document.getElementById(id);
const LAGRE = 'hyttespillet.v1', KJENTE = 'hyttespillet.kjente.v1', KODE = 'hyttespillet.kode';
const les = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const skrivLs = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const MAKS_FOLK = 6, MAKS_LOGG = 400; // serveren tar imot høyst seks til stede
const feiltekst = e => e instanceof TypeError ? 'Fikk ikke kontakt med hytta. Sjekk nettet.' : e.message || 'Noe gikk galt.';
const pick = a => a[Math.floor(Math.random() * a.length)];

let st = les(LAGRE, null);
let kjente = les(KJENTE, {});
let kode = localStorage.getItem(KODE) || '';
const MOTORNAVN = { cloudflare: 'Cloudflare', mini: 'Mac mini' };
let bilderPaa = false, travel = false, hint = '';
const ko = [];

/* ---------- personer ---------- */
const person = id => id === 'forteller' ? { id, navn: 'Fortelleren' } : FIGURER[id] ? { id, ...FIGURER[id] } : (st?.fremmede.find(f => f.id === id) || null);
const G = () => st.gjester.filter(id => !st.borte.includes(id)).map(person).filter(Boolean);
const H = () => HYTTER[st.hytte];
const klokke = () => String(Math.floor(st.min / 60) % 24).padStart(2, '0') + ':' + String(st.min % 60).padStart(2, '0');
const lagre = () => skrivLs(LAGRE, st);

/* ---------- bildelager ---------- */
// Bildene ligger i IndexedDB. De er for store for localStorage, som ellers blir full så spillet slutter å lagre.
// I st.bilder og loggen står bare nøkkelen.
let dbLofte;
const db = () => dbLofte ||= new Promise((ok, nei) => {
  const r = indexedDB.open('hyttespillet', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('bilder');
  r.onsuccess = () => ok(r.result); r.onerror = () => { dbLofte = null; nei(r.error); };
});
async function lager(modus, gjor) {
  const d = await db();
  return new Promise((ok, nei) => {
    const t = d.transaction('bilder', modus), r = gjor(t.objectStore('bilder'));
    t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => nei(t.error);
  });
}
const bildeCache = new Map();
async function lagreBilde(dataUrl) {
  const id = 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  bildeCache.set(id, dataUrl);
  let lagret = true;
  try { await lager('readwrite', l => l.put(dataUrl, id)); } catch { lagret = false; } // vises likevel til siden lukkes
  return { id, lagret };
}
async function settBilde(img, id) {
  try {
    if (!bildeCache.has(id)) bildeCache.set(id, await lager('readonly', l => l.get(id)));
    const url = bildeCache.get(id);
    if (url) img.src = url; else img.alt = 'Bildet finnes ikke lenger';
  } catch { img.alt = 'Fikk ikke hentet bildet'; }
}
function slettBilder() { bildeCache.clear(); lager('readwrite', l => l.clear()).catch(() => {}); }

/* ---------- inngang ---------- */
$('kode').value = kode;
$('atten').checked = !!kode;
$('inn').onclick = async () => {
  const k = $('kode').value.trim();
  if (!$('atten').checked) return ($('innfeil').textContent = 'Spillet er for voksne over 18 år.');
  $('inn').disabled = true; $('innfeil').textContent = '';
  try {
    const r = await fetch('/api/status?kode=' + encodeURIComponent(k));
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) throw new Error(d.feil || 'Feil tilgangskode.');
    kode = k; localStorage.setItem(KODE, k); bilderPaa = !!d.bilder; visMotorer(d.motorer || []);
    st ? startSpill() : visOppsett();
  } catch (e) { $('innfeil').textContent = feiltekst(e); }
  $('inn').disabled = false;
};
const vis = id => ['inngang', 'oppsett', 'spill'].forEach(s => { $(s).hidden = s !== id; });

/* ---------- oppsett ---------- */
const valgt = { hytte: 'fjellvann', aarstid: 'hoest', gjester: [] };
function visOppsett() {
  vis('oppsett');
  const sist = les('hyttespillet.meg', {});
  $('navn').value = sist.navn || ''; $('om').value = sist.om || '';
  const lagValg = (el, data, nokkel, tekst) => {
    el.innerHTML = '';
    for (const [id, d] of Object.entries(data)) {
      const b = document.createElement('button'); b.type = 'button';
      b.innerHTML = tekst(d);
      b.onclick = () => {
        if (nokkel === 'gjester') {
          const i = valgt.gjester.indexOf(id);
          valgt.gjester = i >= 0 ? [] : [id]; // én om gangen
        } else valgt[nokkel] = id;
        merk();
      };
      b.dataset.id = id; el.append(b);
    }
    const merk = () => el.querySelectorAll('button').forEach(b => b.classList.toggle('valgt',
      nokkel === 'gjester' ? valgt.gjester.includes(b.dataset.id) : valgt[nokkel] === b.dataset.id));
    merk();
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  lagValg($('hytter'), HYTTER, 'hytte', d => `<b>${esc(d.navn)}</b><span>${esc(d.kort)}</span>`);
  lagValg($('aarstider'), AARSTIDER, 'aarstid', d => `<b>${esc(d.navn)}</b>`);
  lagValg($('figurer'), FIGURER, 'gjester', d => `<b>${esc(d.navn)}, ${d.alder}</b><span>${esc(d.rolle)}</span><i>${esc(d.liker)}</i>`);
}
$('dra').onclick = () => {
  const navn = $('navn').value.trim();
  if (!navn) { $('navn').focus(); return; }
  const meg = { navn, om: $('om').value.trim() };
  skrivLs('hyttespillet.meg', meg);
  st = { hytte: valgt.hytte, aarstid: valgt.aarstid, spiller: meg, sted: Object.keys(HYTTER[valgt.hytte].steder)[0],
    gjester: [...valgt.gjester], tur: valgt.gjester.length === 1, borte: [], fremmede: [], logg: [], bilder: [], min: 16 * 60, dag: 0, ild: false, fro: Math.floor(Math.random() * 100000) };
  lagre(); startSpill();
  notat(G().length ? `Dere kommer fram til ${H().navn.toLowerCase()}.` : `Du kommer fram til ${H().navn.toLowerCase()} alene.`);
  if (G().length) spor([G()[0].id]); else fortell(`${st.spiller.navn} kommer fram til hytta alene. Beskriv ankomsten kort: lyset, lufta, hytta.`);
};

/* ---------- spillet ---------- */
function startSpill() {
  st.fro ??= Math.floor(Math.random() * 100000);
  if (st.besok == null) { // opphold fra før fotografen kom: samtalen etter siste flytting regnes som dette besøket
    const i = st.logg.findLastIndex(e => e.fra === 's' && /^(Dere|Du) går (sammen )?til /.test(e.tekst));
    st.logg.forEach((e, j) => { e.besok = j >= i ? 1 : 0; });
    st.besok = 1;
  }
  vis('spill'); tegnAlt(); }
function tegnAlt() { tegnTopp(); tegnSteder(); tegnGjester(); tegnHandlinger(); tegnTil(); tegnLogg(); tegnBilder(); }
function tegnTopp() {
  const A = AARSTIDER[st.aarstid];
  $('tHytte').textContent = H().navn; $('tSted').textContent = H().steder[st.sted].navn;
  $('tTid').textContent = `Dag ${st.dag + 1} · kl ${klokke()} · ${A.navn.toLowerCase()} · ca. ${A.temp}°`;
  $('sceneTekst').textContent = H().steder[st.sted].navn;
  const h = Math.floor(st.min / 60);
  const natt = h >= 22 || h < 5, skumring = h < 7 || h >= 20;
  const himmel = { vaar: ['#7fa6c4', '#c9d6b0'], sommer: ['#6fa3d6', '#e8c68a'], hoest: ['#55708c', '#c98a44'], vinter: ['#8aa3bd', '#e6eef5'] }[st.aarstid];
  const [a, b] = natt ? ['#0b1020', '#1d2338'] : skumring ? ['#30324f', '#c9774a'] : himmel;
  const bildeUrl = `${st.hytte}-${st.aarstid}.jpg`;
  $('scene').style.setProperty('--himmel', `linear-gradient(${natt ? '#0b1020cc, #1d2338cc' : 'transparent, transparent'}), url(${bildeUrl}), linear-gradient(${a}, ${b})`);
  $('lagBilde').hidden = !bilderPaa;
  $('lagBilde').disabled = !bilderPaa || travel;
}
function tegnSteder() {
  const el = $('steder'); el.innerHTML = '';
  for (const [id, s] of Object.entries(H().steder)) {
    const b = document.createElement('button'); b.textContent = s.navn; b.className = id === st.sted ? 'her' : '';
    b.onclick = () => { if (id !== st.sted && !travel) gaaTil(id); };
    el.append(b);
  }
}
function tegnGjester() {
  const el = $('gjester'); el.innerHTML = '';
  const g = G();
  if (!g.length) { el.innerHTML = '<span>Du er alene</span>'; return; }
  for (const p of g) { const s = document.createElement('span'); s.textContent = p.navn; s.title = p.om || ''; el.append(s); }
}
function tegnHandlinger() {
  const el = $('handlinger'); el.innerHTML = '';
  const inne = !!H().steder[st.sted].inne;
  for (const h of HANDLINGER) {
    if (st.tur && h.moete) continue; if (h.ovn && !H().steder[st.sted].ovn) continue; if (h.inne && !inne) continue; if (h.ute && inne) continue; if (h.aarstid && h.aarstid !== st.aarstid) continue;
    const b = document.createElement('button'); b.textContent = h.tekst; b.disabled = travel;
    b.onclick = () => handling(h); el.append(b);
  }
  // Folk du har møtt før kan du invitere igjen.
  const kan = st.tur ? [] : Object.values(kjente).filter(k => !G().some(g => g.id === k.id)).slice(0, 4);
  for (const k of kan) {
    const b = document.createElement('button'); b.textContent = `Ring ${k.navn.split(' ')[0]}`; b.disabled = travel;
    b.onclick = () => { kommerTilbake(k.id, `Du ringer ${k.navn}, som sier ja og kommer opp en stund senere.`); };
    el.append(b);
  }
}
function tegnTil() {
  const el = $('til'), før = el.value; el.innerHTML = '';
  const g = G();
  if (g.length > 1) el.append(new Option('Alle', 'alle'));
  g.forEach(p => el.append(new Option(p.navn.split(' ')[0], p.id)));
  el.append(new Option(g.length ? 'Fortelleren' : 'Fortelleren (det du gjør)', 'forteller'));
  if ([...el.options].some(o => o.value === før)) el.value = før;
}

/* ---------- loggen ---------- */
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const fmt = t => esc(t).replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
function boble(e) {
  const d = document.createElement('div');
  if (e.foto) { d.className = 'm f foto'; d.innerHTML = fotoNotat(e.foto); return d; }
  const p = person(e.fra);
  d.className = 'm ' + (e.fra === 'u' ? 'u' : e.fra === 'f' ? 'f' : e.fra === 's' ? 's' : e.fra === 'feil' ? 'feil' : 'p');
  if (e.bilde) { d.className = 'm f' + (e.valgt ? ' valgtBilde' : ''); const i = document.createElement('img'); i.alt = e.tekst || ''; i.onload = rull; i.onclick = () => visBilde(e); settBilde(i, e.bilde); d.append(i); if (e.tekst) { const t = document.createElement('div'); t.className = 'smaa'; t.textContent = e.tekst; d.append(t); } return d; }
  const navn = e.fra === 'u' ? '' : p && e.fra !== 'f' && e.fra !== 's' ? `<b>${esc(p.navn)}</b>` : '';
  d.innerHTML = navn + fmt(e.tekst);
  return d;
}
// Fotografens notat: hva som ble forstått, planen med KB-rådene og sjekken av bildene.
const ul = a => `<ul>${(a || []).map(x => `<li>${x}</li>`).join('')}</ul>`;
const tekstAv = x => esc(typeof x === 'string' ? x : Object.values(x || {}).join(': '));
function fotoNotat({ forstaaelse: f, plan: p, prompt, prompt2, rettefeil, sekunder, skjult, feil: feilene }) {
  const rad = (n, v) => v || v === 0 ? `<p><strong>${n}:</strong> ${tekstAv(v)}</p>` : '';
  return `<b>Fotografens notat</b>
<details><summary>1. Hva fotografen forsto</summary>${rad('Tema', f.tema)}${rad('Kjernen', f.kjerne)}${rad('Stemning', f.stemning)}${rad('Skjer nå', f.skjer_naa)}${rad('Har på seg nå', f.naa_paa_seg)}${rad('Brukt', `innlegg ${f.fra}–${f.antall} på dette stedet`)}
<strong>Dette snakket dere om:</strong>${ul(f.punkter.map(tekstAv))}<strong>Finnes her nå:</strong>${ul(f.finnes.map(tekstAv))}${f.bare_fortalt.length ? `<strong>Bare fortalt:</strong>${ul(f.bare_fortalt.map(tekstAv))}` : ''}</details>
<details><summary>2. Planen for bildet</summary>${rad('Bildet', p.kort)}${rad('Følelse', p.foelelse)}${rad('Utsnitt', p.utsnitt)}${rad('Hovedmotiv', p.hovedmotiv)}${rad('Klær', p.klaer)}${rad('Form', p.form)}${p.x != null ? rad('Plassering', `${p.x} % fra venstre`) : ''}${rad('Hvorfor', p.hvorfor)}${rad('Ståsted', p.staasted)}${rad('Blikk', p.blikk)}${p.roller.length ? `<strong>Det andre i bildet:</strong>${ul(p.roller.map(tekstAv))}` : ''}${rad('Lag', p.lag)}${rad('Lys', p.lys)}${rad('Øyets vei', p.oeyets_vei)}
<strong>Slik er samtalen med:</strong>${ul(p.samtalen.map(x => `${esc(x.punkt || '')} → ${esc(x.i_bildet || '')}`))}${p.utelatt.length ? `<strong>Utelatt med vilje:</strong>${ul(p.utelatt.map(tekstAv))}` : ''}</details>
<details><summary>3. Råd fra KB-en (${p.raad.length} av ${p.kbAntall})</summary>${ul(p.raad.map(r => `<strong>${esc(r.navn)}</strong><br>${esc(r.hvorfor || '')} <small>${esc(r.id)}</small>`))}${p.ukjente ? `<p>${p.ukjente} råd fantes ikke i KB-en og ble fjernet.</p>` : ''}</details>
<details><summary>4. Teksten generatoren fikk</summary><p>${esc(prompt)}</p>${prompt2 ? `<p><strong>Nytt forsøk:</strong> ${esc(prompt2)}</p>` : ''}</details>
<p class="smaa">${sekunder} sekunder.${prompt2 ? ' Ingen av de tre første var gode nok, så fotografen prøvde én gang til.' : ''}${rettefeil ? ' Det nye forsøket feilet: ' + esc(rettefeil) : ''}${skjult ? ` ${skjult} bilde(r) ble ikke vist fordi kontrollen stoppet dem eller ikke svarte.` : ''}${feilene?.length ? ' ' + feilene.map(esc).join(' ') : ''}</p>`;
}
const kontrollTekst = k => `Plassering ${k.plassering}/2${k.x != null ? ` (${k.x} % fra venstre)` : ''}, situasjon ${k.situasjon}/2, ro ${k.ro}/2, stemning ${k.stemning}/2. ${k.kommentar || ''}`;
function tegnLogg() { const el = $('logg'); el.innerHTML = ''; st.logg.forEach(e => el.append(boble(e))); rull(); }
const rull = () => { const el = $('logg'); el.scrollTop = el.scrollHeight; };
function legg(e) { e.besok = st.besok || 0; st.logg.push(e); if (st.logg.length > MAKS_LOGG) st.logg.splice(0, st.logg.length - MAKS_LOGG); $('logg').append(boble(e)); rull(); lagre(); }
const notat = tekst => legg({ fra: 's', tekst });
function feil(tekst, igjen) {
  const d = boble({ fra: 'feil', tekst });
  if (igjen) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'lett'; b.textContent = 'Prøv igjen';
    b.onclick = () => { if (travel) return; d.remove(); igjen(); };
    d.append(' ', b);
  }
  $('logg').append(d); rull();
}
function tegnBilder() {
  const el = $('bilder'); el.innerHTML = '';
  st.bilder.slice().reverse().forEach(b => { const i = document.createElement('img'); settBilde(i, b.bilde); i.onclick = () => visBilde(b); el.append(i); });
}
async function visBilde(b) {
  await settBilde($('visBilde'), b.bilde);
  const url = bildeCache.get(b.bilde); $('lastNed').hidden = !url;
  if (url) { $('lastNed').href = url; $('lastNed').download = `hytta-${b.bilde}.${url.startsWith('data:image/png') ? 'png' : 'jpg'}`; }
  $('visTekst').textContent = b.tekst || ''; $('vis').showModal(); }

/* ---------- samtale med serveren ---------- */
// Bare fremmede som er her nå, eller som nettopp har sagt noe, sendes med (serveren tar imot høyst 12).
function aktuelle() {
  const her = new Set(G().map(p => p.id)), nylig = new Set(st.logg.slice(-60).map(e => e.fra));
  return [...st.fremmede.filter(f => her.has(f.id)), ...st.fremmede.filter(f => !her.has(f.id) && nylig.has(f.id))].slice(0, 12);
}
function tilstand(hvem) {
  return { kode, hvem, hytte: st.hytte, aarstid: st.aarstid, sted: st.sted, spiller: st.spiller,
    gjester: G().map(p => p.id), fremmede: aktuelle(), min: st.min % 1440, dag: st.dag, ild: st.ild, tur: !!st.tur,
    fro: st.fro, hint: hvem === 'forteller' ? hint : '', logg: st.logg.filter(e => !e.bilde && !e.foto && (hvem !== 'bilde' || (e.besok || 0) === (st.besok || 0))).slice(hvem === 'bilde' ? -400 : -60).map(e => ({ fra: e.fra, til: e.til, tekst: e.tekst })) };
}
function spor(ids) { ids.forEach(id => { if (!ko.includes(id)) ko.push(id); }); if (!travel) neste(); }
function fortell(h) { if (h) hint = h; spor(['forteller']); }
function settTravel(v) { travel = v; $('send').disabled = v; tegnHandlinger(); $('lagBilde').disabled = !bilderPaa || v; }

async function neste() {
  const id = ko.shift();
  if (!id) return settTravel(false);
  const p = person(id);
  if (!p || (id !== 'forteller' && !G().some(g => g.id === id))) return neste();
  settTravel(true);
  const vent = boble({ fra: id === 'forteller' ? 'f' : id, tekst: '…' }); $('logg').append(vent); rull();
  let full = '';
  const opphold = st, body = tilstand(id), brukt = hint; if (id === 'forteller') hint = '';
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) { const d = await r.json().catch(() => ({})); throw new Error(d.feil || 'Fikk ikke svar.'); }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', slutt = null;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      buf += dec.decode(value, { stream: true }); let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const linje = buf.slice(0, i).replace(/^data: /, ''); buf = buf.slice(i + 2);
        let j; try { j = JSON.parse(linje); } catch { continue; }
        if (j.t) { full += j.t; const navn = id === 'forteller' ? '' : `<b>${esc(p.navn)}</b>`; vent.innerHTML = navn + fmt(rensTekst(full) || '…'); rull(); }
        if (j.feil) throw new Error(j.feil);
        if (j.ferdig) slutt = j;
      }
    }
    vent.remove();
    if (st !== opphold) return; // spilleren reiste hjem mens svaret kom
    if (!slutt) throw new Error('Forbindelsen ble brutt.');
    const tekst = rensTekst(full);
    if (!tekst && !/\[(gå|drar|møte)/i.test(full)) throw new Error('Det kom ikke noe svar.');
    if (tekst) legg({ fra: id === 'forteller' ? 'f' : id, tekst });
    merker(p, full);
    $('igjen').textContent = slutt && slutt.igjen <= 10 ? `${slutt.igjen} svar igjen i dag` : '';
  } catch (e) {
    vent.remove();
    if (st !== opphold) return;
    ko.length = 0;
    feil(feiltekst(e), () => { if (id === 'forteller') hint = brukt; spor([id]); });
  }
  tegnTopp(); neste();
}
const rensTekst = t => t.replace(/\[[^\]]*\]/g, '').replace(/\[[^\]]*$/, '').replace(/[ \t]+\n/g, '\n').trim();

// Merker i svaret: [møte: …] fra Fortelleren, [gå:sted] og [drar] fra figurene.
function merker(p, t) {
  if (p.id === 'forteller') {
    const m = t.match(/\[møte:\s*([^|\]]+)\|\s*(\d+)[^|\]]*\|\s*([^\]]+)\]/i);
    if (m) moete(m[1].trim().replace(/[,.]+$/, ''), +m[2], m[3].trim());
    return;
  }
  const g = t.match(/\[gå:\s*([^\]]+)\]/i);
  if (g) {
    const w = g[1].toLowerCase().replace(/[^a-zæøå]/g, '');
    const k = Object.keys(H().steder).find(k => k === w || w.startsWith(k.slice(0, 4)) || H().steder[k].navn.toLowerCase().startsWith(w.slice(0, 4)));
    if (k && k !== st.sted) tilbyTur(p, k);
  }
  if (/\[drar\]/i.test(t) && st.fremmede.some(f => f.id === p.id)) { const opphold = st; setTimeout(() => {
    if (st !== opphold || st.borte.includes(p.id)) return;
    husk(p.id); st.borte.push(p.id); notat(`${p.navn} sier ha det og går videre.`); tegnGjester(); tegnTil(); tegnHandlinger(); lagre();
  }, 1200); }
}
// Spilleren bestemmer selv om samtalen skal flytte seg. Tilbudet forsvinner når spilleren gjør noe annet.
function fjernTilbud() { document.querySelectorAll('#logg .tilbud').forEach(d => d.remove()); }
function tilbyTur(p, k) {
  fjernTilbud();
  const d = boble({ fra: 's', tekst: `${p.navn.split(' ')[0]} vil gjerne gå til ${H().steder[k].navn.toLowerCase()}.` });
  d.classList.add('tilbud');
  const b = document.createElement('button'); b.type = 'button'; b.className = 'lett'; b.textContent = 'Bli med';
  b.onclick = () => { if (travel) return; fjernTilbud(); tid(5); gaaTil(k, true); notat(`Dere går sammen til ${H().steder[k].navn.toLowerCase()}.`); };
  d.append(' ', b); $('logg').append(d); rull();
}
function moete(navn, alder, om) {
  if (st.tur || !(alder >= 20) || !navn || G().length >= MAKS_FOLK) return; // på tur er dere bare to
  if (Object.values(FIGURER).some(f => f.navn === navn) || G().some(g => g.navn === navn)) return;
  const gammel = Object.values(kjente).find(k => k.navn === navn);
  if (gammel) return kommerTilbake(gammel.id);
  const id = 'x' + Date.now().toString(36);
  const f = { id, navn, alder, om, minne: '' };
  kjente[id] = { ...f }; skrivLs(KJENTE, kjente);
  st.fremmede.push(f); st.gjester.push(id);
  tegnGjester(); tegnTil(); tegnHandlinger(); lagre();
  spor([id]);
}
function kommerTilbake(id, tekst) {
  const k = kjente[id]; if (!k) return;
  if (G().length >= MAKS_FOLK) return notat('Det er fullt på hytta nå.');
  const f = st.fremmede.find(f => f.id === id);
  if (f) f.minne = k.minne; else st.fremmede.push({ ...k });
  st.borte = st.borte.filter(x => x !== id);
  if (!st.gjester.includes(id)) st.gjester.push(id);
  if (tekst) notat(tekst); else notat(`${k.navn} kommer gående. Dere har møttes før.`);
  tegnGjester(); tegnTil(); tegnHandlinger(); lagre(); spor([id]);
}
// Det en du har møtt husker til neste gang: siste del av det dere sa.
function husk(id) {
  const k = kjente[id], p = person(id); if (!k || !p) return;
  const linjer = st.logg.filter(e => e.fra === id || e.fra === 'u').slice(-12).map(e => `${e.fra === 'u' ? st.spiller.navn : p.navn}: ${e.tekst}`).join('\n');
  k.minne = ((k.minne ? k.minne.slice(-600) + '\n…\n' : '') + linjer).slice(-1500);
  skrivLs(KJENTE, kjente);
}

/* ---------- handlinger ---------- */
const du = t => G().length ? t.replace(/^/, 'Dere ') : 'Du ' + t;
function tid(min) { st.min += min; while (st.min >= 1440) { st.min -= 1440; st.dag++; } }
function handling(h) {
  if (travel) return;
  fjernTilbud();
  if (h.natt) return sov();
  tid(h.min);
  if (h.id === 'peis') st.ild = true;
  notat(du(h.scene) + '.');
  tegnTopp();
  if (h.dvel) { // ingen nye folk eller hendelser; den du sist snakket med, er der fortsatt
    const g = G(), sist = st.logg.findLast(e => g.some(p => p.id === e.fra));
    return g.length ? spor([sist ? sist.fra : pick(g).id]) : fortell('Spilleren blir bare sittende i ro. Ingenting spesielt skjer. Beskriv stillheten kort.');
  }
  if (h.moete) return moeteSjanse(h.moete);
  if (!G().length || h.id === 'tur' || h.id === 'fisk' || h.id === 'jakt') {
    if (!st.tur && Math.random() < 0.18) return moeteSjanse(1);
    return fortell(`${st.spiller.navn} ${h.scene}. Fortell kort hva som skjer.`);
  }
  spor([pick(G()).id]);
}
function moeteSjanse(sjanse) {
  if (G().length >= MAKS_FOLK) sjanse = 0;
  const gamle = Object.values(kjente).filter(k => !G().some(g => g.id === k.id));
  const r = Math.random();
  if (r < sjanse * 0.25 && gamle.length) return kommerTilbake(pick(gamle).id);
  if (r < sjanse) return fortell('Nå kommer det en ny person forbi, så nær at spilleren kan snakke med vedkommende. Beskriv personen kort og avslutt med merket [møte: Fornavn Etternavn | alder | hvem, utseende, hvorfor her].');
  fortell('Ingen kommer forbi akkurat nå; fortell om noe annet som skjer rundt hytta.');
}
function sov() {
  st.fremmede.filter(f => G().some(g => g.id === f.id)).forEach(f => husk(f.id));
  if (st.min >= 5 * 60) st.dag++;
  st.min = 7 * 60 + 30; st.ild = false;
  st.sted = Object.keys(H().steder).find(k => H().steder[k].ovn); nyttBesok();
  notat(G().length ? 'Dere legger dere. Natta går.' : 'Du legger deg. Natta går.');
  tegnTopp(); tegnSteder(); lagre();
  if (G().length && Math.random() < 0.6) spor([pick(G()).id]);
  else fortell('Ny morgen. Beskriv kort hvordan morgenen er når spilleren våkner.');
}
// Hvert besøk på et sted får sitt nummer, så bildet bare bruker samtalen herfra (også når dere kommer tilbake senere).
const nyttBesok = () => { st.besok = (st.besok || 0) + 1; };
function gaaTil(id, stille) {
  fjernTilbud();
  st.sted = id; nyttBesok();
  if (!stille) { tid(['fjellet', 'lia', 'aasen', 'sjoen', 'myra'].includes(id) ? 40 : 5); notat(G().length ? `Dere går til ${H().steder[id].navn.toLowerCase()}.` : `Du går til ${H().steder[id].navn.toLowerCase()}.`); }
  tegnTopp(); tegnSteder(); tegnHandlinger(); lagre();
  if (!stille) G().length ? spor([pick(G()).id]) : fortell(`${st.spiller.navn} har nettopp kommet ${H().steder[id].ved}. Beskriv kort hva som er her.`);
}

/* ---------- skriving ---------- */
$('skriv').onsubmit = ev => {
  ev.preventDefault();
  const tekst = $('tekst').value.trim(); if (!tekst || travel) return;
  const til = $('til').value;
  $('tekst').value = ''; fjernTilbud();
  legg({ fra: 'u', til, tekst });
  tid(3); tegnTopp();
  const g = G();
  if (!g.length || til === 'forteller') return fortell();
  if (til !== 'alle' && g.some(p => p.id === til)) return spor([til]);
  const forst = pick(g); const ider = [forst.id];
  if (g.length > 1 && Math.random() < 0.25) ider.push(pick(g.filter(p => p.id !== forst.id)).id);
  spor(ider);
};

/* ---------- bilde ---------- */
function visMotorer(m) {
  const el = $('motor'); el.innerHTML = ''; el.hidden = m.length < 2;
  m.forEach(id => el.append(new Option(MOTORNAVN[id] || id, id)));
  if (m.length > 1) el.append(new Option('Begge (fire bilder)', 'begge'));
  const sist = localStorage.getItem('hyttespillet.motor');
  if ([...el.options].some(o => o.value === sist)) el.value = sist;
}
$('motor').onchange = () => { try { localStorage.setItem('hyttespillet.motor', $('motor').value); } catch {} };
$('lagBilde').onclick = async () => {
  if (travel || !bilderPaa) return;
  const opphold = st;
  settTravel(true); $('igjen').textContent = 'Fotografen gjør seg klar. Det tar vanligvis 2–3 minutter …';
  const hvor = `${H().steder[st.sted].navn}, dag ${st.dag + 1}, kl ${klokke()}`;
  try {
    const r = await fetch('/api/bilde', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...tilstand('bilde'), tidligere: st.fotoplaner || [], motor: $('motor').value }) });
    if (!r.ok) { const d = await r.json().catch(() => ({})); throw new Error(d.feil || 'Fikk ikke laget bilde.'); }
    const rd = r.body.getReader(), dec = new TextDecoder(), bilder = []; let buf = '', notatet = null, slutt = null;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      if (st !== opphold) { rd.cancel(); return; } // spilleren reiste hjem
      buf += dec.decode(value, { stream: true }); let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const linje = buf.slice(0, i); buf = buf.slice(i + 2);
        if (!linje.startsWith('data: ')) continue; // puls
        const j = JSON.parse(linje.slice(6));
        if (j.feil) throw new Error(j.feil);
        if (j.trinn) $('igjen').textContent = `${j.trinn} (tar vanligvis 2–3 minutter)`;
        if (j.notat) notatet = j.notat;
        if (j.bilde) bilder.push(j.bilde);
        if (j.ferdig) slutt = j;
      }
    }
    if (st !== opphold) return;
    if (!slutt || !notatet || !bilder.length) throw new Error('Forbindelsen ble brutt før bildene var ferdige.');
    legg({ fra: 'foto', foto: notatet });
    let alleLagret = true;
    for (const [i, x] of bilder.entries()) {
      const { id, lagret } = await lagreBilde(x.url);
      if (st !== opphold) return;
      alleLagret &&= lagret;
      const b = { fra: 'foto', bilde: id, valgt: x.valgt, tekst: `${x.valgt ? `★ Fotografens valg. ${x.hvorfor ? x.hvorfor + ' ' : ''}` : ''}${x.forsok === 2 ? 'Nytt forsøk' : `Bilde ${i + 1}`} · ${MOTORNAVN[x.motor] || x.motor} · ${hvor}. ${kontrollTekst(x.kontroll)}` };
      st.bilder.push(b); legg(b);
    }
    st.fotoplaner = [...(st.fotoplaner || []), `${hvor}: ${notatet.plan.utsnitt}, ${notatet.plan.form}. ${notatet.plan.kort}`].slice(-8);
    lagre(); tegnBilder();
    $('igjen').textContent = `${slutt.igjen} bilder igjen i dag${alleLagret ? '' : '. Nettleseren fikk ikke lagret alt, så last ned det du vil beholde.'}`;
  } catch (e) { if (st !== opphold) return; feil(feiltekst(e)); $('igjen').textContent = ''; }
  settTravel(false);
};

/* ---------- meny ---------- */
function avbryt() { st = null; ko.length = 0; hint = ''; travel = false; $('send').disabled = false; $('igjen').textContent = ''; valgt.gjester = []; }
$('menyKnapp').onclick = () => {
  const el = $('kjente'); el.innerHTML = '';
  const alle = Object.values(kjente);
  el.textContent = alle.length ? '' : 'Ingen ennå. Bli sittende en stund, så kommer det kanskje noen forbi.';
  alle.forEach(k => { const p = document.createElement('p'); p.innerHTML = `<b>${esc(k.navn)}</b>, ${k.alder}: ${esc(k.om)}`; el.append(p); });
  $('meny').showModal();
};
$('hjem').onclick = () => {
  if (!confirm('Reise hjem? Oppholdet og bildene slettes, men folk du har møtt huskes. Last ned bildene du vil beholde først.')) return;
  st && st.fremmede.forEach(f => husk(f.id));
  avbryt(); slettBilder(); localStorage.removeItem(LAGRE); $('meny').close(); visOppsett();
};
$('glem').onclick = () => {
  if (!confirm('Slette alt lagret spill og alle du har møtt?')) return;
  [LAGRE, KJENTE, 'hyttespillet.meg'].forEach(k => localStorage.removeItem(k));
  avbryt(); slettBilder(); kjente = {}; $('meny').close(); visOppsett();
};

vis('inngang');

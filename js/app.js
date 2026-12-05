// Guia pas a pas: llegeix SECCIONS (js/passos.js) i en mostra un pas cada vegada.
(function () {
  const steps = [];
  SECCIONS.forEach((sec, si) => sec.passos.forEach((p, pi) => steps.push({ ...p, sec, si, num: si + '.' + (pi + 1) })));

  const $ = (s) => document.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem('bipla:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('bipla:' + k, JSON.stringify(v)); } catch (e) { /* sense emmagatzematge */ } },
  };
  let done = new Set(store.get('fets', []));
  let cur = 0;

  // ---------- índex lateral ----------
  const nav = $('#index');
  SECCIONS.forEach((sec, si) => {
    const h = document.createElement('h3'); h.textContent = sec.titol; nav.appendChild(h);
    steps.forEach((st, i) => {
      if (st.si !== si) return;
      const b = document.createElement('button');
      b.innerHTML = `<span class="num">${st.num}</span><span>${st.titol}</span>`;
      b.onclick = () => { go(i); nav.classList.remove('open'); };
      b.dataset.i = i; nav.appendChild(b);
    });
  });

  // ---------- un pas ----------
  function render() {
    const st = steps[cur];
    let h = `<div class="kicker">${st.sec.titol} · Pas ${st.num}</div><h2>${st.titol}</h2>`;
    if (st.valors) h += `<div class="chips">${st.valors.map(([k, v]) => `<span class="chip">${k} <b>${v}</b></span>`).join('')}</div>`;
    h += st.text || '';
    if (st.visor) h += `<div class="viewer" id="viewer"><span class="hint">Arrossega per girar l'avió · roda per apropar</span></div>`;
    if (st.img) {
      const marks = (st.marques || []).map((m, k) =>
        `<div class="mk" style="left:${m[0]}%;top:${m[1]}%;width:${m[2]}%;height:${m[3]}%"><span>${m[4] || k + 1}</span></div>`).join('');
      h += `<figure class="shot"><img src="${st.img}" alt="${st.alt || st.titol}" loading="lazy">${marks}${st.peu ? `<figcaption>${st.peu}</figcaption>` : ''}</figure>`;
    }
    if (st.despres) h += st.despres;
    if (st.truc) h += `<div class="box truc"><strong>💡 Truc</strong>${st.truc}</div>`;
    if (st.compte) h += `<div class="box compte"><strong>⚠️ Compte!</strong>${st.compte}</div>`;
    h += `<div class="navbtns">
      <button class="btn" id="prev" ${cur === 0 ? 'disabled' : ''}>← Anterior</button>
      <label class="donecheck"><input type="checkbox" id="chk" ${done.has(st.id) ? 'checked' : ''}> Fet!</label>
      <button class="btn primary" id="next" ${cur === steps.length - 1 ? 'disabled' : ''}>Següent →</button></div>`;
    $('#step').innerHTML = h;
    $('#prev').onclick = () => go(cur - 1);
    $('#next').onclick = () => { done.add(st.id); save(); go(cur + 1); };
    $('#chk').onchange = (e) => { e.target.checked ? done.add(st.id) : done.delete(st.id); save(); markNav(); };
    // la imatge i les marques van dins d'un marc propi perquè el peu de foto no desplaci les marques
    $('#step').querySelectorAll('figure.shot').forEach((fig) => {
      const frame = document.createElement('div'); frame.className = 'frame';
      fig.querySelectorAll(':scope > img, :scope > .mk').forEach((el) => frame.appendChild(el));
      fig.prepend(frame);
    });
    $('#step').querySelectorAll('.shot img').forEach((img) => {
      img.onclick = () => openLightbox(img.src);
      img.onerror = () => img.closest('.shot').remove();   // si falta una captura, no es mostra res trencat
    });
    if (st.visor && window.mostraVisor) window.mostraVisor($('#viewer'));
    markNav();
    window.scrollTo(0, 0);
  }
  function markNav() {
    nav.querySelectorAll('button').forEach((b) => {
      const i = +b.dataset.i; b.classList.toggle('active', i === cur); b.classList.toggle('done', done.has(steps[i].id));
    });
    const a = nav.querySelector('button.active'); if (a) a.scrollIntoView({ block: 'nearest' });
    $('#bar').style.width = Math.round((done.size / steps.length) * 100) + '%';
  }
  function save() { store.set('fets', [...done]); }
  function go(i) {
    if (i < 0 || i >= steps.length) return;
    cur = i; store.set('actual', steps[i].id);
    history.replaceState(null, '', '#' + steps[i].id);
    render();
  }

  // ---------- lightbox ----------
  const lb = $('#lightbox');
  function openLightbox(src) { lb.querySelector('img').src = src; lb.classList.add('open'); }
  lb.onclick = () => lb.classList.remove('open');

  // ---------- tecles i menú ----------
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'PageDown') go(cur + 1);
    if (e.key === 'PageUp') go(cur - 1);
  });
  $('#menu').onclick = () => nav.classList.toggle('open');
  $('#reset').onclick = () => { if (confirm('Vols esborrar el progrés (les marques de «Fet!»)?')) { done = new Set(); save(); render(); } };

  // ---------- inici ----------
  const fromHash = steps.findIndex((s) => '#' + s.id === location.hash);
  const fromStore = steps.findIndex((s) => s.id === store.get('actual', ''));
  go(fromHash >= 0 ? fromHash : fromStore >= 0 ? fromStore : 0);
  window.addEventListener('hashchange', () => { const i = steps.findIndex((s) => '#' + s.id === location.hash); if (i >= 0 && i !== cur) go(i); });
})();

/* =========================================================
   SOLVET · Feria Pecuaria
   ---------------------------------------------------------
   Configuración editable: CONFIG (abajo).
   Catálogo de productos: assets/js/catalogo.js
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. CONFIGURACIÓN
     --------------------------------------------------------- */
  const CONFIG = {
    eventName: 'Feria Pecuaria',
    // Datos de contacto tomados de solvet.com.pe
    whatsapp: '51936268930',
    phone: '+51 936 268 930',
    formTitle: 'Contáctanos',
    formText: 'Déjanos tus datos y un técnico de Solvet se comunicará contigo.',
    // (Opcional) URL que recibe los registros por POST (JSON). Siempre se guardan también en el equipo.
    formEndpoint: '',
    // Productos que flotan junto a cada animal (slug del catálogo)
    featured: {
      aves: ['biocholine-powder', 'minazel-plus'],
      cerdos: ['duplafer', 'dysguard-s'],
    },
    // Orden de las secciones del catálogo (las que no estén aquí van al final)
    categoryOrder: ['Bioseguridad', 'Programas naturales', 'Calidad de alimento', 'Nutricionales', 'Gastrointestinal',
      'Respiratorios', 'Inmunidad', 'Toxicidad', 'Salud', 'Estrés', 'Parámetros reproductivos'],
    // true: al soltar el círculo la sección se abre o vuelve al centro. false: se queda donde se suelta.
    snap: true,
    nudge: true,
    // Modo kiosco: segundos sin uso para volver al inicio (0 = desactivado)
    idleSeconds: 90,
  };

  const LINES = {
    aves: { name: 'Avicultura', short: 'aves', icon: 'assets/img/icono-aves.webp' },
    cerdos: { name: 'Porcicultura', short: 'cerdos', icon: 'assets/img/icono-cerdos.webp' },
  };
  const CAT = window.SOLVET_CATALOGO || { products: {}, species: { aves: [], cerdos: [] } };

  /* ---------------------------------------------------------
     Utilidades
     --------------------------------------------------------- */
  const VERTICAL_QUERY = '(max-width: 820px), (max-aspect-ratio: 4/5)'; // igual que en styles.css
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waLink = (msg) => `https://api.whatsapp.com/send?phone=${CONFIG.whatsapp}&text=${encodeURIComponent(msg)}`;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  };
  const ICON = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    wa: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>',
  };

  const stage = $('#stage');
  const handle = $('#handle');
  const detailEls = { aves: $('[data-detail="aves"]'), cerdos: $('[data-detail="cerdos"]') };
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mqVertical = window.matchMedia(VERTICAL_QUERY);
  let vertical = mqVertical.matches;

  $$('[data-config]').forEach((el) => { const v = CONFIG[el.dataset.config]; if (v) el.textContent = v; });
  $$('[data-phone]').forEach((a) => { a.href = `tel:${CONFIG.phone.replace(/\s/g, '')}`; });
  $$('[data-wa]').forEach((a) => { a.href = waLink(`Hola Solvet, los visité en la ${CONFIG.eventName} y quisiera más información.`); });

  /* ---------------------------------------------------------
     Catálogo por línea
     --------------------------------------------------------- */
  const uniqueSlugs = (key) => [...new Set((CAT.species[key] || []).flatMap((c) => c.items))].filter((s) => CAT.products[s]);
  const rank = (name) => { const i = CONFIG.categoryOrder.indexOf(name); return i < 0 ? 99 : i; };
  const groupsOf = (key) => (CAT.species[key] || [])
    .map((c) => ({ name: c.name, items: c.items.filter((s) => CAT.products[s]) }))
    .filter((c) => c.items.length)
    .sort((a, b) => rank(a.name) - rank(b.name));
  const groupId = (key, name) => `g-${key}-${name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const catsOf = (key, slug) => (CAT.species[key] || []).filter((c) => c.items.includes(slug)).map((c) => c.name);

  // Productos destacados que flotan junto al animal
  Object.entries(CONFIG.featured).forEach(([key, slugs]) => {
    slugs.forEach((slug, i) => {
      const img = $(`[data-pack="${key}-${i + 1}"]`);
      const p = CAT.products[slug];
      if (img && p) img.src = p.img; else if (img) img.remove();
    });
  });

  // Contadores
  const counts = {};
  Object.keys(LINES).forEach((key) => {
    counts[`${key}-products`] = uniqueSlugs(key).length;
    counts[`${key}-lines`] = (CAT.species[key] || []).length;
  });
  function countUp() {
    $$('[data-count]').forEach((el) => {
      const to = counts[el.dataset.count] || 0;
      if (reduceMotion) { el.textContent = to; return; }
      const t0 = performance.now();
      const step = (t) => {
        const k = clamp((t - t0) / 1400);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function cardHTML(key, slug, i) {
    const p = CAT.products[slug];
    return `
      <article class="card" style="--i:${Math.min(i, 8)}">
        <button class="card__open" type="button" data-product="${esc(slug)}" aria-label="Ver ficha de ${esc(p.name)}">
          <span class="card__img"><img src="${esc(p.img)}" alt="" loading="lazy"></span>
          <span class="card__name">${esc(p.name)}</span>
          <span class="card__short">${esc(p.short)}</span>
        </button>
        <button class="card__btn" type="button" data-lead data-interes="${esc(p.name)}">Cotizar</button>
      </article>`;
  }

  // Catálogo agrupado por línea de solución, con barra de categorías fija arriba
  function renderDetail(key) {
    const line = LINES[key];
    const groups = groupsOf(key);
    const chips = groups.map((g, i) => `<button class="chip${i === 0 ? ' is-active' : ''}" type="button" data-target="${groupId(key, g.name)}">${esc(g.name)} <span>${g.items.length}</span></button>`).join('');
    const sections = groups.map((g) => `
      <section class="group" id="${groupId(key, g.name)}" aria-label="${esc(g.name)}">
        <header class="group__head"><h4>${esc(g.name)}</h4><span>${g.items.length} ${g.items.length === 1 ? 'producto' : 'productos'}</span></header>
        <div class="grid">${g.items.map((s, i) => cardHTML(key, s, i)).join('')}</div>
      </section>`).join('');
    detailEls[key].innerHTML = `
      <div class="detail__inner">
        <h3 class="detail__title"><img src="${line.icon}" alt="">${line.name}</h3>
        <div class="detail__head">
          <div><p class="eyebrow">${line.name} · Catálogo</p><h3>Nuestras soluciones</h3></div>
          <button class="close" type="button" data-center>Cerrar ${ICON.x}</button>
        </div>
        <nav class="chips" aria-label="Ir a una línea de solución">${chips}</nav>
        ${sections}
      </div>`;
  }
  renderDetail('aves');
  renderDetail('cerdos');

  const setActiveChip = (el, id) => {
    $$('.chip', el).forEach((c) => {
      const on = c.dataset.target === id;
      c.classList.toggle('is-active', on);
      if (on && c.parentElement.scrollWidth > c.parentElement.clientWidth) {
        c.parentElement.scrollTo({ left: c.offsetLeft - 16, behavior: 'smooth' });
      }
    });
  };
  const chipsOffset = (el) => ($('.chips', el)?.offsetHeight || 0) + 8;

  // Clic en una categoría → desplazamiento suave hasta su sección
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    const el = chip.closest('.detail');
    const target = el && $(`#${chip.dataset.target}`, el);
    if (!target) return;
    setActiveChip(el, chip.dataset.target);
    el.dataset.lock = '1';
    el.scrollTo({ top: target.offsetTop - chipsOffset(el), behavior: reduceMotion ? 'auto' : 'smooth' });
    clearTimeout(el._unlock);
    el._unlock = setTimeout(() => { el.dataset.lock = ''; }, 700);
  });

  // Al desplazarse, se resalta la categoría que se está viendo
  Object.values(detailEls).forEach((el) => {
    el.addEventListener('scroll', () => {
      if (el.dataset.lock) return;
      const y = el.scrollTop + chipsOffset(el) + 30;
      let current = $$('.group', el)[0];
      $$('.group', el).forEach((g) => { if (g.offsetTop <= y) current = g; });
      if (current) setActiveChip(el, current.id);
    }, { passive: true });
  });

  /* ---------------------------------------------------------
     Ficha de producto
     --------------------------------------------------------- */
  const productModal = $('#product-modal');
  const leadModal = $('#lead-modal');
  const openModal = (d) => (typeof d.showModal === 'function' ? d.showModal() : d.setAttribute('open', ''));
  const closeModal = (d) => (typeof d.close === 'function' ? d.close() : d.removeAttribute('open'));

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-product]');
    if (!btn) return;
    const key = btn.closest('[data-side]').dataset.side;
    const slug = btn.dataset.product;
    const p = CAT.products[slug];
    if (!p) return;
    $('#pm-img').src = p.img;
    $('#pm-img').alt = p.name;
    $('#pm-name').textContent = p.name;
    $('#pm-tags').innerHTML = [LINES[key].name, ...catsOf(key, slug)].map((t) => `<span>${esc(t)}</span>`).join('');
    $('#pm-desc').innerHTML = p.desc.split('\n').filter(Boolean).slice(0, 6).map((t) => `<p>${esc(t)}</p>`).join('');
    $('#pm-comp').textContent = p.comp;
    $('#pm-comp-wrap').hidden = !p.comp;
    $('#pm-comp-wrap').open = false;
    $('#pm-actions').innerHTML = `
      <button class="btn btn--green" type="button" data-lead data-interes="${esc(p.name)}" data-linea="${key}">Solicitar cotización ${ICON.out}</button>
      <a class="btn btn--wa" href="${waLink(`Hola Solvet, los visité en la ${CONFIG.eventName} y quisiera información sobre ${p.name}.`)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
      <a class="pm__link" href="${esc(p.url)}" target="_blank" rel="noopener">Ver en solvet.com.pe ${ICON.out}</a>`;
    openModal(productModal);
    $('.modal__card', productModal).scrollTop = 0;
  });

  /* ---------------------------------------------------------
     Divisor arrastrable con física de resorte
     --------------------------------------------------------- */
  const S = { x: 0.5, v: 0, target: 0.5, dragging: false, dragTo: 0.5, px: 0, py: 0 };
  let G = geometry();

  function geometry() {
    const r = stage.getBoundingClientRect();
    const len = (vertical ? r.height : r.width) || 1;
    const strip = parseFloat(getComputedStyle(stage).getPropertyValue('--strip')) || 92;
    return { r, len, closed: strip / len, open: 1 - strip / len };
  }
  const stops = () => [G.closed, 0.5, G.open];

  // Elementos que se mueven. Solo se les escribe transform y opacity (lo resuelve la GPU,
  // sin recalcular ni repintar el resto de la página): clave para que sea fluido en celulares.
  const divider = $('#divider');
  const PARTS = {};
  ['aves', 'cerdos'].forEach((side) => {
    const win = $(`.layer--${side}`);
    PARTS[side] = {
      win, inner: $('.layer__in', win), wm: $('.watermark-wrap', win), intro: $('.intro', win),
      hint: $('.intro__hint', win), cta: $('.intro__cta', win), hero: $('.hero', win),
      detail: $('.detail', win), strip: $('.strip', win), shade: $('.shade', win),
    };
  });
  const setT = (el, v) => { if (el && el._t !== v) { el._t = v; el.style.transform = v; } };
  const setO = (el, v) => { const o = clamp(v).toFixed(3); if (el && el._o !== o) { el._o = o; el.style.opacity = o; } };
  const t3 = (a, b) => (vertical ? `translate3d(0,${b.toFixed(1)}px,0)` : `translate3d(${a.toFixed(1)}px,${b.toFixed(1)}px,0)`);
  let lastAria = -1;

  function render() {
    const x = S.x;
    const oa = clamp((x - 0.5) / (G.open - 0.5));
    const oc = clamp((0.5 - x) / (0.5 - G.closed));
    const W = G.r.width;
    const H = G.r.height;
    const L = G.len;
    const vw = window.innerWidth / 100;
    const vh = window.innerHeight / 100;
    const mv = (d) => (vertical ? `translate3d(0,${d.toFixed(1)}px,0)` : `translate3d(${d.toFixed(1)}px,0,0)`);

    // Divisor
    setT(divider, vertical ? `translate3d(0,${(x * H).toFixed(1)}px,0)` : `translate3d(${(x * W).toFixed(1)}px,0,0)`);

    ['aves', 'cerdos'].forEach((side) => {
      const P = PARTS[side];
      const aves = side === 'aves';
      const open = aves ? oa : oc;
      const close = aves ? oc : oa;
      const reveal = clamp((open - 0.4) / 0.6);
      const dir = aves ? -1 : 1;
      const shift = (aves ? Math.min(x, 0.5) - 0.5 : Math.max(x, 0.5) - 0.5) * L * 0.5;

      // Ventana (recorte) y contenido en sentido contrario
      const winOff = aves ? (x - 1) * L : x * L;
      setT(P.win, mv(winOff));
      setT(P.inner, mv(-winOff));

      if (vertical) {
        setT(P.wm, `translate3d(0,${shift.toFixed(1)}px,0)`);
        setT(P.intro, `translate3d(0,${shift.toFixed(1)}px,0)`);
        setO(P.intro, 1 - Math.max(close * 1.5, open * 2.6));
        setT(P.hero, `translate3d(0,${shift.toFixed(1)}px,0) scale(${(1 - close * 0.1).toFixed(4)})`);
        setO(P.hero, 1 - Math.max(close * 1.3, open * 2.4));
        setT(P.detail, `translate3d(0,${((1 - reveal) * 24).toFixed(1)}px,0)`);
        setO(P.detail, (reveal - 0.35) * 1.54);
      } else {
        setT(P.wm, `translate3d(${shift.toFixed(1)}px,0,0)`);
        setT(P.intro, `translate3d(${shift.toFixed(1)}px,0,0) scale(${(1 - open * 0.12).toFixed(4)})`);
        setO(P.intro, 1 - close * 1.5);
        setT(P.hero, `${t3(shift + open * dir * 5 * vw + S.px * 12, S.py * 8 + open * 2 * vh)} scale(${(1 - close * 0.1 + open * 0.1).toFixed(4)})`);
        setO(P.hero, 1 - close * 1.3);
        setT(P.detail, `translate3d(${((aves ? 1 - reveal : reveal - 1) * 60).toFixed(1)}px,0,0)`);
        setO(P.detail, reveal);
      }
      setO(P.hint, 1 - open * 2.5);
      setO(P.cta, reveal);
      setO(P.shade, Math.min(close, 1 - close) * 1.1);
      setO(P.strip, (close - 0.55) * 2.5);
    });

    const state = oa > 0.985 ? 'aves' : oc > 0.985 ? 'cerdos' : Math.abs(x - 0.5) < 0.004 ? 'center' : 'moving';
    if (stage.dataset.state !== state) setState(state);
    const aria = Math.round(x * 100);
    if (aria !== lastAria) { lastAria = aria; handle.setAttribute('aria-valuenow', String(aria)); }
  }

  function setState(state) {
    const prev = stage.dataset.state;
    stage.dataset.state = state;
    if (state !== 'center') stage.dataset.hover = '';
    detailEls.aves.inert = state !== 'aves';
    detailEls.cerdos.inert = state !== 'cerdos';
    $$('.intro__cta').forEach((b) => { b.tabIndex = b.closest('[data-side]').dataset.side === state ? 0 : -1; });
    handle.setAttribute('aria-valuetext', state === 'aves' ? 'Avicultura abierta' : state === 'cerdos' ? 'Porcicultura abierta' : 'Vista dividida');
    if ((state === 'aves' || state === 'cerdos') && prev !== state) {
      // Al abrir: catálogo desde el inicio y tarjetas entrando en cascada
      detailEls[state].scrollTop = 0;
      const cards = $$('.group:first-of-type .card', detailEls[state]);
      cards.forEach((c) => c.classList.remove('is-in'));
      void detailEls[state].offsetWidth;
      cards.forEach((c) => c.classList.add('is-in'));
    }
    if (state === 'center') Object.values(detailEls).forEach((el) => { el.scrollTop = 0; const first = $('.group', el); if (first) setActiveChip(el, first.id); });
  }

  let raf = 0;
  let last = 0;
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    const dt = clamp((now - last) / 1000, 0.001, 0.034);
    last = now;
    if (S.dragging) {
      const prev = S.x;
      S.x += (S.dragTo - S.x) * (1 - Math.exp(-dt * 30));
      S.v = (S.x - prev) / dt;
    } else {
      const k = 110;
      const c = 2 * Math.sqrt(k) * 0.82; // un pequeño rebote al llegar
      S.v += (k * (S.target - S.x) - c * S.v) * dt;
      S.x += S.v * dt;
      if (Math.abs(S.target - S.x) < 0.0003 && Math.abs(S.v) < 0.002) {
        S.x = S.target; S.v = 0; render(); raf = 0; return;
      }
    }
    render();
    raf = requestAnimationFrame(tick);
  }
  function goTo(t) { S.target = clamp(t, G.closed, G.open); kick(); }

  const pointerPos = (e) => (vertical ? (e.clientY - G.r.top) : (e.clientX - G.r.left)) / G.len;
  const nearestStop = (v) => stops().reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));

  function settle(vel, from) {
    if (!CONFIG.snap) { goTo(S.x); return; }
    const list = stops();
    const proj = S.x + clamp(vel, -4, 4) * 0.16;
    let target = from;
    const i0 = list.indexOf(from);
    if (proj > from) {
      for (let i = i0 + 1; i < list.length; i++) if (proj > list[i - 1] + (list[i] - list[i - 1]) * 0.28) target = list[i];
    } else {
      for (let i = i0 - 1; i >= 0; i--) if (proj < list[i + 1] - (list[i + 1] - list[i]) * 0.28) target = list[i];
    }
    goTo(target);
  }

  let drag = null;
  let suppressClick = false;

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    G = geometry();
    handle.setPointerCapture(e.pointerId);
    const p = pointerPos(e);
    drag = { id: e.pointerId, offset: p - S.x, start: p, from: nearestStop(S.x), moved: false, hist: [{ p, t: e.timeStamp }] };
    S.dragging = true;
    S.dragTo = S.x;
    stage.classList.add('is-dragging');
    touched();
    kick();
  });
  handle.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const p = pointerPos(e);
    if (Math.abs(p - drag.start) * G.len > 5) drag.moved = true;
    let x = p - drag.offset;
    if (x < G.closed) x = G.closed - (G.closed - x) * 0.2;
    if (x > G.open) x = G.open + (x - G.open) * 0.2;
    S.dragTo = clamp(x);
    drag.hist.push({ p, t: e.timeStamp });
    if (drag.hist.length > 6) drag.hist.shift();
    kick();
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const h = drag.hist;
    const dt = (h[h.length - 1].t - h[0].t) / 1000;
    const vel = dt > 0.005 ? (h[h.length - 1].p - h[0].p) / dt : 0;
    S.dragging = false;
    S.v = clamp(vel, -3, 3);
    stage.classList.remove('is-dragging');
    if (!drag.moved) goTo(0.5);
    else {
      settle(vel, drag.from);
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 60);
    }
    drag = null;
  }
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);

  handle.addEventListener('keydown', (e) => {
    const list = stops();
    const i = list.indexOf(nearestStop(S.target));
    const fwd = vertical ? 'ArrowDown' : 'ArrowRight';
    const back = vertical ? 'ArrowUp' : 'ArrowLeft';
    let t = null;
    if (e.key === fwd) t = list[Math.min(i + 1, 2)];
    else if (e.key === back) t = list[Math.max(i - 1, 0)];
    else if (e.key === 'Home') t = list[0];
    else if (e.key === 'End') t = list[2];
    else if (e.key === 'Enter' || e.key === ' ') t = 0.5;
    if (t !== null) { e.preventDefault(); touched(); goTo(t); }
  });

  // Clic en una mitad → se abre esa línea con el mismo movimiento del divisor
  stage.addEventListener('click', (e) => {
    if (suppressClick) return;
    if (e.target.closest('[data-center]')) { touched(); goTo(0.5); return; }
    if (stage.dataset.state !== 'center') return;
    if (e.target.closest('button, a, input, select, .detail, .handle')) return;
    G = geometry();
    touched();
    goTo(pointerPos(e) < S.x ? G.open : G.closed);
  });

  // Énfasis por color al pasar el cursor + leve paralaje
  let parallaxQueued = false;
  if (canHover) {
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || S.dragging) return;
      const side = pointerPos(e) < S.x ? 'aves' : 'cerdos';
      if (stage.dataset.state === 'center') stage.dataset.hover = e.target.closest('.handle') ? '' : side;
      S.px = (e.clientX / window.innerWidth) * 2 - 1;
      S.py = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf && !parallaxQueued) { parallaxQueued = true; requestAnimationFrame(() => { parallaxQueued = false; render(); }); }
    });
    stage.addEventListener('pointerleave', () => { stage.dataset.hover = ''; });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]') && stage.dataset.state !== 'center') goTo(0.5);
  });

  window.addEventListener('resize', () => {
    const state = stage.dataset.state;
    vertical = mqVertical.matches;
    G = geometry();
    if (state === 'aves') S.x = S.target = G.open;
    else if (state === 'cerdos') S.x = S.target = G.closed;
    render();
  });

  let nudgeTimers = [];
  function touched() {
    stage.classList.add('is-touched');
    nudgeTimers.forEach(clearTimeout);
    nudgeTimers = [];
  }
  function nudge() {
    if (!CONFIG.nudge || reduceMotion) return;
    stage.classList.remove('is-touched');
    const seq = [[1800, 0.53], [2500, 0.47], [3200, 0.5]];
    nudgeTimers = seq.map(([t, v]) => setTimeout(() => { if (['center', 'moving'].includes(stage.dataset.state)) goTo(v); }, t));
  }

  /* ---------------------------------------------------------
     Formulario de contacto
     --------------------------------------------------------- */
  const form = $('#lead-form');
  const formErr = $('#lead-error');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lead]');
    if (!btn) return;
    const key = btn.dataset.linea || btn.closest('[data-side]')?.dataset.side || (['aves', 'cerdos'].includes(stage.dataset.state) ? stage.dataset.state : '');
    if (productModal.open) closeModal(productModal);
    form.reset();
    formErr.textContent = '';
    $$('.field', form).forEach((f) => f.classList.remove('invalid'));
    form.especie.value = key ? LINES[key].name : 'Avicultura';
    form.interes.value = btn.dataset.interes || '';
    $('#lead-form-view').hidden = false;
    $('#lead-thanks-view').hidden = true;
    openModal(leadModal);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formErr.textContent = '';
    let ok = true;
    ['nombre', 'celular'].forEach((n) => {
      const valid = form[n].checkValidity() && form[n].value.trim() !== '';
      form[n].closest('.field').classList.toggle('invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { formErr.textContent = 'Por favor completa tu nombre y un número de celular válido.'; return; }
    if (!form.acepto.checked) { formErr.textContent = 'Necesitamos tu autorización para contactarte.'; return; }

    const lead = Object.fromEntries(new FormData(form).entries());
    lead.acepto = 'sí';
    lead.fecha = new Date().toLocaleString('es-PE');
    lead.evento = CONFIG.eventName;
    const leads = store.get('solvet_leads', []);
    leads.push(lead);
    store.set('solvet_leads', leads);
    if (CONFIG.formEndpoint) {
      try { await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) }); } catch { /* queda guardado en el equipo */ }
    }
    $('#lead-form-view').hidden = true;
    $('#lead-thanks-view').hidden = false;
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { const d = e.target.closest('dialog'); if (d) closeModal(d); }
  });
  [productModal, leadModal].forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) closeModal(d); }));

  // Exportar registros a CSV: Ctrl + Shift + E, o abrir la página con #exportar
  function exportLeads() {
    const leads = store.get('solvet_leads', []);
    if (!leads.length) { alert('Aún no hay registros guardados en este equipo.'); return; }
    const cols = ['fecha', 'evento', 'nombre', 'celular', 'empresa', 'ciudad', 'especie', 'interes', 'acepto'];
    const csv = [cols.join(';')].concat(leads.map((l) => cols.map((c) => `"${String(l[c] ?? '').replace(/"/g, '""')}"`).join(';'))).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `registros-solvet-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  document.addEventListener('keydown', (e) => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); exportLeads(); } });
  if (location.hash === '#exportar') { exportLeads(); history.replaceState(null, '', location.pathname); }

  /* ---------------------------------------------------------
     Modo kiosco
     --------------------------------------------------------- */
  if (CONFIG.idleSeconds > 0) {
    let timer;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        $$('dialog[open]').forEach(closeModal);
        if (stage.dataset.state !== 'center') goTo(0.5);
        nudge();
      }, CONFIG.idleSeconds * 1000);
    };
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => document.addEventListener(ev, reset, { passive: true }));
    reset();
  }

  /* ---------------------------------------------------------
     Inicio
     --------------------------------------------------------- */
  setState('center');
  render();
  countUp();
  nudge();
})();

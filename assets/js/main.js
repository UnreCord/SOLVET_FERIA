/* =========================================================
   SOLVET · Feria Pecuaria
   ---------------------------------------------------------
   Contenido editable: CONFIG y SPECIES (abajo).
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. CONFIGURACIÓN GENERAL
     --------------------------------------------------------- */
  const CONFIG = {
    eventName: 'Feria Pecuaria',
    // WhatsApp con código de país, sin "+" ni espacios (ej. '51987654321'). Vacío = sin botón de WhatsApp.
    whatsapp: '',
    // (Opcional) URL que recibe los registros por POST (JSON). Los registros siempre se guardan también en el equipo.
    formEndpoint: '',
    formTitle: 'Hablemos de tu granja',
    formText: 'Déjanos tus datos y un asesor técnico de SOLVET se comunicará contigo.',
    // true: al soltar el círculo, la sección se abre o vuelve al centro con suavidad.
    // false: el círculo se queda exactamente donde se suelta.
    snap: true,
    // Pequeño movimiento del círculo al inicio para invitar a deslizarlo.
    nudge: true,
    // Modo kiosco: segundos sin uso para volver a la vista inicial. 0 = desactivado.
    idleSeconds: 90,
  };

  /* ---------------------------------------------------------
     2. CONTENIDO POR ESPECIE
     --------------------------------------------------------- */
  const SPECIES = {
    aves: {
      name: 'Aves',
      num: '01',
      lead: 'Salud, bioseguridad y <em>rendimiento</em> para cada etapa de tu producción avícola.',
      segments: ['Pollos de engorde', 'Gallinas ponedoras', 'Reproductoras'],
      options: [
        { title: 'Antiinfecciosos', short: 'Control de procesos bacterianos respiratorios y entéricos.',
          text: 'Soluciones de amplio espectro para el tratamiento y control de procesos bacterianos, administradas en agua de bebida o en el alimento.',
          bullets: ['Enfermedades respiratorias', 'Enteritis y procesos digestivos', 'Tratamiento en agua de bebida', 'Uso bajo prescripción veterinaria'] },
        { title: 'Vitaminas y electrolitos', short: 'Soporte en estrés calórico, vacunación y transporte.',
          text: 'Suplementos que ayudan a mantener el consumo, la hidratación y la respuesta inmune en los momentos de mayor exigencia.',
          bullets: ['Estrés calórico', 'Periodos de vacunación', 'Recuperación post tratamiento', 'Consumo de agua y alimento'] },
        { title: 'Anticoccidiales y antiparasitarios', short: 'Control de coccidiosis y parásitos internos y externos.',
          text: 'Programas de prevención y control que protegen la integridad intestinal y el desempeño productivo del lote.',
          bullets: ['Prevención de coccidiosis', 'Parásitos internos', 'Ácaros y piojos', 'Rotación de principios activos'] },
        { title: 'Bioseguridad', short: 'Desinfección de galpones, agua, equipos y vehículos.',
          text: 'Desinfectantes y protocolos para cortar el ciclo de las enfermedades antes de que lleguen a tus aves.',
          bullets: ['Limpieza entre campañas', 'Tratamiento del agua', 'Pediluvios y rodaluvios', 'Incubadoras y equipos'] },
        { title: 'Salud intestinal', short: 'Aditivos para mejor conversión y uniformidad del lote.',
          text: 'Un intestino sano es la base de la productividad: mejora la absorción de nutrientes y la uniformidad del lote.',
          bullets: ['Probióticos y prebióticos', 'Acidificantes', 'Integridad intestinal', 'Conversión alimenticia'] },
        { title: 'Asesoría técnica', short: 'Acompañamiento de nuestros médicos veterinarios en campo.',
          text: 'Nuestro equipo técnico te acompaña para diseñar y ajustar el programa sanitario de tu granja.',
          bullets: ['Visitas técnicas', 'Programas sanitarios', 'Diagnóstico y seguimiento', 'Capacitación al personal'] },
      ],
    },
    cerdos: {
      name: 'Cerdos',
      num: '02',
      lead: 'Productividad y sanidad para tu granja porcina, <em>desde la maternidad</em> hasta el engorde.',
      segments: ['Reproductoras', 'Lechones y recría', 'Engorde'],
      options: [
        { title: 'Antiinfecciosos', short: 'Tratamiento de cuadros respiratorios y digestivos.',
          text: 'Alternativas inyectables y orales para controlar los principales procesos bacterianos en cada etapa productiva.',
          bullets: ['Complejo respiratorio porcino', 'Diarreas en lechones y recría', 'Inyectables y orales', 'Uso bajo prescripción veterinaria'] },
        { title: 'Hierro, vitaminas y minerales', short: 'Un buen inicio para lechones y soporte reproductivo.',
          text: 'Prevén la anemia en lechones y acompaña a tus reproductoras durante la gestación y la lactancia.',
          bullets: ['Anemia en lechones', 'Gestación y lactancia', 'Estrés de destete', 'Recuperación post tratamiento'] },
        { title: 'Antiparasitarios', short: 'Control de parásitos internos y externos.',
          text: 'Programas antiparasitarios para reproductoras, lechones y engorde que protegen la ganancia de peso.',
          bullets: ['Parásitos gastrointestinales', 'Sarna y piojos', 'Programas por etapa', 'Ganancia de peso'] },
        { title: 'Bioseguridad', short: 'Desinfección de granjas, maternidades y transporte.',
          text: 'Protocolos de limpieza y desinfección para proteger cada área de tu granja y el transporte de animales.',
          bullets: ['Corrales y maternidades', 'Vacío sanitario', 'Pediluvios y rodaluvios', 'Tratamiento del agua'] },
        { title: 'Salud intestinal', short: 'Aditivos para un destete sin complicaciones.',
          text: 'Apoya la transición del destete y mejora el aprovechamiento del alimento en todas las etapas.',
          bullets: ['Acidificantes para el destete', 'Probióticos y prebióticos', 'Integridad intestinal', 'Conversión alimenticia'] },
        { title: 'Asesoría técnica', short: 'Acompañamiento de nuestros médicos veterinarios en campo.',
          text: 'Nuestro equipo técnico te acompaña para diseñar y ajustar el programa sanitario de tu granja.',
          bullets: ['Visitas técnicas', 'Programas sanitarios', 'Diagnóstico y seguimiento', 'Capacitación al personal'] },
      ],
    },
  };

  /* ---------------------------------------------------------
     Utilidades
     --------------------------------------------------------- */
  const VERTICAL_QUERY = '(max-width: 820px), (max-aspect-ratio: 4/5)'; // igual que en styles.css
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  };
  const ICON = {
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M14 7l5 5-5 5"/></svg>',
    wa: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>',
  };

  const stage = $('#stage');
  const handle = $('#handle');
  const detailEls = { aves: $('[data-detail="aves"]'), cerdos: $('[data-detail="cerdos"]') };
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mqVertical = window.matchMedia(VERTICAL_QUERY);
  let vertical = mqVertical.matches;

  $$('[data-config]').forEach((el) => { const v = CONFIG[el.dataset.config]; if (v) el.textContent = v; });

  /* ---------------------------------------------------------
     Detalle de cada especie
     --------------------------------------------------------- */
  function renderDetail(key) {
    const s = SPECIES[key];
    const items = s.options.map((op, i) => `
      <li class="sol">
        <button class="sol__head" type="button" aria-expanded="false" aria-controls="sol-${key}-${i}">
          <span class="sol__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="sol__text"><span class="sol__title">${esc(op.title)}</span><span class="sol__short">${esc(op.short)}</span></span>
          <span class="sol__ico">${ICON.plus}</span>
        </button>
        <div class="sol__body" id="sol-${key}-${i}"><div><div class="sol__content">
          <p>${esc(op.text)}</p>
          <ul>${op.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <button class="link" type="button" data-lead data-interes="${esc(op.title)}">Solicitar información ${ICON.arrow}</button>
        </div></div></div>
      </li>`).join('');

    const wa = CONFIG.whatsapp
      ? `<a class="wa" href="${waLink(`Hola SOLVET, los visité en la ${CONFIG.eventName} y quiero información para ${s.name.toLowerCase()}.`)}" target="_blank" rel="noopener">${ICON.wa} Escríbenos por WhatsApp</a>`
      : '';

    detailEls[key].innerHTML = `
      <div class="detail__inner">
        <div class="detail__top">
          <p class="overline"><span class="overline__num">${s.num}</span>Soluciones</p>
          <button class="close" type="button" data-center><span>Cerrar</span><span class="close__ico">${ICON.x}</span></button>
        </div>
        <h3 class="detail__title">${esc(s.name)}</h3>
        <p class="detail__lead">${s.lead}</p>
        <ul class="segments">${s.segments.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <ol class="solutions">${items}</ol>
        <div class="detail__cta">
          <button class="btn btn--dark" type="button" data-lead>Solicitar asesoría ${ICON.arrow}</button>
          ${wa}
        </div>
      </div>`;
  }
  renderDetail('aves');
  renderDetail('cerdos');

  // Acordeón de soluciones (una abierta a la vez)
  document.addEventListener('click', (e) => {
    const head = e.target.closest('.sol__head');
    if (!head) return;
    const li = head.parentElement;
    const open = !li.classList.contains('is-open');
    $$('.sol.is-open', li.parentElement).forEach((o) => { o.classList.remove('is-open'); $('.sol__head', o).setAttribute('aria-expanded', 'false'); });
    li.classList.toggle('is-open', open);
    head.setAttribute('aria-expanded', String(open));
  });
  const collapseAll = () => $$('.sol.is-open').forEach((o) => { o.classList.remove('is-open'); $('.sol__head', o).setAttribute('aria-expanded', 'false'); });

  /* ---------------------------------------------------------
     Divisor arrastrable con física de resorte
     --------------------------------------------------------- */
  const S = { x: 0.5, v: 0, target: 0.5, dragging: false, dragTo: 0.5 };
  let G = geometry();

  function geometry() {
    const r = stage.getBoundingClientRect();
    const len = (vertical ? r.height : r.width) || 1;
    const strip = parseFloat(getComputedStyle(stage).getPropertyValue('--strip')) || 88;
    return { r, len, closed: strip / len, open: 1 - strip / len };
  }
  const stops = () => [G.closed, 0.5, G.open];

  function render() {
    const x = S.x;
    const oa = clamp((x - 0.5) / (G.open - 0.5));
    const oc = clamp((0.5 - x) / (0.5 - G.closed));
    const st = stage.style;
    st.setProperty('--s', x.toFixed(4));
    st.setProperty('--oa', oa.toFixed(3));
    st.setProperty('--oc', oc.toFixed(3));
    st.setProperty('--da', clamp((oa - 0.42) / 0.58).toFixed(3));
    st.setProperty('--dc', clamp((oc - 0.42) / 0.58).toFixed(3));
    st.setProperty('--shift-a', `${((Math.min(x, 0.5) - 0.5) * G.len * 0.5).toFixed(1)}px`);
    st.setProperty('--shift-c', `${((Math.max(x, 0.5) - 0.5) * G.len * 0.5).toFixed(1)}px`);

    const state = oa > 0.985 ? 'aves' : oc > 0.985 ? 'cerdos' : Math.abs(x - 0.5) < 0.004 ? 'center' : 'moving';
    if (stage.dataset.state !== state) setState(state);
    handle.setAttribute('aria-valuenow', String(Math.round(x * 100)));
  }

  function setState(state) {
    stage.dataset.state = state;
    if (state !== 'center') stage.dataset.hover = '';
    detailEls.aves.inert = state !== 'aves';
    detailEls.cerdos.inert = state !== 'cerdos';
    $$('.intro__cta').forEach((btn) => { btn.tabIndex = btn.closest('[data-side]').dataset.side === state ? 0 : -1; });
    handle.setAttribute('aria-valuetext', state === 'aves' ? 'Aves abierto' : state === 'cerdos' ? 'Cerdos abierto' : 'Vista dividida');
    if (state === 'aves' || state === 'cerdos') detailEls[state].scrollTop = 0;
    if (state === 'center') collapseAll();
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
      const k = 90;                 // rigidez
      const c = 2 * Math.sqrt(k);   // amortiguación crítica: sin rebotes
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
    if (x < G.closed) x = G.closed - (G.closed - x) * 0.2;   // resistencia elástica en los extremos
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
    if (!drag.moved) {
      if (stage.dataset.state !== 'center') goTo(0.5);
      else goTo(0.5);
    } else {
      settle(vel, drag.from);
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 60);
    }
    drag = null;
  }
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);

  // Teclado sobre el círculo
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

  // Clic en una sección (vista dividida) → se abre esa sección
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
  if (canHover) {
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || S.dragging) return;
      const side = pointerPos(e) < S.x ? 'aves' : 'cerdos';
      const onHandle = e.target.closest('.handle');
      if (stage.dataset.state === 'center') stage.dataset.hover = onHandle ? '' : side;
      stage.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      stage.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    });
    stage.addEventListener('pointerleave', () => { stage.dataset.hover = ''; });
  }

  // Escape → volver a la vista dividida
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]') && stage.dataset.state !== 'center') goTo(0.5);
  });

  // Ajuste al cambiar el tamaño u orientación de la pantalla
  function onResize() {
    const state = stage.dataset.state;
    vertical = mqVertical.matches;
    G = geometry();
    if (state === 'aves') S.x = S.target = G.open;
    else if (state === 'cerdos') S.x = S.target = G.closed;
    render();
  }
  window.addEventListener('resize', onResize);

  // Invitación inicial a deslizar
  let nudgeTimers = [];
  function touched() {
    stage.classList.add('is-touched');
    nudgeTimers.forEach(clearTimeout);
    nudgeTimers = [];
  }
  function nudge() {
    if (!CONFIG.nudge || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stage.classList.remove('is-touched');
    const seq = [[1600, 0.525], [2300, 0.475], [3000, 0.5]];
    nudgeTimers = seq.map(([t, v]) => setTimeout(() => { if (stage.dataset.state === 'center' || stage.dataset.state === 'moving') goTo(v); }, t));
  }

  /* ---------------------------------------------------------
     Formulario de contacto
     --------------------------------------------------------- */
  const leadModal = $('#lead-modal');
  const form = $('#lead-form');
  const formErr = $('#lead-error');
  const openModal = (d) => (typeof d.showModal === 'function' ? d.showModal() : d.setAttribute('open', ''));
  const closeModal = (d) => (typeof d.close === 'function' ? d.close() : d.removeAttribute('open'));

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lead]');
    if (!btn) return;
    const layer = btn.closest('[data-side]');
    form.reset();
    formErr.textContent = '';
    $$('.field', form).forEach((f) => f.classList.remove('invalid'));
    form.especie.value = layer ? SPECIES[layer.dataset.side].name : 'Aves';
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
  leadModal.addEventListener('click', (e) => { if (e.target === leadModal) closeModal(leadModal); });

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
  nudge();
})();

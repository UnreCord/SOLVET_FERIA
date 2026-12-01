/* =========================================================
   SOLVET · Landing Feria Pecuaria
   ---------------------------------------------------------
   Todo el contenido editable está en CONFIG y SPECIES.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. CONFIGURACIÓN GENERAL (editar aquí)
     --------------------------------------------------------- */
  const CONFIG = {
    eventName: 'Feria Pecuaria',
    // Número de WhatsApp con código de país y sin "+" ni espacios, ej. '51987654321'.
    // Si se deja vacío, los botones de WhatsApp no se muestran.
    whatsapp: '',
    // (Opcional) URL que recibe los registros por POST (JSON). Ej.: un Google Apps Script o Formspree.
    // Aunque esté vacío, los registros SIEMPRE se guardan en el equipo (ver README: exportar CSV).
    formEndpoint: '',
    formTitle: 'Déjanos tus datos',
    formText: 'Un asesor técnico de SOLVET se comunicará contigo.',
    // Modo kiosco: si nadie toca la pantalla durante estos segundos, vuelve al inicio. 0 = desactivado.
    idleSeconds: 90,
    ticker: ['Feria Pecuaria', 'Salud animal', 'Aves', 'Cerdos', 'Asesoría técnica en el stand', 'Bioseguridad', 'Nutrición y rendimiento', 'SOLVET'],
  };

  /* ---------------------------------------------------------
     2. ÍCONOS
     --------------------------------------------------------- */
  const ICON = {
    capsule: '<svg viewBox="0 0 24 24"><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="m9.5 9.5 5 5"/></svg>',
    drop: '<svg viewBox="0 0 24 24"><path d="M12 2.8s6.2 6.6 6.2 11.2a6.2 6.2 0 0 1-12.4 0C5.8 9.4 12 2.8 12 2.8z"/><path d="M12 11v6M9 14h6"/></svg>',
    bug: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="14" rx="4.2" ry="5.6"/><path d="M12 8.4v11.2M7.8 11 4.5 9.5M7.8 14.5H4M8 17.8 5.2 20.2M16.2 11l3.3-1.5M16.2 14.5H20M16 17.8l2.8 2.4M10.2 8.8 8.6 5.6M13.8 8.8l1.6-3.2"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 2.8 4.8 5.6v5.6c0 4.6 3 8.4 7.2 10 4.2-1.6 7.2-5.4 7.2-10V5.6z"/><path d="m8.8 12 2.2 2.2 4.4-4.6"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path d="M5 19.5C5 11 10 5.5 19.5 4.5 18.8 13.8 13.6 19.3 5 19.5z"/><path d="M5 19.5 13.5 11"/></svg>',
    steth: '<svg viewBox="0 0 24 24"><path d="M5.5 3H4v6a5 5 0 0 0 10 0V3h-1.5"/><path d="M9 14v1.5a5.5 5.5 0 0 0 11 0V13"/><circle cx="20" cy="11" r="2"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    wa: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.6 5.7 5 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>',
  };

  /* ---------------------------------------------------------
     3. CONTENIDO POR ESPECIE (editar aquí)
     --------------------------------------------------------- */
  const SPECIES = {
    aves: {
      name: 'Aves',
      eyebrow: 'Línea avícola',
      title: 'AVES',
      lead: 'Salud, bioseguridad y rendimiento para cada etapa de tu producción avícola.',
      segments: ['Pollos de engorde', 'Gallinas ponedoras', 'Reproductoras'],
      img: { front: 'assets/img/gallina-huevo.webp', back: 'assets/img/gallina-perfil.webp' },
      particles: 'feather',
      sticker: '¡Visítanos<br>en el stand!',
      other: 'cerdos',
      options: [
        { icon: 'capsule', title: 'Antiinfecciosos', short: 'Control de enfermedades bacterianas respiratorias y entéricas.',
          text: 'Soluciones de amplio espectro para el tratamiento y control de procesos bacterianos en aves, administradas en agua de bebida o en el alimento.',
          bullets: ['Enfermedades respiratorias', 'Enteritis y procesos digestivos', 'Tratamiento en agua de bebida', 'Uso bajo prescripción veterinaria'] },
        { icon: 'drop', title: 'Vitaminas y electrolitos', short: 'Soporte en estrés calórico, vacunación y transporte.',
          text: 'Suplementos que ayudan a tus aves a mantener el consumo, la hidratación y la respuesta inmune en los momentos de mayor exigencia.',
          bullets: ['Golpe de calor y estrés calórico', 'Periodos de vacunación', 'Recuperación tras tratamientos', 'Mejor consumo de agua y alimento'] },
        { icon: 'bug', title: 'Anticoccidiales y antiparasitarios', short: 'Control de coccidiosis y parásitos internos y externos.',
          text: 'Programas de prevención y control para proteger la integridad intestinal y el desempeño productivo del lote.',
          bullets: ['Prevención de coccidiosis', 'Parásitos internos', 'Ácaros y piojos', 'Rotación de principios activos'] },
        { icon: 'shield', title: 'Bioseguridad', short: 'Desinfección de galpones, agua, equipos y vehículos.',
          text: 'Desinfectantes y protocolos para cortar el ciclo de las enfermedades antes de que lleguen a tus aves.',
          bullets: ['Limpieza entre campañas', 'Tratamiento del agua', 'Pediluvios y rodaluvios', 'Incubadoras y equipos'] },
        { icon: 'leaf', title: 'Salud intestinal', short: 'Aditivos para mejor conversión y uniformidad del lote.',
          text: 'Un intestino sano es la base de la productividad: mejora la absorción de nutrientes y la uniformidad de tu lote.',
          bullets: ['Probióticos y prebióticos', 'Acidificantes', 'Integridad intestinal', 'Mejor conversión alimenticia'] },
        { icon: 'steth', title: 'Asesoría técnica', short: 'Acompañamiento de nuestros médicos veterinarios en tu granja.',
          text: 'Nuestro equipo técnico te acompaña en campo para diseñar y ajustar el programa sanitario de tu granja.',
          bullets: ['Visitas técnicas a granja', 'Programas sanitarios', 'Diagnóstico y seguimiento', 'Capacitación a tu personal'] },
      ],
    },
    cerdos: {
      name: 'Cerdos',
      eyebrow: 'Línea porcina',
      title: 'CERDOS',
      lead: 'Productividad y sanidad para tu granja porcina, desde la maternidad hasta el engorde.',
      segments: ['Reproductoras', 'Lechones y recría', 'Engorde'],
      img: { front: 'assets/img/cerdo-echado.webp', back: 'assets/img/cerdo-parado.webp' },
      particles: 'bubble',
      sticker: '¡Visítanos<br>en el stand!',
      other: 'aves',
      options: [
        { icon: 'capsule', title: 'Antiinfecciosos', short: 'Tratamiento de cuadros respiratorios y digestivos.',
          text: 'Alternativas inyectables y orales para controlar los principales procesos bacterianos en cada etapa productiva.',
          bullets: ['Complejo respiratorio porcino', 'Diarreas en lechones y recría', 'Inyectables y orales', 'Uso bajo prescripción veterinaria'] },
        { icon: 'drop', title: 'Hierro, vitaminas y minerales', short: 'Arranque fuerte para lechones y soporte reproductivo.',
          text: 'Un buen inicio define el resultado final: prevén la anemia y apoya a tus reproductoras en gestación y lactancia.',
          bullets: ['Prevención de anemia en lechones', 'Gestación y lactancia', 'Estrés de destete y traslado', 'Recuperación post tratamiento'] },
        { icon: 'bug', title: 'Antiparasitarios', short: 'Control de parásitos internos y externos.',
          text: 'Programas antiparasitarios para reproductoras, lechones y engorde que protegen la ganancia de peso.',
          bullets: ['Parásitos gastrointestinales', 'Sarna y piojos', 'Programas por etapa', 'Mejor ganancia de peso'] },
        { icon: 'shield', title: 'Bioseguridad', short: 'Desinfectantes para granjas, maternidades y transporte.',
          text: 'Protocolos de limpieza y desinfección para proteger cada área de tu granja y el transporte de animales.',
          bullets: ['Corrales y maternidades', 'Vacío sanitario entre lotes', 'Pediluvios y rodaluvios', 'Tratamiento del agua'] },
        { icon: 'leaf', title: 'Salud intestinal', short: 'Aditivos para un destete sin complicaciones.',
          text: 'Apoya la transición del destete y mejora el aprovechamiento del alimento en todas las etapas.',
          bullets: ['Acidificantes para el destete', 'Probióticos y prebióticos', 'Integridad intestinal', 'Mejor conversión alimenticia'] },
        { icon: 'steth', title: 'Asesoría técnica', short: 'Acompañamiento de nuestros médicos veterinarios en tu granja.',
          text: 'Nuestro equipo técnico te acompaña en campo para diseñar y ajustar el programa sanitario de tu granja.',
          bullets: ['Visitas técnicas a granja', 'Programas sanitarios', 'Diagnóstico y seguimiento', 'Capacitación a tu personal'] },
      ],
    },
  };

  /* ---------------------------------------------------------
     Utilidades
     --------------------------------------------------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  };

  const track = $('#track');
  const home = $('#view-home');
  const views = { aves: $('#view-aves'), home, cerdos: $('#view-cerdos') };
  const slideMs = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--slide-ms')) || 1050;

  /* ---------------------------------------------------------
     Textos de configuración y cinta
     --------------------------------------------------------- */
  $$('[data-config]').forEach((el) => { const v = CONFIG[el.dataset.config]; if (v) el.textContent = v; });

  function tickerHTML() {
    const items = CONFIG.ticker.map((t) => `<span class="ticker__item">${esc(t)}<img src="assets/img/emblema-solvet.svg" alt=""></span>`).join('');
    return items + items + items + items; // duplicado para un bucle continuo
  }

  /* ---------------------------------------------------------
     Partículas (plumas para aves, burbujas y cruces para cerdos)
     --------------------------------------------------------- */
  const FEATHER = '<svg viewBox="0 0 24 56"><path fill="currentColor" d="M12 1c7 9 9 22 3 35l-3 9-3-9C3 23 5 10 12 1z"/><path d="M12 6v48" stroke="rgba(150,95,0,.35)" stroke-width="1.2"/></svg>';
  const CROSS = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>';

  function fillParticles(el, type, n) {
    if (reduceMotion || !el) return;
    let html = '';
    for (let i = 0; i < n; i++) {
      const style = `--x:${rand(-5, 100).toFixed(1)}%;--d:${rand(9, 18).toFixed(1)}s;--delay:${(-rand(0, 18)).toFixed(1)}s;--dx:${rand(-80, 80).toFixed(0)}px;--r:${rand(-260, 260).toFixed(0)}deg;`;
      if (type === 'feather') {
        html += `<span class="p p--feather" style="${style}--w:${rand(14, 30).toFixed(0)}px">${FEATHER}</span>`;
      } else if (i % 3 === 0) {
        html += `<span class="p p--cross" style="${style}--w:${rand(12, 22).toFixed(0)}px">${CROSS}</span>`;
      } else {
        html += `<span class="p p--bubble" style="${style}--w:${rand(10, 34).toFixed(0)}px"></span>`;
      }
    }
    el.innerHTML = html;
  }

  /* ---------------------------------------------------------
     Construcción de las páginas por especie
     --------------------------------------------------------- */
  function renderSpecies(key) {
    const s = SPECIES[key];
    const o = SPECIES[s.other];
    const el = views[key];
    const cards = s.options.map((op, i) => `
      <button class="card" type="button" data-option="${i}" style="--i:${i}">
        <span class="card__num" aria-hidden="true">0${i + 1}</span>
        <span class="card__icon" aria-hidden="true">${ICON[op.icon] || ''}</span>
        <span class="card__title">${esc(op.title)}</span>
        <span class="card__desc">${esc(op.short)}</span>
        <span class="card__more"><span>Ver detalle</span>${ICON.plus}</span>
      </button>`).join('');

    const wa = CONFIG.whatsapp
      ? `<a class="btn btn--wa" href="${waLink(`Hola SOLVET, los visité en la ${CONFIG.eventName} y quiero información para ${s.name.toLowerCase()}.`)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>`
      : '';

    el.innerHTML = `
      <div class="sp">
        <header class="sp-bar">
          <button class="sp-btn sp-btn--back" type="button" data-go="home" aria-label="Volver al inicio">${ICON.arrowL}<span>Inicio</span></button>
          <img class="logo-pill" src="assets/img/logo-solvet.svg" alt="SOLVET" width="576" height="108">
          <button class="sp-btn sp-btn--switch" type="button" data-go="${s.other}" aria-label="Ver ${o.name}">
            ${key === 'cerdos' ? `${ICON.arrowL}<span>Ver ${o.name}</span><span class="thumb"><img src="${o.img.front}" alt=""></span>` : `<span class="thumb"><img src="${o.img.back}" alt=""></span><span>Ver ${o.name}</span>${ICON.arrowR}`}
          </button>
        </header>

        <div class="sp-main">
          <div class="sp-hero">
            <span class="eyebrow reveal reveal--side" style="--i:0">${esc(s.eyebrow)}</span>
            <h2 class="sp-title reveal reveal--side" style="--i:1">${esc(s.title)}</h2>
            <p class="sp-lead reveal reveal--side" style="--i:2">${esc(s.lead)}</p>
            <ul class="chips reveal reveal--side" style="--i:3">${s.segments.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
            <div class="sp-actions reveal" style="--i:4">
              <button class="btn btn--primary" type="button" data-lead>${ICON.user} Quiero que me contacten</button>
              ${wa}
            </div>
            <div class="sp-stage" aria-hidden="true">
              <span class="stage-disc"><span class="rays"></span></span>
              <span class="particles" data-particles="${s.particles}" data-count="12"></span>
              <span class="stage-animals">
                <img class="animal animal--back" src="${s.img.back}" alt="">
                <img class="animal animal--front" src="${s.img.front}" alt="">
              </span>
              <span class="sticker"><span>${s.sticker}</span></span>
            </div>
          </div>

          <div class="sp-options">
            <div class="sp-options__head reveal" style="--i:2">
              <h3>¿Qué necesita tu granja?</h3>
              <p><span class="tap-dot" aria-hidden="true"></span>Toca una opción para ver el detalle</p>
            </div>
            <div class="cards">${cards}</div>
            <div class="lead-banner reveal" style="--i:8">
              <img src="assets/img/emblema-solvet.svg" alt="">
              <div><strong>¿Necesitas una recomendación?</strong><span>Nuestros médicos veterinarios te asesoran para tu granja.</span></div>
              <button class="btn btn--light" type="button" data-lead>Contáctenme ${ICON.arrowR}</button>
            </div>
          </div>
        </div>

        <div class="ticker" aria-hidden="true"><div class="ticker__run">${tickerHTML()}</div></div>
      </div>
      ${CONFIG.whatsapp ? `<a class="wa-float" href="${waLink(`Hola SOLVET, los visité en la ${CONFIG.eventName}.`)}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${ICON.wa}</a>` : ''}
    `;
  }

  renderSpecies('aves');
  renderSpecies('cerdos');
  $$('[data-ticker]').forEach((el) => { el.innerHTML = tickerHTML(); });
  $$('[data-particles]').forEach((el) => {
    const mobile = window.innerWidth < 700;
    const n = Number(el.dataset.count) || (mobile ? 10 : 18);
    fillParticles(el, el.dataset.particles, n);
  });

  /* ---------------------------------------------------------
     Navegación tipo diapositiva
     --------------------------------------------------------- */
  let view = 'home';
  let busy = false;

  function setView(to, { animate = true, push = true, origin } = {}) {
    if (!views[to] || to === view) return;
    const from = view;
    view = to;

    if (animate && origin) confetti(origin.x, origin.y, to);

    // La mitad elegida se expande un poco mientras la pantalla se desliza
    home.classList.remove('hover-aves', 'hover-cerdos', 'leaving-aves', 'leaving-cerdos');
    if (from === 'home' && animate) home.classList.add(`leaving-${to}`);

    if (!animate) {
      track.classList.add('no-anim');
      track.dataset.view = to;
      void track.offsetWidth;
      requestAnimationFrame(() => track.classList.remove('no-anim'));
    } else {
      busy = true;
      const ms = slideMs() * (from !== 'home' && to !== 'home' ? 1.25 : 1);
      track.style.transitionDuration = `${ms}ms`;
      track.dataset.view = to;
      // Efecto "mazo de diapositivas": las pantallas se alejan y vuelven
      if (!reduceMotion) {
        Object.values(views).forEach((v) => v.animate(
          [{ transform: 'scale(1)', borderRadius: '0px' }, { transform: 'scale(.9)', borderRadius: '32px', offset: .45 }, { transform: 'scale(1)', borderRadius: '0px' }],
          { duration: ms, easing: 'cubic-bezier(.65,0,.35,1)' },
        ));
      }
      setTimeout(() => {
        busy = false;
        track.style.transitionDuration = '';
        home.classList.remove('leaving-aves', 'leaving-cerdos');
      }, ms);
    }

    Object.entries(views).forEach(([k, el]) => {
      const active = k === to;
      el.inert = !active;
      el.classList.toggle('is-active', active);
    });
    if (to !== 'home') views[to].scrollTop = 0;

    if (push) {
      const hash = to === 'home' ? '' : `#${to}`;
      if (location.hash !== hash) history.pushState({ view: to }, '', hash || location.pathname + location.search);
    }
    document.title = to === 'home' ? `SOLVET | ${CONFIG.eventName}` : `${SPECIES[to].name} | SOLVET`;
  }

  const hashView = () => { const h = location.hash.slice(1); return views[h] ? h : 'home'; };
  window.addEventListener('popstate', () => setView(hashView(), { push: false }));

  // Clics en cualquier elemento con data-go
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (!go) return;
    e.preventDefault();
    if (busy) return;
    const r = go.getBoundingClientRect();
    const origin = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    setView(go.dataset.go, { origin: go.classList.contains('half') ? origin : null });
  });

  // Hover + parallax en la pantalla dividida (solo con mouse)
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  $$('.half', home).forEach((half) => {
    const key = half.dataset.go;
    const animals = $('.half__animals', half);
    const enter = () => { if (view === 'home' && !busy) { home.classList.remove('hover-aves', 'hover-cerdos'); home.classList.add(`hover-${key}`); } };
    half.addEventListener('pointerenter', (e) => { if (canHover && e.pointerType === 'mouse') enter(); });
    half.addEventListener('focus', () => { if (canHover) enter(); });
    half.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { home.classList.remove(`hover-${key}`); animals.style.setProperty('--mx', 0); animals.style.setProperty('--my', 0); } });
    half.addEventListener('blur', () => home.classList.remove(`hover-${key}`));
    half.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || reduceMotion) return;
      const r = half.getBoundingClientRect();
      animals.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      animals.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
  });

  // Teclado: ← aves · → cerdos · Esc inicio
  document.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    if (busy) return;
    if (e.key === 'ArrowLeft') setView(view === 'home' ? 'aves' : view === 'cerdos' ? 'home' : view);
    else if (e.key === 'ArrowRight') setView(view === 'home' ? 'cerdos' : view === 'aves' ? 'home' : view);
    else if (e.key === 'Escape' && view !== 'home') setView('home');
  });

  // Deslizar con el dedo (tablets / celulares)
  let touch = null;
  document.addEventListener('touchstart', (e) => {
    if (document.querySelector('dialog[open]')) return;
    const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY, t: Date.now() };
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!touch || busy) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.x; const dy = t.clientY - touch.y;
    const quick = Date.now() - touch.t < 700;
    touch = null;
    if (!quick || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    if (dx > 0) setView(view === 'home' ? 'aves' : view === 'cerdos' ? 'home' : view);
    else setView(view === 'home' ? 'cerdos' : view === 'aves' ? 'home' : view);
  }, { passive: true });

  /* ---------------------------------------------------------
     Confeti al elegir una especie
     --------------------------------------------------------- */
  function confetti(x, y, key) {
    if (reduceMotion) return;
    const box = $('#confetti');
    const colors = key === 'aves'
      ? ['#F4B223', '#ffd56b', '#007934', '#ffffff', '#e0562b']
      : ['#007934', '#2fb866', '#F4B223', '#ffffff', '#f5a3b5'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 46; i++) {
      const p = document.createElement('i');
      const w = rand(6, 12);
      p.style.cssText = `width:${w}px;height:${w * rand(0.4, 1.6)}px;background:${colors[i % colors.length]};${i % 4 === 0 ? 'border-radius:50%;' : ''}`;
      frag.appendChild(p);
      const ang = rand(0, Math.PI * 2);
      const dist = rand(80, 320);
      const tx = Math.cos(ang) * dist; const ty = Math.sin(ang) * dist - rand(40, 140);
      p.animate([
        { transform: `translate(${x}px, ${y}px) rotate(0)`, opacity: 1 },
        { transform: `translate(${x + tx}px, ${y + ty}px) rotate(${rand(-360, 360)}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${x + tx * 1.15}px, ${y + ty + rand(160, 320)}px) rotate(${rand(-720, 720)}deg)`, opacity: 0 },
      ], { duration: rand(1100, 1700), easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards' }).onfinish = () => p.remove();
    }
    box.appendChild(frag);
  }

  /* ---------------------------------------------------------
     Modal de detalle
     --------------------------------------------------------- */
  const detail = $('#detail-modal');
  const leadModal = $('#lead-modal');

  function openModal(dlg) {
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeModal(dlg) {
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-option]');
    if (!card) return;
    const key = card.closest('[data-species]').dataset.species;
    const s = SPECIES[key];
    const op = s.options[Number(card.dataset.option)];
    detail.classList.toggle('modal--cerdos', key === 'cerdos');
    $('#detail-icon').innerHTML = ICON[op.icon] || '';
    $('#detail-eyebrow').textContent = `${s.eyebrow}`;
    $('#detail-title').textContent = op.title;
    $('#detail-text').textContent = op.text;
    $('#detail-list').innerHTML = op.bullets.map((b) => `<li>${esc(b)}</li>`).join('');
    const msg = `Hola SOLVET, los visité en la ${CONFIG.eventName}. Quiero información sobre ${op.title} para ${s.name.toLowerCase()}.`;
    $('#detail-actions').innerHTML = `
      <button class="btn btn--primary" type="button" data-lead data-interes="${esc(op.title)}" data-especie="${esc(s.name)}">${ICON.user} Quiero más información</button>
      ${CONFIG.whatsapp ? `<a class="btn btn--wa" href="${waLink(msg)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>` : ''}
      <button class="btn btn--outline" type="button" data-close>Seguir viendo</button>`;
    openModal(detail);
  });

  /* ---------------------------------------------------------
     Formulario de contacto (registro en el stand)
     --------------------------------------------------------- */
  const form = $('#lead-form');
  const formErr = $('#lead-error');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lead]');
    if (!btn) return;
    const especie = btn.dataset.especie || (view !== 'home' ? SPECIES[view].name : 'Aves');
    if (detail.open) closeModal(detail);
    form.reset();
    formErr.textContent = '';
    $$('.field', form).forEach((f) => f.classList.remove('invalid'));
    form.especie.value = especie;
    form.interes.value = btn.dataset.interes || '';
    $('#lead-form-view').hidden = false;
    $('#lead-thanks-view').hidden = true;
    leadModal.classList.toggle('modal--cerdos', especie === 'Cerdos');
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
      try {
        await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) });
      } catch { /* queda guardado en el equipo */ }
    }
    $('#lead-form-view').hidden = true;
    $('#lead-thanks-view').hidden = false;
    const r = leadModal.querySelector('.modal__card').getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 3, view === 'cerdos' ? 'cerdos' : 'aves');
  });

  // Cerrar modales: botón, clic fuera
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { const d = e.target.closest('dialog'); if (d) closeModal(d); }
  });
  [detail, leadModal].forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) closeModal(d); }));

  /* ---------------------------------------------------------
     Exportar registros a CSV:  Ctrl + Shift + E  (o abrir la página con #exportar)
     --------------------------------------------------------- */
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
     Modo kiosco: volver al inicio por inactividad
     --------------------------------------------------------- */
  if (CONFIG.idleSeconds > 0) {
    let timer;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        $$('dialog[open]').forEach(closeModal);
        if (view !== 'home') setView('home');
      }, CONFIG.idleSeconds * 1000);
    };
    ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'wheel'].forEach((ev) => document.addEventListener(ev, reset, { passive: true }));
    reset();
  }

  /* ---------------------------------------------------------
     Inicio
     --------------------------------------------------------- */
  Object.entries(views).forEach(([k, el]) => { el.inert = k !== 'home'; });
  const initial = hashView();
  if (initial !== 'home') setView(initial, { animate: false, push: false });
})();

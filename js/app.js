/* ============================================================================
   MUSEO DE LAS MATEMÁTICAS — LÓGICA DE LA PÁGINA
   ----------------------------------------------------------------------------
   No necesitas editar este archivo. Todo el contenido se controla desde
   js/contenidos.js. Aquí solo se construye la interfaz a partir de esos datos.
   ========================================================================== */

(function () {
  "use strict";

  /* Apariencia por tipo de recurso: ícono, etiqueta y color del distintivo. */
  const TIPOS = {
    juego:    { icono: "🎮", etiqueta: "Juego",    color: "var(--t-juego)" },
    video:    { icono: "▶",  etiqueta: "Video",    color: "var(--t-video)" },
    web:      { icono: "🌐", etiqueta: "Web",      color: "var(--t-web)" },
    app:      { icono: "📱", etiqueta: "App",      color: "var(--t-app)" },
    descarga: { icono: "⬇",  etiqueta: "Descarga", color: "var(--t-descarga)" }
  };

  /* Degradados de respaldo cuando una carátula no tiene imagen propia. */
  const GRADIENTES = [
    "linear-gradient(135deg,#3a1c71,#d76d77,#ffaf7b)",
    "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    "linear-gradient(135deg,#42275a,#734b6d)",
    "linear-gradient(135deg,#1f4037,#99f2c8)",
    "linear-gradient(135deg,#c31432,#240b36)",
    "linear-gradient(135deg,#005c97,#363795)",
    "linear-gradient(135deg,#ee9ca7,#ffdde1)",
    "linear-gradient(135deg,#16222a,#3a6073)"
  ];

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function tipoInfo(tipo) {
    return TIPOS[tipo] || { icono: "•", etiqueta: tipo || "Recurso", color: "var(--text-dim)" };
  }

  function gradientePara(texto) {
    let h = 0;
    for (let i = 0; i < texto.length; i++) h = (h + texto.charCodeAt(i)) % GRADIENTES.length;
    return GRADIENTES[h];
  }

  /* Devuelve el id de un video de YouTube si la url lo es; si no, null. */
  function youtubeId(url) {
    if (!url) return null;
    const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  /* ---------------------------------------------------------------- TARJETA */
  function crearCard(item, esClon) {
    const t = tipoInfo(item.tipo);
    const card = document.createElement(item.tipo === "video" ? "div" : "a");
    card.className = "card";
    if (esClon) { card.setAttribute("aria-hidden", "true"); card.tabIndex = -1; }

    if (item.tipo === "video" && youtubeId(item.url)) {
      card.addEventListener("click", () => abrirVideo(item.url));
    } else if (card.tagName === "A") {
      card.href = item.url || "#";
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    } else {
      card.addEventListener("click", () => window.open(item.url, "_blank", "noopener"));
    }

    const cover = document.createElement("div");
    cover.className = "card-cover";
    if (item.imagen) {
      cover.style.backgroundImage = `url("${item.imagen}")`;
    } else {
      cover.style.background = gradientePara(item.titulo || "x");
      const glyph = document.createElement("span");
      glyph.className = "glyph";
      glyph.textContent = (item.titulo || "?").trim().charAt(0).toUpperCase();
      cover.appendChild(glyph);
    }

    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.style.color = t.color;
    badge.innerHTML = `<span aria-hidden="true">${t.icono}</span> ${t.etiqueta}`;
    cover.appendChild(badge);

    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML = `
      <h3 class="card-title">${escapar(item.titulo || "")}</h3>
      <p class="card-desc">${escapar(item.descripcion || "")}</p>`;

    card.appendChild(cover);
    card.appendChild(body);
    return card;
  }

  function escapar(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  /* ------------------------------------------------------- FILAS / CARRUSEL */
  function construirCatalogo(filtroCategoria, termino) {
    const cont = $("#catalogo");
    cont.innerHTML = "";
    let totalVisibles = 0;

    const t = (termino || "").trim().toLowerCase();
    const coincide = (item) =>
      !t ||
      (item.titulo || "").toLowerCase().includes(t) ||
      (item.descripcion || "").toLowerCase().includes(t);

    CATEGORIAS.forEach((cat) => {
      if (filtroCategoria !== "todas" && filtroCategoria !== cat.id) return;

      const items = CONTENIDOS.filter((c) => c.categoria === cat.id && coincide(c));
      if (!items.length) return;
      totalVisibles += items.length;

      const fila = document.createElement("section");
      fila.className = "fila";
      fila.innerHTML = `
        <div class="fila-head">
          <h2 class="fila-title">${escapar(cat.nombre)}</h2>
          <span class="fila-sub">${escapar(cat.descripcion || "")}</span>
        </div>
        <div class="cinta-wrap">
          <button class="cinta-btn cinta-prev" aria-label="Anterior">‹</button>
          <div class="cinta"></div>
          <button class="cinta-btn cinta-next" aria-label="Siguiente">›</button>
        </div>`;

      const cinta = $(".cinta", fila);
      // Se agregan las tarjetas DOS veces para lograr un bucle continuo sin saltos.
      items.forEach((item) => cinta.appendChild(crearCard(item)));
      items.forEach((item) => cinta.appendChild(crearCard(item, true)));

      $(".cinta-prev", fila).addEventListener("click", () => nudgeCinta(cinta, -1));
      $(".cinta-next", fila).addEventListener("click", () => nudgeCinta(cinta,  1));

      cont.appendChild(fila);
      iniciarCinta(cinta, items.length);
    });

    $("#sinResultados").hidden = totalVisibles > 0;
  }

  /* Movimiento tipo "cinta transportadora" con la API de animaciones del navegador.
     Es fluido, no se congela y se pausa al pasar el mouse. */
  const VELOCIDAD_CINTA = 60; // píxeles por segundo; sube el número para ir más rápido

  function iniciarCinta(cinta, cantidadOriginal) {
    // Esperar a que el navegador calcule las posiciones reales.
    requestAnimationFrame(() => {
      const hijos = cinta.children;
      if (hijos.length < cantidadOriginal + 1) return;

      // Distancia exacta de un juego completo de tarjetas (incluye el espacio).
      const distancia = hijos[cantidadOriginal].offsetLeft - hijos[0].offsetLeft;
      if (distancia <= 0) return;

      const duracion = (distancia / VELOCIDAD_CINTA) * 1000;
      const anim = cinta.animate(
        [{ transform: "translateX(0)" }, { transform: `translateX(${-distancia}px)` }],
        { duration: duracion, iterations: Infinity, easing: "linear" }
      );
      // Por defecto quietas: solo se mueve la fila sobre la que está el mouse.
      anim.pause();

      const wrap = cinta.parentElement;
      wrap.addEventListener("mouseenter", () => anim.play());
      wrap.addEventListener("mouseleave", () => anim.pause());

      cinta._anim = anim;
      cinta._dur = duracion;
      // Cuánto avanza/retrocede cada clic de flecha: unas 3 tarjetas.
      cinta._salto = ((distancia / cantidadOriginal) * 3 / VELOCIDAD_CINTA) * 1000;
    });
  }

  /* Adelanta o retrocede la cinta suavemente al pulsar una flecha,
     sin detener el movimiento automático (dir: 1 adelante, -1 atrás). */
  function nudgeCinta(cinta, dir) {
    const anim = cinta._anim;
    if (!anim || !cinta._dur) return;
    const dur = cinta._dur;
    const salto = cinta._salto * dir;
    const inicio = Number(anim.currentTime) || 0;
    const t0 = performance.now();
    const DURACION_CLIC = 350;

    function tick(now) {
      const p = Math.min(1, (now - t0) / DURACION_CLIC);
      const e = 1 - Math.pow(1 - p, 3); // suavizado
      let ct = inicio + salto * e;
      ct = ((ct % dur) + dur) % dur;
      anim.currentTime = ct;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------- CHIPS */
  function construirChips() {
    const cont = $("#chips");
    const chips = [{ id: "todas", nombre: "Todos" }, ...CATEGORIAS];
    cont.innerHTML = "";
    chips.forEach((c, i) => {
      const b = document.createElement("button");
      b.className = "chip" + (i === 0 ? " active" : "");
      b.textContent = c.nombre;
      b.dataset.cat = c.id;
      b.addEventListener("click", () => {
        $$(".chip").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        construirCatalogo(c.id, $("#buscador").value);
      });
      cont.appendChild(b);
    });
  }

  /* ------------------------------------------------------- SLIDER PRINCIPAL */
  let slideActual = 0, slideTimer = null, slidesData = [];

  function construirHero() {
    slidesData = CONTENIDOS.filter((c) => c.destacado);
    if (!slidesData.length) slidesData = CONTENIDOS.slice(0, 4);

    const cont = $("#heroSlides");
    const dots = $("#heroDots");
    cont.innerHTML = "";
    dots.innerHTML = "";

    slidesData.forEach((item, i) => {
      const t = tipoInfo(item.tipo);
      const slide = document.createElement("div");
      slide.className = "hero-slide" + (i === 0 ? " active" : "");
      slide.style.background = item.imagen
        ? `center/cover no-repeat url("${item.imagen}")`
        : gradientePara(item.titulo || "x");
      slide.innerHTML = `
        <div class="hero-content">
          <span class="hero-badge">${t.icono} ${t.etiqueta}</span>
          <h2 class="hero-title">${escapar(item.titulo || "")}</h2>
          <p class="hero-desc">${escapar(item.descripcion || "")}</p>
          <span class="hero-btn">Explorar →</span>
        </div>`;
      slide.addEventListener("click", () => {
        if (item.tipo === "video" && youtubeId(item.url)) abrirVideo(item.url);
        else window.open(item.url, "_blank", "noopener");
      });
      cont.appendChild(slide);

      const dot = document.createElement("button");
      dot.className = i === 0 ? "active" : "";
      dot.setAttribute("aria-label", "Ir al recurso " + (i + 1));
      dot.addEventListener("click", () => irSlide(i));
      dots.appendChild(dot);
    });

    $("#heroPrev").addEventListener("click", () => irSlide(slideActual - 1));
    $("#heroNext").addEventListener("click", () => irSlide(slideActual + 1));
    reiniciarAuto();
  }

  function irSlide(i) {
    const slides = $$(".hero-slide");
    const dots = $$("#heroDots button");
    if (!slides.length) return;
    slideActual = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === slideActual));
    dots.forEach((d, k) => d.classList.toggle("active", k === slideActual));
    reiniciarAuto();
  }

  function reiniciarAuto() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => irSlide(slideActual + 1), 6000);
  }

  /* --------------------------------------------------------------- MODAL */
  function abrirVideo(url) {
    const id = youtubeId(url);
    const modal = $("#modal");
    $("#modalVideo").innerHTML = id
      ? `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`
      : "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function cerrarModal() {
    $("#modal").hidden = true;
    $("#modalVideo").innerHTML = "";
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------- INICIO */
  function init() {
    construirHero();
    construirChips();
    construirCatalogo("todas", "");

    let debounce;
    $("#buscador").addEventListener("input", (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        const cat = ($(".chip.active") || {}).dataset?.cat || "todas";
        construirCatalogo(cat, e.target.value);
      }, 150);
    });

    $$("[data-close]").forEach((el) => el.addEventListener("click", cerrarModal));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarModal(); });
  }

  document.addEventListener("DOMContentLoaded", init);
})();

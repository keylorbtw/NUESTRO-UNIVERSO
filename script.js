/* ============================================================
   NUESTRO UNIVERSO — script principal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. CANVAS DE ESTRELLAS + PARALLAX CON EL MOUSE
  --------------------------------------------------------- */
  const canvas = document.getElementById('canvas-estrellas');
  const ctx = canvas.getContext('2d');
  let estrellas = [];
  let anchoVentana = window.innerWidth;
  let altoVentana = window.innerHeight;
  let mouseX = 0, mouseY = 0;
  let parallaxX = 0, parallaxY = 0;

  function ajustarCanvas(){
    anchoVentana = window.innerWidth;
    altoVentana = window.innerHeight;
    canvas.width = anchoVentana * window.devicePixelRatio;
    canvas.height = altoVentana * window.devicePixelRatio;
    canvas.style.width = anchoVentana + 'px';
    canvas.style.height = altoVentana + 'px';
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function crearEstrellas(){
    const cantidad = Math.floor((anchoVentana * altoVentana) / 6000);
    estrellas = [];
    for(let i = 0; i < cantidad; i++){
      estrellas.push({
        x: Math.random() * anchoVentana,
        y: Math.random() * altoVentana,
        radio: Math.random() * 1.4 + 0.3,
        opacidadBase: Math.random() * 0.6 + 0.3,
        velocidadTitilo: Math.random() * 0.02 + 0.005,
        fase: Math.random() * Math.PI * 2,
        capa: Math.random() < 0.7 ? 1 : (Math.random() < 0.5 ? 2 : 3) // para parallax por profundidad
      });
    }
  }

  function dibujarEstrellas(tiempo){
    ctx.clearRect(0, 0, anchoVentana, altoVentana);
    estrellas.forEach(estrella => {
      const titilo = Math.sin(tiempo * estrella.velocidadTitilo + estrella.fase) * 0.35;
      const opacidad = Math.max(0.1, Math.min(1, estrella.opacidadBase + titilo));
      const factorParallax = estrella.capa * 6;
      const x = estrella.x + parallaxX * factorParallax;
      const y = estrella.y + parallaxY * factorParallax;

      ctx.beginPath();
      ctx.arc(x, y, estrella.radio, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244,238,255,${opacidad})`;
      ctx.shadowColor = 'rgba(224,176,255,0.8)';
      ctx.shadowBlur = estrella.radio * 2.5;
      ctx.fill();
    });
    requestAnimationFrame(dibujarEstrellas);
  }

  ajustarCanvas();
  crearEstrellas();
  requestAnimationFrame(dibujarEstrellas);

  window.addEventListener('resize', () => {
    ajustarCanvas();
    crearEstrellas();
  });

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / anchoVentana) - 0.5;
    mouseY = (e.clientY / altoVentana) - 0.5;
    parallaxX = mouseX * -1;
    parallaxY = mouseY * -1;

    const glow = document.getElementById('cursor-glow');
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';

    // Parallax sutil en el hero
    const hero = document.getElementById('hero');
    if (hero) {
      hero.style.transform = `translate(${mouseX * -10}px, ${mouseY * -10}px)`;
    }
  });

  /* ---------------------------------------------------------
     2. CORAZONES FLOTANTES
  --------------------------------------------------------- */
  const contenedorCorazones = document.getElementById('corazones-flotantes');
  const simbolosCorazon = ['❤', '💕', '✨', '💫'];

  function crearCorazonFlotante(){
    const corazon = document.createElement('span');
    corazon.className = 'corazon-flotante';
    corazon.textContent = simbolosCorazon[Math.floor(Math.random() * simbolosCorazon.length)];
    corazon.style.left = Math.random() * 100 + '%';
    corazon.style.fontSize = (Math.random() * 0.8 + 0.7) + 'rem';
    corazon.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
    corazon.style.animationDuration = (Math.random() * 8 + 10) + 's';
    contenedorCorazones.appendChild(corazon);
    setTimeout(() => corazon.remove(), 19000);
  }

  setInterval(crearCorazonFlotante, 1400);
  for(let i = 0; i < 6; i++) setTimeout(crearCorazonFlotante, i * 400);

  /* ---------------------------------------------------------
     3. LLUVIA DE ESTRELLAS OCASIONAL
  --------------------------------------------------------- */
  const contenedorLluvia = document.getElementById('lluvia-estrellas');

  function crearEstrellaFugaz(){
    const fugaz = document.createElement('div');
    fugaz.className = 'estrella-fugaz';
    fugaz.style.top = (Math.random() * 50) + '%';
    fugaz.style.left = (Math.random() * 70 + 20) + '%';
    contenedorLluvia.appendChild(fugaz);
    setTimeout(() => fugaz.remove(), 1500);
  }

  function lluviaDeEstrellas(){
    const cantidad = Math.floor(Math.random() * 3) + 2;
    for(let i = 0; i < cantidad; i++){
      setTimeout(crearEstrellaFugaz, i * 180);
    }
    const proximaLluvia = Math.random() * 9000 + 6000;
    setTimeout(lluviaDeEstrellas, proximaLluvia);
  }
  setTimeout(lluviaDeEstrellas, 3000);

  /* ---------------------------------------------------------
     4. CONSTELACIONES CON NOMBRES (Keylor & Antonella)
  --------------------------------------------------------- */
  function dibujarConstelacion(svgId, puntos, nombre){
    const svg = document.getElementById(svgId);
    const ns = 'http://www.w3.org/2000/svg';

    // líneas conectando los puntos
    for(let i = 0; i < puntos.length - 1; i++){
      const linea = document.createElementNS(ns, 'line');
      linea.setAttribute('x1', puntos[i][0]);
      linea.setAttribute('y1', puntos[i][1]);
      linea.setAttribute('x2', puntos[i+1][0]);
      linea.setAttribute('y2', puntos[i+1][1]);
      linea.setAttribute('class', 'linea-const');
      svg.appendChild(linea);
    }

    // puntos brillantes (estrellas)
    puntos.forEach((p, idx) => {
      const punto = document.createElementNS(ns, 'circle');
      punto.setAttribute('cx', p[0]);
      punto.setAttribute('cy', p[1]);
      punto.setAttribute('r', 3);
      punto.setAttribute('class', 'punto-const');
      punto.style.animationDelay = (idx * 0.3) + 's';
      svg.appendChild(punto);
    });

    // nombre debajo
    const texto = document.createElementNS(ns, 'text');
    texto.setAttribute('x', '50%');
    texto.setAttribute('y', '128');
    texto.setAttribute('text-anchor', 'middle');
    texto.setAttribute('class', 'nombre-const');
    texto.textContent = nombre;
    svg.appendChild(texto);
  }

  // Puntos arbitrarios que forman una línea constelar estilizada (no deletrean la letra, son un trazo decorativo)
  dibujarConstelacion('svg-constelacion-keylor', [
    [20, 70], [60, 30], [110, 55], [160, 20], [210, 50], [260, 25], [300, 60]
  ], 'Keylor');

  dibujarConstelacion('svg-constelacion-antonella', [
    [15, 40], [55, 65], [95, 25], [140, 60], [185, 30], [230, 65], [270, 35], [305, 60]
  ], 'Antonella');

  /* ---------------------------------------------------------
     5. CONTADOR DE TIEMPO JUNTOS
     "vamos 3 años y 2 [meses]" → fecha de inicio aproximada:
     hoy (19 jun 2026) menos 3 años y 2 meses ≈ 19 de abril de 2023.
  --------------------------------------------------------- */
  const fechaInicio = new Date(2023, 3, 19, 0, 0, 0); // 19 de abril de 2023 (mes 3 = abril, índice 0)

  function actualizarContador(){
    const ahora = new Date();
    let diferenciaMs = ahora - fechaInicio;
    if (diferenciaMs < 0) diferenciaMs = 0;

    let totalSegundos = Math.floor(diferenciaMs / 1000);

    const segundosPorMinuto = 60;
    const segundosPorHora = 3600;
    const segundosPorDia = 86400;

    // Cálculo de años y meses calendario para precisión real
    let anios = ahora.getFullYear() - fechaInicio.getFullYear();
    let meses = ahora.getMonth() - fechaInicio.getMonth();
    let dias = ahora.getDate() - fechaInicio.getDate();
    let horas = ahora.getHours() - fechaInicio.getHours();
    let minutos = ahora.getMinutes() - fechaInicio.getMinutes();
    let segundos = ahora.getSeconds() - fechaInicio.getSeconds();

    if (segundos < 0){ segundos += 60; minutos--; }
    if (minutos < 0){ minutos += 60; horas--; }
    if (horas < 0){ horas += 24; dias--; }
    if (dias < 0){
      const mesAnterior = new Date(ahora.getFullYear(), ahora.getMonth(), 0).getDate();
      dias += mesAnterior;
      meses--;
    }
    if (meses < 0){ meses += 12; anios--; }

    document.getElementById('anios').textContent = anios;
    document.getElementById('meses').textContent = meses;
    document.getElementById('dias').textContent = dias;
    document.getElementById('horas').textContent = String(horas).padStart(2,'0');
    document.getElementById('minutos').textContent = String(minutos).padStart(2,'0');
    document.getElementById('segundos').textContent = String(segundos).padStart(2,'0');
  }

  actualizarContador();
  setInterval(actualizarContador, 1000);

  /* ---------------------------------------------------------
     6. MODALES (foto, carta, canción) + sonido suave
  --------------------------------------------------------- */
  const botonesPlaneta = document.querySelectorAll('.planeta');
  const botonesCerrar = document.querySelectorAll('[data-cerrar]');
  let cartaAnimada = false;

  function reproducirSonidoClic(){
    try{
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctxSonido = new AudioCtx();
      const osc = ctxSonido.createOscillator();
      const gain = ctxSonido.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, ctxSonido.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctxSonido.currentTime + 0.15);
      gain.gain.setValueAtTime(0.06, ctxSonido.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctxSonido.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctxSonido.destination);
      osc.start();
      osc.stop(ctxSonido.currentTime + 0.3);
    }catch(e){ /* silencioso si el navegador bloquea audio */ }
  }

  function abrirModal(idModal){
    const modal = document.getElementById(idModal);
    if(!modal) return;
    modal.classList.add('activo');
    document.body.style.overflow = 'hidden';
    reproducirSonidoClic();

    if(idModal === 'modal-carta' && !cartaAnimada){
      cartaAnimada = true;
    }
    if(idModal === 'modal-carta'){
      // reinicia la animación del sobre cada vez que se abre
      const sobre = modal.querySelector('.carta-sobre');
      const solapa = modal.querySelector('.sobre-solapa');
      const sello = modal.querySelector('.sobre-sello');
      const papel = modal.querySelector('.carta-papel');
      [sobre, solapa, sello, papel].forEach(el => {
        el.style.animation = 'none';
        // fuerza reflow
        void el.offsetWidth;
        el.style.animation = '';
      });
    }
  }

  function cerrarModal(idModal){
    const modal = document.getElementById(idModal);
    if(!modal) return;
    modal.classList.remove('activo');
    document.body.style.overflow = '';

    if(idModal === 'modal-cancion'){
      pausarCancion();
    }
  }

  botonesPlaneta.forEach(boton => {
    boton.addEventListener('click', () => abrirModal(boton.dataset.modal));
  });

  botonesCerrar.forEach(boton => {
    boton.addEventListener('click', () => cerrarModal(boton.dataset.cerrar));
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if(e.target === overlay){
        cerrarModal(overlay.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){
      document.querySelectorAll('.modal-overlay.activo').forEach(modal => cerrarModal(modal.id));
    }
  });

  /* ---------------------------------------------------------
     7. REPRODUCTOR DE MÚSICA
  --------------------------------------------------------- */
  const audio = document.getElementById('audio-cancion');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const iconoPlay = document.getElementById('icono-play');
  const iconoPause = document.getElementById('icono-pause');
  const barraProgreso = document.getElementById('barra-progreso');
  const barraVolumen = document.getElementById('barra-volumen');
  const tiempoActual = document.getElementById('tiempo-actual');
  const tiempoTotal = document.getElementById('tiempo-total');
  const discoVinilo = document.getElementById('disco-vinilo');
  const ondasMusicales = document.getElementById('ondas-musicales');
  const iconoVolumen = document.getElementById('icono-volumen');

  audio.volume = 0.8;

  function formatearTiempo(segundos){
    if(!isFinite(segundos)) return '0:00';
    const min = Math.floor(segundos / 60);
    const seg = Math.floor(segundos % 60);
    return `${min}:${String(seg).padStart(2,'0')}`;
  }

  audio.addEventListener('loadedmetadata', () => {
    tiempoTotal.textContent = formatearTiempo(audio.duration);
  });

  function reproducirCancion(){
    audio.play().catch(() => {});
    iconoPlay.style.display = 'none';
    iconoPause.style.display = 'inline';
    discoVinilo.classList.add('girando');
    ondasMusicales.classList.add('activas');
  }

  function pausarCancion(){
    audio.pause();
    iconoPlay.style.display = 'inline';
    iconoPause.style.display = 'none';
    discoVinilo.classList.remove('girando');
    ondasMusicales.classList.remove('activas');
  }

  btnPlayPause.addEventListener('click', () => {
    if(audio.paused){
      reproducirCancion();
    } else {
      pausarCancion();
    }
  });

  audio.addEventListener('timeupdate', () => {
    if(audio.duration){
      barraProgreso.value = (audio.currentTime / audio.duration) * 100;
      tiempoActual.textContent = formatearTiempo(audio.currentTime);
    }
  });

  barraProgreso.addEventListener('input', () => {
    if(audio.duration){
      audio.currentTime = (barraProgreso.value / 100) * audio.duration;
    }
  });

  barraVolumen.addEventListener('input', () => {
    audio.volume = barraVolumen.value / 100;
    iconoVolumen.textContent = audio.volume === 0 ? '🔇' : (audio.volume < 0.5 ? '🔉' : '🔊');
  });

  audio.addEventListener('ended', () => {
    pausarCancion();
    barraProgreso.value = 0;
  });

  /* ---------------------------------------------------------
     8. BOTÓN SECRETO + FUEGOS ARTIFICIALES ESPACIALES
  --------------------------------------------------------- */
  const botonSecreto = document.getElementById('boton-secreto');
  const modalSecreto = document.getElementById('modal-secreto');
  const contenedorFuegos = document.getElementById('fuegos-artificiales');

  const coloresFuegos = ['#FFE9A8', '#FF8FB8', '#E0B0FF', '#F4EEFF', '#6B3FB8'];

  function crearExplosion(x, y){
    const cantidadChispas = 26;
    for(let i = 0; i < cantidadChispas; i++){
      const chispa = document.createElement('span');
      chispa.className = 'chispa';
      const angulo = (Math.PI * 2 * i) / cantidadChispas + Math.random() * 0.3;
      const distancia = Math.random() * 120 + 60;
      const tx = Math.cos(angulo) * distancia;
      const ty = Math.sin(angulo) * distancia;
      chispa.style.left = x + 'px';
      chispa.style.top = y + 'px';
      chispa.style.setProperty('--tx', tx + 'px');
      chispa.style.setProperty('--ty', ty + 'px');
      chispa.style.background = coloresFuegos[Math.floor(Math.random() * coloresFuegos.length)];
      chispa.style.boxShadow = `0 0 10px 2px ${chispa.style.background}`;
      chispa.style.animationDelay = (Math.random() * 0.15) + 's';
      contenedorFuegos.appendChild(chispa);
      setTimeout(() => chispa.remove(), 1500);
    }
  }

  function lanzarFuegosArtificiales(){
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const posiciones = [
      [ancho * 0.25, alto * 0.3],
      [ancho * 0.75, alto * 0.25],
      [ancho * 0.5, alto * 0.45],
      [ancho * 0.35, alto * 0.6],
      [ancho * 0.65, alto * 0.55],
    ];
    posiciones.forEach((pos, i) => {
      setTimeout(() => crearExplosion(pos[0], pos[1]), i * 350);
    });
  }

  let intervaloFuegos = null;

  botonSecreto.addEventListener('click', () => {
    modalSecreto.classList.add('activo');
    document.body.style.overflow = 'hidden';
    lanzarFuegosArtificiales();
    intervaloFuegos = setInterval(lanzarFuegosArtificiales, 1800);
  });

  document.querySelector('[data-cerrar="modal-secreto"]').addEventListener('click', () => {
    modalSecreto.classList.remove('activo');
    document.body.style.overflow = '';
    if(intervaloFuegos){ clearInterval(intervaloFuegos); intervaloFuegos = null; }
  });

  modalSecreto.addEventListener('click', (e) => {
    if(e.target === modalSecreto){
      modalSecreto.classList.remove('activo');
      document.body.style.overflow = '';
      if(intervaloFuegos){ clearInterval(intervaloFuegos); intervaloFuegos = null; }
    }
  });

});

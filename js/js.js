// Genera pétalos animados
(function () {
  const petalRoot = document.getElementById('petals');
  if (!petalRoot) return;

  const PETALS = 28; // ajusta cantidad
  for (let i = 0; i < PETALS; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    const startX = Math.random() * 100; // vw
    const drift = (Math.random() * 40 - 20) + 'vw';
    const rot = (Math.random() * 520 - 260) + 'deg';
    const dur = 10 + Math.random() * 16; // s
    const delay = Math.random() * -dur;  // para repartir
    p.style.left = startX + 'vw';
    p.style.setProperty('--tx', drift);
    p.style.setProperty('--rot', rot);
    p.style.animation = `fall ${dur}s linear ${delay}s infinite`;
    petalRoot.appendChild(p);
  }
})();
// Año dinámico
document.getElementById('year').textContent = new Date().getFullYear();

// Animación de aparición on-scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('on');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Audio de fondo (cumple políticas de autoplay)
// - No sonará hasta que el usuario haga una interacción (click/scroll/tecla).
// - Botón flotante alterna play/pausa y cambia icono.
(function(){
  const audio = document.getElementById('bgAudio');
  const btn = document.getElementById('audioToggle');
  if(!audio || !btn) return;

  let triedAutoplay = false;

  function updateBtn(){
    btn.classList.toggle('on', !audio.paused);
    btn.querySelector('.icon').textContent = audio.paused ? '▶' : '⏸';
    btn.setAttribute('aria-label', audio.paused ? 'Reproducir música de fondo' : 'Pausar música de fondo');
  }

  function safePlay(){
    if(triedAutoplay) return;
    triedAutoplay = true;
    audio.volume = 0.35;              // volumen inicial suave
    audio.play().then(updateBtn).catch(() => {
      // Silencioso hasta interacción; no hacer nada
    });
  }

  // Primer gesto del usuario -> intentar play
  ['click','keydown','touchstart','scroll'].forEach(evt =>
    window.addEventListener(evt, safePlay, { once:true, passive:true })
  );

  btn.addEventListener('click', () => {
    if(audio.paused){ audio.play().then(updateBtn); }
    else{ audio.pause(); updateBtn(); }
  });

  // Por si el usuario usa controles del SO
  audio.addEventListener('play', updateBtn);
  audio.addEventListener('pause', updateBtn);
})();

const icons = {
  instagram: `<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7m5 3a5 5 0 1 1 0 10a5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6a3 3 0 0 0 0-6m5.5-2.25a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5z"/></svg>`,
  github: `<svg viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.41-4.04-1.41c-.55-1.39-1.34-1.76-1.34-1.76c-1.09-.75.08-.73.08-.73c1.2.08 1.84 1.24 1.84 1.24c1.07 1.83 2.81 1.3 3.49.99c.11-.78.42-1.3.76-1.6c-2.67-.3-5.47-1.33-5.47-5.93c0-1.31.47-2.38 1.24-3.22c-.12-.3-.54-1.52.12-3.18c0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23c.66 1.66.24 2.88.12 3.18c.77.84 1.23 1.91 1.23 3.22c0 4.61-2.81 5.63-5.49 5.93c.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5z"/></svg>`,
  discord: `<svg viewBox="0 0 24 24"><path d="M20.3 4.4A16.7 16.7 0 0 0 16.2 3l-.2.4c1.5.4 2.2 1 2.2 1s-1.8-1-5.4-1s-5.4 1-5.4 1s.7-.6 2.2-1L9.4 3a16.7 16.7 0 0 0-4.1 1.4C2.7 8.3 2 12.1 2.4 15.9c1.7 1.3 3.4 2 5 2.5l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3c3.3 1.5 6.8 1.5 10 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8c1.6-.5 3.3-1.2 5-2.5c.5-4.4-.8-8.1-2.7-11.5zM8.7 13.7c-1 0-1.8-.9-1.8-2s.8-2 1.8-2s1.8.9 1.8 2s-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2s1.8.9 1.8 2s-.8 2-1.8 2z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2A31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>`,
  link: `<svg viewBox="0 0 24 24"><path d="M3.9 12a5 5 0 0 1 5-5h4v2h-4a3 3 0 0 0 0 6h4v2h-4a5 5 0 0 1-5-5zm6 1v-2h4v2h-4zm1-6h4a5 5 0 0 1 0 10h-4v-2h4a3 3 0 0 0 0-6h-4V7z"/></svg>`
};

const $ = (id) => document.getElementById(id);

function aplicarConfig() {
  document.body.dataset.theme = config.temaInicial;
  $("name").textContent = config.nome;
  $("bio").textContent = config.bio;
  $("username").textContent = config.usuario;
  $("activity").textContent = config.atividade;
  $("avatar").src = config.avatar;

  document.querySelectorAll(".mini-status img").forEach(img => img.src = config.avatar);

  const iconsArea = $("iconsArea");
  const linksArea = $("linksArea");

  config.links.forEach(link => {
    const iconA = document.createElement("a");
    iconA.href = link.url;
    iconA.target = "_blank";
    iconA.className = "icon-link";
    iconA.title = link.nome;
    iconA.innerHTML = icons[link.icone] || icons.link;
    iconsArea.appendChild(iconA);

    const card = document.createElement("a");
    card.href = link.url;
    card.target = "_blank";
    card.className = "link-card";
    card.innerHTML = `
      <span class="small-icon">${icons[link.icone] || icons.link}</span>
      <div>
        <strong>${link.nome}</strong>
        <span>${link.texto}</span>
      </div>
      <span>↗</span>
    `;
    linksArea.appendChild(card);
  });
}

function iniciarContador() {
  let visitas = Number(localStorage.getItem("visitasBioPremium") || 0);
  visitas++;
  localStorage.setItem("visitasBioPremium", visitas);
  $("visitorCount").textContent = visitas;
}

function relogioTempoReal() {
  setInterval(() => {
    const agora = new Date();
    $("clock").textContent = agora.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }, 1000);
}

function statusTempoReal() {
  setInterval(() => {
    const agora = new Date();
    const hora = agora.getHours();
    if (hora >= 6 && hora < 12) $("liveStatus").textContent = "Online pela manhã";
    else if (hora >= 12 && hora < 18) $("liveStatus").textContent = "Online agora";
    else $("liveStatus").textContent = "Online à noite";
  }, 1000);
}

function cursorPersonalizado() {
  const dot = $("cursorDot");
  const outline = $("cursorOutline");

  window.addEventListener("mousemove", (e) => {
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";

    outline.style.left = e.clientX + "px";
    outline.style.top = e.clientY + "px";
  });
}

function temas() {
  const lista = ["dark", "blue", "purple", "green"];
  let index = lista.indexOf(config.temaInicial);

  $("themeBtn").addEventListener("click", () => {
    index = (index + 1) % lista.length;
    document.body.dataset.theme = lista[index];
  });
}

function musica() {
  const audio = $("music");
  const btn = $("soundBtn");
  audio.volume = config.volume;

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = "🔊";
    } else {
      audio.pause();
      btn.textContent = "🔇";
    }
  });

  $("enterScreen").addEventListener("click", () => {
    $("enterScreen").classList.add("hidden");
    if (config.musicaAtiva) {
      audio.play().then(() => btn.textContent = "🔊").catch(() => btn.textContent = "🔇");
    }
  });
}

function loading() {
  setTimeout(() => {
    $("loader").classList.add("hidden");
  }, 1200);
}

function particulas() {
  const canvas = $("particles");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  }

  function create() {
    particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + .5,
      s: Math.random() * .6 + .2
    }));
  }

  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "rgba(255,255,255,.45)";
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.y += p.s;
      if (p.y > canvas.height) {
        p.y = -5;
        p.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(draw);
  }

  resize();
  create();
  draw();
  window.addEventListener("resize", () => {
    resize();
    create();
  });
}

aplicarConfig();
iniciarContador();
relogioTempoReal();
statusTempoReal();
cursorPersonalizado();
temas();
musica();
loading();
particulas();

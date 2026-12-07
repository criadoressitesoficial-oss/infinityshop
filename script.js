(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // RODAPÉ (ANO ATUAL) E NAVEGAÇÃO SUAVE ENTRE SEÇÕES
  // ---------------------------------------------------------------------------
  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const sectionLinks = document.querySelectorAll('a[href^="#"]');
  sectionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ---------------------------------------------------------------------------
  // SEÇÃO 01 (HERO): TÍTULO DIGITANDO E APAGANDO DE FORMA CONTÍNUA
  // ---------------------------------------------------------------------------
  const typewriterEl = document.getElementById("typewriterText");
  const phrases = [
    "Criação de Sites e Landing Pages",
    "Websites e Páginas que Geram Clientes",
    "Presença Digital de Alta Conversão"
  ];
  let phraseIdx = 0;
  let charIdx = phrases[0].length;
  let deleting = true;
  let typewriterTimer = null;

  function tickTypewriter() {
    if (!typewriterEl) return;
    const current = phrases[phraseIdx];

    if (!deleting) {
      charIdx = Math.min(current.length, charIdx + 1);
      typewriterEl.textContent = current.slice(0, charIdx);

      if (charIdx === current.length) {
        deleting = true;
        typewriterTimer = setTimeout(tickTypewriter, 2200);
        return;
      }
      typewriterTimer = setTimeout(tickTypewriter, 52);
    } else {
      charIdx = Math.max(0, charIdx - 1);
      typewriterEl.textContent = current.slice(0, charIdx);

      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        typewriterTimer = setTimeout(tickTypewriter, 420);
        return;
      }
      typewriterTimer = setTimeout(tickTypewriter, 28);
    }
  }

  if (typewriterEl) {
    typewriterTimer = setTimeout(tickTypewriter, 1600);
  }

  // ---------------------------------------------------------------------------
  // SEÇÃO 01 (HERO): ESFERA DE PARTÍCULAS EM VOLTA DA LOGO (#particleOrbCanvas)
  // ---------------------------------------------------------------------------
  const orbCanvas = document.getElementById("particleOrbCanvas");
  let orbAnimId = null;

  if (orbCanvas) {
    const ctx = orbCanvas.getContext("2d");
    const cx = orbCanvas.width / 2;
    const cy = orbCanvas.height / 2;
    const outerRadius = 146;
    const innerRingRadius = 80;
    const dotCount = 920;
    const colors = ["#38bdf8", "#a855f7", "#ec4899", "#22d3ee", "#818cf8", "#34d399"];

    const dots = [];
    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * 2.39996323;
      const startOffset = (i % 9) * 1.1;
      dots.push({
        dx: Math.cos(theta) * rAtY,
        dy: y,
        dz: Math.sin(theta) * rAtY,
        color: colors[i % colors.length],
        size: 1.15 + (i % 4) * 0.52,
        startR: innerRingRadius + startOffset,
        cycle: (i * 0.19) % 1,
        speed: 0.0045 + (i % 6) * 0.0012
      });
    }

    let angleY = 0;
    let angleZ = 0;
    const tiltX = 0.36;

    function renderOrb() {
      if (!ctx) return;
      ctx.clearRect(0, 0, orbCanvas.width, orbCanvas.height);
      angleY += 0.0085;
      angleZ += 0.0022;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.cycle = (d.cycle + d.speed) % 1;
        const currentR = d.startR + d.cycle * (outerRadius - d.startR);

        const px3 = d.dx * currentR;
        const py3 = d.dy * currentR;
        const pz3 = d.dz * currentR;

        const x1 = px3 * cosY - pz3 * sinY;
        const z1 = pz3 * cosY + px3 * sinY;
        const y2 = py3 * cosX - z1 * sinX;
        const z2 = z1 * cosX + py3 * sinX;

        const x3 = x1 * cosZ - y2 * sinZ;
        const y3 = y2 * cosZ + x1 * sinZ;

        const scale = 320 / (320 - z2);
        const px = cx + x3 * scale;
        const py = cy + y3 * scale;

        const dist2D = Math.hypot(px - cx, py - cy);
        if (dist2D < d.startR * 0.95) continue;

        const edgeFade = d.cycle < 0.12
          ? d.cycle / 0.12
          : d.cycle > 0.85
            ? Math.max(0, (1 - d.cycle) / 0.15)
            : 1;

        const depthAlpha = Math.max(0.25, Math.min(0.95, (z2 + outerRadius) / (outerRadius * 2)));

        ctx.globalAlpha = Math.min(0.96, depthAlpha * edgeFade);
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(px, py, d.size * scale * (0.75 + d.cycle * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      orbAnimId = requestAnimationFrame(renderOrb);
    }

    renderOrb();
  }

  // ---------------------------------------------------------------------------
  // FUNDO ESPACIAL: ESTRELAS BRILHANTES E ESTRELAS CADENTES (#spaceCanvas)
  // ---------------------------------------------------------------------------
  const spaceCanvas = document.getElementById("spaceCanvas");
  let spaceAnimId = null;
  let shootingStarInterval = null;

  if (spaceCanvas) {
    const sctx = spaceCanvas.getContext("2d");
    let stars = [];
    let shootingStars = [];

    function resizeSpace() {
      spaceCanvas.width = window.innerWidth;
      spaceCanvas.height = window.innerHeight;
      const area = spaceCanvas.width * spaceCanvas.height;
      const count = Math.min(130, Math.max(40, Math.floor(area / 9500)));

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * spaceCanvas.width,
        y: Math.random() * spaceCanvas.height,
        r: Math.random() * 1.5 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.03
      }));
    }

    function spawnShootingStar() {
      if (!spaceCanvas.width || !spaceCanvas.height) return;
      shootingStars.push({
        x: Math.random() * spaceCanvas.width * 0.8,
        y: Math.random() * spaceCanvas.height * 0.45,
        vx: 7 + Math.random() * 5,
        vy: 3.5 + Math.random() * 3,
        life: 1
      });
    }

    resizeSpace();
    window.addEventListener("resize", resizeSpace);
    shootingStarInterval = setInterval(spawnShootingStar, 2600);

    function renderSpace() {
      if (!sctx) return;
      sctx.clearRect(0, 0, spaceCanvas.width, spaceCanvas.height);

      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        st.phase += st.speed;
        const glow = 0.3 + ((Math.sin(st.phase) + 1) / 2) * 0.55;
        sctx.fillStyle = `rgba(226, 248, 255, ${glow.toFixed(2)})`;
        sctx.beginPath();
        sctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        sctx.fill();
      }

      shootingStars = shootingStars.filter((ss) => ss.life > 0.02);
      for (let j = 0; j < shootingStars.length; j++) {
        const ss = shootingStars[j];
        const tailX = ss.x - ss.vx * 9;
        const tailY = ss.y - ss.vy * 9;
        const grad = sctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        grad.addColorStop(0, `rgba(103, 232, 249, ${ss.life})`);
        grad.addColorStop(1, "rgba(103, 232, 249, 0)");

        sctx.strokeStyle = grad;
        sctx.lineWidth = 2;
        sctx.beginPath();
        sctx.moveTo(ss.x, ss.y);
        sctx.lineTo(tailX, tailY);
        sctx.stroke();

        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life *= 0.96;
      }

      spaceAnimId = requestAnimationFrame(renderSpace);
    }

    renderSpace();
  }

  window.addEventListener("beforeunload", () => {
    if (orbAnimId) cancelAnimationFrame(orbAnimId);
    if (spaceAnimId) cancelAnimationFrame(spaceAnimId);
    if (shootingStarInterval) clearInterval(shootingStarInterval);
    if (typewriterTimer) clearTimeout(typewriterTimer);
  });

  // ---------------------------------------------------------------------------
  // SEÇÃO 02: CARROSSEL DE PROJETOS NO NOTEBOOK (AUTOMÁTICO + SETAS)
  // ---------------------------------------------------------------------------
  const laptopSlides = document.getElementById("laptopSlides");
  const laptopShowcase = document.querySelector(".laptop-showcase");
  const slideItems = laptopSlides ? Array.from(laptopSlides.querySelectorAll(".laptop-slide")) : [];
  const totalProjects = slideItems.length;
  let projectIndex = 0;
  let laptopInterval = null;
  const LAPTOP_DELAY = 2600;

  function renderLaptopSlide() {
    if (!laptopSlides || !totalProjects) return;
    laptopSlides.style.transform = `translateX(-${projectIndex * 100}%)`;
    slideItems.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === projectIndex);
    });
  }

  function nextLaptopSlide() {
    if (!totalProjects) return;
    projectIndex = (projectIndex + 1) % totalProjects;
    renderLaptopSlide();
  }

  function prevLaptopSlide() {
    if (!totalProjects) return;
    projectIndex = (projectIndex - 1 + totalProjects) % totalProjects;
    renderLaptopSlide();
  }

  function startLaptopAuto() {
    stopLaptopAuto();
    if (totalProjects > 1) {
      laptopInterval = setInterval(nextLaptopSlide, LAPTOP_DELAY);
    }
  }

  function stopLaptopAuto() {
    if (laptopInterval) {
      clearInterval(laptopInterval);
      laptopInterval = null;
    }
  }

  renderLaptopSlide();
  startLaptopAuto();

  const prevProjBtn = document.getElementById("prevProjectBtn");
  const nextProjBtn = document.getElementById("nextProjectBtn");

  if (prevProjBtn) {
    prevProjBtn.addEventListener("click", () => {
      prevLaptopSlide();
      startLaptopAuto();
    });
  }

  if (nextProjBtn) {
    nextProjBtn.addEventListener("click", () => {
      nextLaptopSlide();
      startLaptopAuto();
    });
  }

  if (laptopShowcase) {
    laptopShowcase.addEventListener("mouseenter", stopLaptopAuto);
    laptopShowcase.addEventListener("mouseleave", startLaptopAuto);
  }

  // ---------------------------------------------------------------------------
  // SEÇÕES 03, 05, 08 E 12: VÍDEOS SILENCIOSOS EM LOOP
  // ---------------------------------------------------------------------------
  const pageVideos = document.querySelectorAll("section video");
  pageVideos.forEach((video) => {
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  });

  // ---------------------------------------------------------------------------
  // SEÇÃO 13: DEPOIMENTOS NO WHATSAPP (10 CONVERSAS, CONTROLE MANUAL)
  // ---------------------------------------------------------------------------
  const chats = [
    {
      name: "Mariana Tavares",
      messages: [
        { dir: "received", text: "Fala mano! Só queria agradecer pela criação do nosso site e da página. Tudo funcionando certinho e passando muita confiança.", time: "18:30" },
        { dir: "sent", text: "Fala meu nobre! Ficou top demais. A página foi feita sob medida para apresentar o negócio e facilitar o contato.", time: "18:32" },
        { dir: "received", text: "O visual chamou muita atenção dos clientes logo no primeiro dia. Recomendo demais o trabalho!", time: "18:35" },
        { dir: "sent", text: "Muito obrigado pela confiança! Precisando de qualquer ajuste ou nova página, é só chamar.", time: "18:36" }
      ]
    },
    {
      name: "Henrique Andrade",
      messages: [
        { dir: "received", text: "Cara, a landing page nova ficou muito boa. Agora quando mando o link para o cliente, ele já vê tudo organizado.", time: "09:44" },
        { dir: "sent", text: "Esse é o objetivo! Ter uma página própria evita ficar mandando um monte de mensagem solta.", time: "09:44" },
        { dir: "received", text: "E o botão direto para o WhatsApp ajudou bastante a puxar conversa de gente interessada.", time: "09:44" },
        { dir: "sent", text: "Show! Seguimos firmes para o que você precisar.", time: "09:44" }
      ]
    },
    {
      name: "Eduardo Nogueira",
      messages: [
        { dir: "received", text: "Bom dia! A página do escritório ficou muito séria e clara, os clientes já chegam sabendo como funciona o atendimento.", time: "10:12" },
        { dir: "sent", text: "Bom dia! Fico feliz que tenha gostado. A ideia foi passar credibilidade logo nos primeiros segundos.", time: "10:15" },
        { dir: "received", text: "Já tivemos vários contatos pelo botão direto no celular hoje mesmo.", time: "10:18" },
        { dir: "sent", text: "Excelente resultado! Qualquer novidade que queira adicionar, é só falar.", time: "10:20" }
      ]
    },
    {
      name: "Bianca Monteiro",
      messages: [
        { dir: "received", text: "Oi! O pessoal elogiou muito o visual da página nova, ficou super chique e fácil de ver no celular.", time: "14:05" },
        { dir: "sent", text: "Oi Bianca! Ficou show mesmo, deixamos tudo bem leve e com o botão de agendamento sempre à mão.", time: "14:07" },
        { dir: "received", text: "Agora mando só o link na bio e já vem gente perguntar horário disponível.", time: "14:10" },
        { dir: "sent", text: "Isso facilita demais o dia a dia! Tamo junto sempre.", time: "14:11" }
      ]
    },
    {
      name: "Thiago Peixoto",
      messages: [
        { dir: "received", text: "Fala, ficou muito bom o site! O cliente olha os projetos e já pede orçamento com muito mais confiança.", time: "16:22" },
        { dir: "sent", text: "Fala Thiago! Quando o projeto é bem apresentado, a conversa já começa em outro nível.", time: "16:24" },
        { dir: "received", text: "Ajudou demais na apresentação do nosso trabalho sob medida.", time: "16:27" },
        { dir: "sent", text: "Top demais! Se precisar de ajustes ou novas páginas, pode chamar.", time: "16:28" }
      ]
    },
    {
      name: "Tatiane Rezende",
      messages: [
        { dir: "received", text: "Olá, passamos para agradecer pela entrega da página. Ficou organizada, limpa e passou muita segurança.", time: "11:40" },
        { dir: "sent", text: "Olá Tatiane! Muito obrigado pelo retorno. Cuidamos de cada detalhe para deixar a navegação simples.", time: "11:43" },
        { dir: "received", text: "Ficou bem melhor para apresentar nossos serviços aos clientes.", time: "11:46" },
        { dir: "sent", text: "Que bom saber! Estamos à disposição sempre que precisar.", time: "11:48" }
      ]
    },
    {
      name: "Gustavo Freitas",
      messages: [
        { dir: "received", text: "E aí, o site ficou show! A galera achou muito prático clicar e já falar direto no WhatsApp.", time: "17:15" },
        { dir: "sent", text: "E aí Gustavo! O caminho curto até o WhatsApp faz toda diferença para não perder cliente no meio do caminho.", time: "17:17" },
        { dir: "received", text: "Ficou top demais, valeu pela atenção em cada ajuste.", time: "17:20" },
        { dir: "sent", text: "Eu que agradeço pela confiança! Sucesso aí na operação.", time: "17:22" }
      ]
    },
    {
      name: "Larissa Campos",
      messages: [
        { dir: "received", text: "Oi! Amei a landing page nova, ficou tudo muito bem alinhado com a cara da loja.", time: "15:08" },
        { dir: "sent", text: "Oi Larissa! Que bom que curtiu! Montamos tudo pensando na identidade da marca e na clareza das informações.", time: "15:10" },
        { dir: "received", text: "As clientes abrem no celular super rápido e já chamam.", time: "15:14" },
        { dir: "sent", text: "Perfeito! Qualquer atualização que precisar, é só avisar.", time: "15:15" }
      ]
    },
    {
      name: "Rodrigo Vasconcelos",
      messages: [
        { dir: "received", text: "Fala, a estrutura da página ficou excelente. Bem direta, sem enrolação e com ótimo visual.", time: "08:50" },
        { dir: "sent", text: "Fala Rodrigo! Essa clareza ajuda muito quem chega para entender o serviço rápido e tomar decisão.", time: "08:53" },
        { dir: "received", text: "Já estou usando o link em todas as divulgações.", time: "08:55" },
        { dir: "sent", text: "Show de bola! Seguimos à disposição.", time: "08:56" }
      ]
    },
    {
      name: "Natália Borges",
      messages: [
        { dir: "received", text: "Ficou incrível a página! Passou muito mais profissionalismo na hora de fechar orçamento.", time: "19:02" },
        { dir: "sent", text: "Muito obrigado, Natália! Ter uma página própria eleva muito a percepção do seu trabalho.", time: "19:05" },
        { dir: "received", text: "O atendimento ficou bem mais organizado por causa disso.", time: "19:08" },
        { dir: "sent", text: "Fico demais feliz com o resultado! Conte sempre com a Precision Digital.", time: "19:10" }
      ]
    }
  ];

  let chatIdx = 0;
  const waNameEl = document.getElementById("waClientName");
  const waThreadEl = document.getElementById("waThread");
  const waAvatarEl = document.querySelector(".wa-avatar");

  function getInitials(fullName) {
    const parts = String(fullName || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "PD";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderChat() {
    if (!waNameEl || !waThreadEl || !chats.length) return;
    const currentChat = chats[chatIdx];
    waNameEl.textContent = currentChat.name;

    if (waAvatarEl) {
      waAvatarEl.textContent = getInitials(currentChat.name);
    }

    waThreadEl.innerHTML = currentChat.messages
      .map(
        (msg) =>
          `<div class="wa-bubble ${msg.dir}">${msg.text}<small>${msg.time}</small></div>`
      )
      .join("");
  }

  renderChat();

  const prevChatBtn = document.getElementById("prevChatBtn");
  const nextChatBtn = document.getElementById("nextChatBtn");

  if (prevChatBtn) {
    prevChatBtn.addEventListener("click", () => {
      if (!chats.length) return;
      chatIdx = (chatIdx - 1 + chats.length) % chats.length;
      renderChat();
    });
  }

  if (nextChatBtn) {
    nextChatBtn.addEventListener("click", () => {
      if (!chats.length) return;
      chatIdx = (chatIdx + 1) % chats.length;
      renderChat();
    });
  }
})();
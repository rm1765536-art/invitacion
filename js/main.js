// ===== NIEVE DORADA Y BLANCA =====
const canvas = document.getElementById("nieve");
const ctx = canvas.getContext("2d");

let copos = [];

function ajustarCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  crearNieve();
}

function crearNieve() {
  copos = [];

  for (let i = 0; i < 150; i++) {
    copos.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radio: Math.random() * 3 + 0.8,
      velocidad: Math.random() * 1.6 + 0.5,
      movimiento: Math.random() * 1.2 - 0.6,
      dorado: Math.random() > 0.55,
      brillo: Math.random() * Math.PI * 2
    });
  }
}

function animarNieve() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  copos.forEach(copo => {
    copo.brillo += 0.04;

    const opacidad = 0.45 + Math.abs(Math.sin(copo.brillo)) * 0.55;

    ctx.beginPath();
    ctx.arc(copo.x, copo.y, copo.radio, 0, Math.PI * 2);

    if (copo.dorado) {
      ctx.fillStyle = `rgba(232, 199, 102, ${opacidad})`;
      ctx.shadowColor = "rgba(232, 199, 102, 0.95)";
      ctx.shadowBlur = 10;
    } else {
      ctx.fillStyle = `rgba(255, 255, 255, ${opacidad})`;
      ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
      ctx.shadowBlur = 7;
    }

    ctx.fill();
    ctx.shadowBlur = 0;

    copo.y += copo.velocidad;
    copo.x += copo.movimiento + Math.sin(copo.brillo) * 0.35;

    if (copo.y > canvas.height + 10) {
      copo.y = -10;
      copo.x = Math.random() * canvas.width;
    }

    if (copo.x > canvas.width + 10) {
      copo.x = -10;
    }

    if (copo.x < -10) {
      copo.x = canvas.width + 10;
    }
  });

  requestAnimationFrame(animarNieve);
}

ajustarCanvas();
animarNieve();

window.addEventListener("resize", ajustarCanvas);

// ===== BRILLOS AL TOCAR LA PANTALLA =====
document.addEventListener("click", function (e) {
  for (let i = 0; i < 18; i++) {
    const estrella = document.createElement("div");
    estrella.textContent = ["✨", "❄", "⭐", "🏀"][Math.floor(Math.random() * 4)];

    estrella.style.position = "fixed";
    estrella.style.left = e.clientX + "px";
    estrella.style.top = e.clientY + "px";
    estrella.style.fontSize = Math.random() * 16 + 14 + "px";
    estrella.style.zIndex = "50";
    estrella.style.pointerEvents = "none";
    estrella.style.transition = "all 1.4s ease-out";

    document.body.appendChild(estrella);

    const moverX = Math.random() * 220 - 110;
    const moverY = Math.random() * -190 - 40;

    setTimeout(() => {
      estrella.style.transform =
        `translate(${moverX}px, ${moverY}px) rotate(320deg) scale(1.4)`;
      estrella.style.opacity = "0";
    }, 30);

    setTimeout(() => estrella.remove(), 1450);
  }
});
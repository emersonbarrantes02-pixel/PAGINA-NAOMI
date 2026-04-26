function mostrar(seccion) {
  let contenidos = document.querySelectorAll('.contenido');

  contenidos.forEach(c => {
    c.style.display = 'none';
  });

  document.getElementById(seccion).style.display = 'block';
}

window.onload = function () {
  mostrar('inicio');
};

// 🎥 VIDEO CLICK PLAY / PAUSE
const video = document.getElementById("miVideo");

if (video) {
  video.addEventListener("click", function () {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  });
}

// 💖 CORAZONES FLOTANTES
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (2 + Math.random() * 3) + "s";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 300);

// 🔐 MODAL (si lo usas en otra parte)
function pedirClave() {
  document.getElementById("modal").style.display = "flex";
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}
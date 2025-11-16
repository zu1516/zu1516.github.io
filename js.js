document.addEventListener("DOMContentLoaded", () => {
  const btnHamburger = document.getElementById("hamburgerBtn");
  const menu = document.getElementById("menu");
  const links = document.querySelectorAll(".menu ul li a");

  if (!btnHamburger || !menu) return;

  let scrollPosition = 0;

  const openMenu = () => {
    scrollPosition = window.scrollY; // Guardar scroll actual
    document.body.style.position = "fixed"; 
    document.body.style.width = "100%";

    menu.style.display = "flex";
    menu.setAttribute("aria-hidden", "false");
    btnHamburger.classList.add("active");
  };

  const closeMenu = () => {
    menu.style.display = "none";
    menu.setAttribute("aria-hidden", "true");
    btnHamburger.classList.remove("active");

    // Restaurar scroll
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollPosition);
  };

  // Alternar menú con el botón
  btnHamburger.addEventListener("click", () => {
    menu.style.display === "flex" ? closeMenu() : openMenu();
  });

  // Cerrar al hacer clic en enlaces
  links.forEach(link => link.addEventListener("click", closeMenu));
});




const blobs = document.querySelectorAll('.blob');

// Guardamos la posición objetivo del cursor
let mouseX = 0;
let mouseY = 0;

// Guardamos la posición actual de cada blob
const blobPositions = Array.from(blobs).map(() => ({ x: 0, y: 0 }));

// Escuchamos el movimiento del cursor
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Función de animación
function animate() {
  blobs.forEach((blob, i) => {
    // Suavizamos el movimiento usando interpolación
    blobPositions[i].x += (mouseX - blobPositions[i].x) * 0.2 * (i + 1) * 0.1;
    blobPositions[i].y += (mouseY - blobPositions[i].y) * 0.2 * (i + 1) * 0.1;

    blob.style.transform = `translate(${blobPositions[i].x - window.innerWidth / 2}px, ${blobPositions[i].y - window.innerHeight / 2}px)`;
  });

  requestAnimationFrame(animate);
}

// Iniciamos la animación
animate();

"use strict";
const ensayo = document.querySelector("#manifiesto");
const menos = document.querySelector("#menos");
const mas = document.querySelector("#mas");
const fondo = document.querySelector("#papel");
const estado = document.querySelector("#anuncio");
const visor = document.querySelector("#visor");
const imagen = visor.querySelector("img");
let escala = 100;
function ajustar(delta) {
  escala = Math.max(90, Math.min(155, escala + delta));
  ensayo.style.setProperty("--escala", escala / 100);
  menos.disabled = escala === 90;
  mas.disabled = escala === 155;
  estado.textContent = "Tamaño del texto al " + escala + " por ciento.";
}
menos.addEventListener("click", () => ajustar(-5));
mas.addEventListener("click", () => ajustar(5));
fondo.addEventListener("click", () => {
  const blanco = ensayo.classList.toggle("papel");
  fondo.setAttribute("aria-pressed", String(blanco));
  fondo.querySelector("span").textContent = blanco ? "Fondo oscuro" : "Fondo claro";
});
document.querySelector(".opciones").hidden = false;
if (typeof visor.showModal === "function") {
  for (const link of document.querySelectorAll("a[data-cover]")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      imagen.src = link.href;
      imagen.alt = link.querySelector("img").alt;
      visor.showModal();
    });
  }
  visor.addEventListener("click", event => {
    if (event.target === visor) visor.close();
  });
}

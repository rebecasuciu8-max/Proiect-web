const imagineMare = document.querySelector("#imagine-mare");
const legenda = document.querySelector("#legenda");
const miniaturi = document.querySelectorAll(".miniaturi img");

for (const miniatura of miniaturi) {
  miniatura.addEventListener("click", () => {
    imagineMare.src = miniatura.src;
    imagineMare.alt = miniatura.alt;
    legenda.textContent = miniatura.alt;

    for (const imagine of miniaturi) {
      imagine.classList.remove("activa");
    }

    miniatura.classList.add("activa");
  });
}

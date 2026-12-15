const butonDetalii = document.querySelector("#buton-detalii");
const detalii = document.querySelector("#detalii");
const butonApreciere = document.querySelector("#buton-apreciere");
const aprecieri = document.querySelector("#aprecieri");

butonDetalii.addEventListener("click", () => {
  const ascuns = detalii.classList.toggle("ascuns");

  if (ascuns) {
    butonDetalii.textContent = "Arată detalii";
  } else {
    butonDetalii.textContent = "Ascunde detaliile";
  }

  butonDetalii.setAttribute("aria-expanded", !ascuns);
});

butonApreciere.addEventListener("click", () => {
  aprecieri.textContent = Number(aprecieri.textContent) + 1;

  butonApreciere.classList.add("apreciat");
});

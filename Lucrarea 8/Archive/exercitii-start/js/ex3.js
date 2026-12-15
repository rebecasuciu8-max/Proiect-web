function citeste(cheie, implicit) {
  try {
    const text = localStorage.getItem(cheie);
    return text === null ? implicit : JSON.parse(text);
  } catch (eroare) {
    return implicit;
  }
}

function salveaza(cheie, valoare) {
  try {
    localStorage.setItem(cheie, JSON.stringify(valoare));
  } catch (eroare) {
    console.warn("Nu s-a putut salva:", eroare);
  }
}

const afisareVizite = document.querySelector("#vizite");
const butonTema = document.querySelector("#buton-tema");
const butonReseteaza = document.querySelector("#reseteaza");

function afiseazaPrimaVizita() {
  afisareVizite.textContent = "Bine ai venit! Este prima ta vizită.";
}

function afiseazaVizite(numar) {
  if (numar === 1) {
    afiseazaPrimaVizita();
  } else {
    afisareVizite.textContent = `Aceasta este vizita nr. ${numar}.`;
  }
}

let vizite = Number(citeste("vizite", 0)) + 1;

salveaza("vizite", vizite);

afiseazaVizite(vizite);

const temaSalvata = citeste("tema", "luminos");

document.body.classList.toggle("intunecat", temaSalvata === "intunecat");

butonTema.addEventListener("click", () => {
  const intunecat = document.body.classList.toggle("intunecat");

  salveaza("tema", intunecat ? "intunecat" : "luminos");
});

butonReseteaza.addEventListener("click", () => {
  try {
    localStorage.removeItem("vizite");
    localStorage.removeItem("tema");
  } catch (eroare) {
    console.warn("Nu s-au putut șterge datele:", eroare);
  }

  document.body.classList.remove("intunecat");

  afiseazaPrimaVizita();
});
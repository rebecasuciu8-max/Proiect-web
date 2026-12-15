const container = document.querySelector("#animale");
const total = document.querySelector("#total");
const butoane = document.querySelectorAll(".filtru");
const cautare = document.querySelector("#cauta");
const doarDisponibile = document.querySelector("#doar-disponibile");

const numeSpecii = {
  caine: "Câine",
  pisica: "Pisică",
  iepure: "Iepure",
};

function creeazaCard(animal) {
  const specie = numeSpecii[animal.specie];
  const varsta = animal.varsta === 1 ? "1 an" : `${animal.varsta} ani`;
  const insigna = animal.adoptat
    ? `<span class="insigna adoptat">Adoptat</span>`
    : `<span class="insigna">Disponibil</span>`;

  return `
        <article class="animal ${animal.specie}">
            <div class="initiala">${animal.nume[0]}</div>
            <h2>${animal.nume}</h2>
            <p>${specie} · ${varsta}</p>
            ${insigna}
        </article>
    `;
}

let specieAleasa = "toate";

function afiseaza(lista) {
  if (lista.length === 0) {
    container.innerHTML = "";
    total.textContent = "Niciun animal nu corespunde căutării.";
  } else {
    container.innerHTML = lista.map(creeazaCard).join("");
    total.textContent = `${lista.length} rezultate`;
  }
}

function aplicaFiltrele() {
  const text = cautare.value.trim().toLowerCase();

  const rezultat = animale.filter((animal) => {
    const specieOk = specieAleasa === "toate" || animal.specie === specieAleasa;
    const numeOk = animal.nume.toLowerCase().includes(text);
    const disponibilOk = !doarDisponibile.checked || !animal.adoptat;

    return specieOk && numeOk && disponibilOk;
  });

  afiseaza(rezultat);
}

for (const buton of butoane) {
  buton.addEventListener("click", () => {
    specieAleasa = buton.dataset.specie;

    for (const b of butoane) {
      b.classList.remove("activ");
    }

    buton.classList.add("activ");
    aplicaFiltrele();
  });
}

cautare.addEventListener("input", aplicaFiltrele);

doarDisponibile.addEventListener("change", aplicaFiltrele);

aplicaFiltrele();

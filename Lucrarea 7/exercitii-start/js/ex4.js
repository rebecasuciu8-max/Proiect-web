const container = document.querySelector("#animale");
const total = document.querySelector("#total");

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

container.innerHTML = animale.map(creeazaCard).join("");

const disponibile = animale.filter((animal) => !animal.adoptat).length;

total.textContent = `${animale.length} animale, dintre care ${disponibile} caută o familie.`;

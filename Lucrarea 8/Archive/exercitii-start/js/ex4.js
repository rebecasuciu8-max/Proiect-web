const produse = [
  { id: 1, nume: "Espresso", pret: 9 },
  { id: 2, nume: "Flat white", pret: 14 },
  { id: 3, nume: "Latte cu caramel", pret: 16 },
  { id: 4, nume: "Croissant", pret: 8 },
  { id: 5, nume: "Cheesecake", pret: 18 },
];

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
    console.warn("Nu s-a putut salva coșul:", eroare);
  }
}

const listaProduse = document.querySelector("#produse");
const listaCos = document.querySelector("#cos");
const totalAfisat = document.querySelector("#total");
const butonGoleste = document.querySelector("#goleste");

let cos = citeste("cos", []);

if (!Array.isArray(cos)) {
  cos = [];
}

function afiseazaProduse() {
  listaProduse.innerHTML = "";

  for (const produs of produse) {
    const articol = document.createElement("article");
    articol.className = "produs";

    const titlu = document.createElement("h3");
    titlu.textContent = produs.nume;

    const pret = document.createElement("p");
    pret.textContent = `${produs.pret} lei`;

    const buton = document.createElement("button");
    buton.type = "button";
    buton.textContent = "Adaugă în coș";
    buton.dataset.id = produs.id;

    articol.append(titlu, pret, buton);

    listaProduse.append(articol);
  }
}

function afiseazaCos() {
  listaCos.innerHTML = "";

  let total = 0;

  for (const linie of cos) {
    const produs = produse.find((p) => p.id === linie.id);

    if (!produs) {
      continue;
    }

    const subtotal = produs.pret * linie.cantitate;

    total += subtotal;

    const element = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = `${produs.nume} × ${linie.cantitate} — ${subtotal} lei`;

    const buton = document.createElement("button");
    buton.type = "button";
    buton.textContent = "Scoate";
    buton.dataset.id = linie.id;

    element.append(text, buton);

    listaCos.append(element);
  }

  if (cos.length === 0) {
    totalAfisat.textContent = "Coșul este gol.";
  } else {
    totalAfisat.textContent = `Total: ${total} lei`;
  }
}

listaProduse.addEventListener("click", (eveniment) => {
  const buton = eveniment.target.closest("button");

  if (!buton) {
    return;
  }

  const id = Number(buton.dataset.id);

  const linie = cos.find((l) => l.id === id);

  if (linie) {
    linie.cantitate++;
  } else {
    cos.push({
      id: id,
      cantitate: 1,
    });
  }

  salveaza("cos", cos);

  afiseazaCos();
});

listaCos.addEventListener("click", (eveniment) => {
  const buton = eveniment.target.closest("button");

  if (!buton) {
    return;
  }

  const id = Number(buton.dataset.id);

  const linie = cos.find((l) => l.id === id);

  if (linie) {
    linie.cantitate--;

    if (linie.cantitate === 0) {
      cos = cos.filter((l) => l.id !== id);
    }
  }

  salveaza("cos", cos);

  afiseazaCos();
});

butonGoleste.addEventListener("click", () => {
  cos = [];

  salveaza("cos", cos);

  afiseazaCos();
});

afiseazaProduse();
afiseazaCos();
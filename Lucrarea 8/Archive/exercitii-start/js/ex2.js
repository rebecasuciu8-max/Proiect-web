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
    console.warn("Nu s-au putut salva sarcinile:", eroare);
  }
}

const formular = document.querySelector("#formular");
const campText = document.querySelector("#text");
const campPrioritate = document.querySelector("#prioritate");
const lista = document.querySelector("#lista");
const sumar = document.querySelector("#sumar");

let sarcini = citeste("sarcini", []);

function afiseaza() {
  lista.innerHTML = "";

  if (sarcini.length === 0) {
    sumar.textContent = "Nu ai nicio sarcină.";
    return;
  }

  const facute = sarcini.filter((s) => s.facut).length;

  sumar.textContent = `${facute} din ${sarcini.length} sarcini făcute`;

  for (const sarcina of sarcini) {
    const li = document.createElement("li");

    if (sarcina.facut) {
      li.classList.add("facut");
    }

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = sarcina.text;

    const etichete = {
      mica: "Mică",
      medie: "Medie",
      mare: "Mare",
    };

    const insigna = document.createElement("span");
    insigna.className = `insigna ${sarcina.prioritate}`;
    insigna.textContent = etichete[sarcina.prioritate];

    const butonGata = document.createElement("button");
    butonGata.type = "button";
    butonGata.textContent = sarcina.facut ? "Reia" : "Gata";
    butonGata.dataset.id = sarcina.id;
    butonGata.dataset.actiune = "gata";

    const butonSterge = document.createElement("button");
    butonSterge.type = "button";
    butonSterge.textContent = "Șterge";
    butonSterge.className = "sters";
    butonSterge.dataset.id = sarcina.id;
    butonSterge.dataset.actiune = "sterge";

    li.append(text, insigna, butonGata, butonSterge);

    lista.append(li);
  }
}

formular.addEventListener("submit", (eveniment) => {
  eveniment.preventDefault();

  const text = campText.value.trim();

  if (text === "") {
    return;
  }

  const sarcina = {
    id: Date.now(),
    text: text,
    prioritate: campPrioritate.value,
    facut: false,
  };

  sarcini.push(sarcina);

  salveaza("sarcini", sarcini);

  campText.value = "";

  afiseaza();
});

lista.addEventListener("click", (eveniment) => {
  const buton = eveniment.target.closest("button");

  if (!buton) {
    return;
  }

  const id = Number(buton.dataset.id);
  const actiune = buton.dataset.actiune;

  if (actiune === "gata") {
    const sarcina = sarcini.find((s) => s.id === id);

    if (sarcina) {
      sarcina.facut = !sarcina.facut;
    }
  }

  if (actiune === "sterge") {
    sarcini = sarcini.filter((s) => s.id !== id);
  }

  salveaza("sarcini", sarcini);

  afiseaza();
});

afiseaza();
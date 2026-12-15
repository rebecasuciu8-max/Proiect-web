// ---------- localStorage, cu conversie JSON și protecție la erori ----------
function citeste(cheie, implicit) {
    try {
        const text = localStorage.getItem(cheie);
        return text === null ? implicit : JSON.parse(text);
    } catch (eroare) {
        return implicit;
    }
}
function salveaza(cheie, valoare) {
    localStorage.setItem(cheie, JSON.stringify(valoare));
}

// ---------- aplicația ----------
let notite = citeste("notite", []);          // la deschidere, luăm ce era salvat
const lista = document.querySelector("#lista");
const camp = document.querySelector("#nota");

function afiseaza() {
    lista.innerHTML = notite.map((n) => `
        <li><span>${n.text}</span><button type="button" data-id="${n.id}">Șterge</button></li>`).join("");
}

document.querySelector("#adauga").addEventListener("click", () => {
    const text = camp.value.trim();
    if (text === "") {
        return;
    }
    notite.push({ id: Date.now(), text: text });     // id unic din ora curentă
    salveaza("notite", notite);                       // salvăm după FIECARE schimbare
    camp.value = "";
    afiseaza();
});

// delegare: ascultăm pe listă, nu pe fiecare buton (butoanele se recreează)
lista.addEventListener("click", (eveniment) => {
    const buton = eveniment.target.closest("button");
    if (!buton) {
        return;
    }
    notite = notite.filter((n) => n.id !== Number(buton.dataset.id));
    salveaza("notite", notite);
    afiseaza();
});

afiseaza();

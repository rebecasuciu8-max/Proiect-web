const campProdus = document.querySelector("#produs-nou");
const butonAdauga = document.querySelector("#adauga");
const butonGoleste = document.querySelector("#goleste");
const lista = document.querySelector("#cumparaturi");
const rezumat = document.querySelector("#rezumat");

function actualizeazaRezumat() {
  const produse = lista.querySelectorAll("li");
  const cumparate = lista.querySelectorAll(".cumparat");

  if (produse.length === 0) {
    rezumat.textContent = "Lista este goală.";
  } else {
    rezumat.textContent = `${produse.length} produse, ${cumparate.length} cumpărat`;
  }
}

function adaugaProdus() {
  const text = campProdus.value.trim();

  if (text === "") {
    return;
  }

  const produs = document.createElement("li");
  produs.textContent = text;

  produs.addEventListener("click", () => {
    produs.classList.toggle("cumparat");
    actualizeazaRezumat();
  });

  lista.append(produs);
  campProdus.value = "";

  actualizeazaRezumat();
}

butonAdauga.addEventListener("click", adaugaProdus);

campProdus.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    adaugaProdus();
  }
});

butonGoleste.addEventListener("click", () => {
  lista.innerHTML = "";
  actualizeazaRezumat();
});

actualizeazaRezumat();

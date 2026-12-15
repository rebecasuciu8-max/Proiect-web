// =========================================================
//  Cafeneaua Aroma — logica site-ului (Lucrarea 7)
//  Același fișier rulează pe toate paginile; fiecare parte
//  verifică întâi dacă elementele ei există pe pagina curentă.
// =========================================================

// ===== 1. Funcții din Lucrarea 6 ===== //
function formatPret(valoare) {
    return `${valoare} lei`;
}

function esteDeschis(ziua, ora) {
    const esteWeekend = ziua === 0 || ziua === 6;
    let deschide = program.deschidere;
    let inchide = program.inchidere;
    if (esteWeekend) {
        deschide = program.deschidereWeekend;
        inchide = program.inchidereWeekend;
    }
    return ora >= deschide && ora < inchide;
}

// ===== 2. Meniul pe telefon ===== //
const butonMeniu = document.querySelector(".meniu-buton");
const navigare = document.querySelector("#navigare");

butonMeniu.addEventListener("click", () => {
    const deschis = navigare.classList.toggle("deschis");   // adaugă sau scoate clasa
    butonMeniu.setAttribute("aria-expanded", deschis);       // anunțăm cititoarele de ecran
    butonMeniu.textContent = deschis ? "✕ Închide" : "☰ Meniu";
});

// ===== 3. Anul curent în subsol ===== //
document.querySelector("#an").textContent = new Date().getFullYear();

// ===== 4. Pagina principală: deschis sau închis acum ===== //
const stare = document.querySelector("#stare");
if (stare) {
    const acum = new Date();
    if (esteDeschis(acum.getDay(), acum.getHours())) {
        stare.textContent = "Suntem deschiși acum — vă așteptăm!";
        stare.classList.add("stare-deschis");
    } else {
        stare.textContent = "Acum suntem închiși. Programul este mai jos.";
        stare.classList.add("stare-inchis");
    }
}

// ===== 5. Pagina de meniu: un card pentru un produs ===== //
function creeazaCard(produs) {
    const eticheta = produs.nou ? `<span class="eticheta">Nou</span>` : "";
    const actiune = produs.disponibil
        ? `<a href="contact.html" class="buton">Rezervă o masă</a>`
        : `<p class="indisponibil-text">Momentan indisponibil</p>`;
    return `
        <article class="card produs ${produs.disponibil ? "" : "indisponibil"}">
            ${eticheta}
            <img src="${produs.imagine}" alt="${produs.alt}" width="400" height="300" loading="lazy">
            <h3>${produs.nume}</h3>
            <p>${produs.descriere}</p>
            <p class="pret">${formatPret(produs.pret)}</p>
            ${actiune}
        </article>`;
}

// ===== 6. Pagina de meniu: afișarea unei liste de produse ===== //
const listaProduse = document.querySelector("#lista-produse");
const numarRezultate = document.querySelector("#numar-rezultate");

function afiseazaProduse(lista) {
    if (lista.length === 0) {
        listaProduse.innerHTML = `<p class="mesaj-gol">Niciun produs nu se potrivește căutării.</p>`;
    } else {
        listaProduse.innerHTML = lista.map(creeazaCard).join("");
    }
    numarRezultate.textContent = `${lista.length} produse afișate`;
}

// ===== 7. Pagina de meniu: filtre și căutare ===== //
let categorieAleasa = "toate";
const campCautare = document.querySelector("#cautare");

function aplicaFiltrele() {
    const text = campCautare.value.trim().toLowerCase();
    const rezultat = produse.filter((p) => {
        const categorieOk = categorieAleasa === "toate" || p.categorie === categorieAleasa;
        const textOk = p.nume.toLowerCase().includes(text);
        return categorieOk && textOk;
    });
    afiseazaProduse(rezultat);
}

if (listaProduse) {
    const butoaneFiltru = document.querySelectorAll(".filtru");
    for (const buton of butoaneFiltru) {
        buton.addEventListener("click", () => {
            categorieAleasa = buton.dataset.categorie;          // citim data-categorie
            for (const b of butoaneFiltru) {
                b.classList.remove("activ");
            }
            buton.classList.add("activ");
            aplicaFiltrele();
        });
    }
    campCautare.addEventListener("input", aplicaFiltrele);   // la fiecare literă tastată
    aplicaFiltrele();                                        // prima afișare
}

// ===== 8. Pagina de contact: câte caractere mai sunt ===== //
const mesaj = document.querySelector("#mesaj");
const contor = document.querySelector("#contor");
if (mesaj) {
    mesaj.addEventListener("input", () => {
        const scrise = mesaj.value.length;
        contor.textContent = `${scrise} / 500 caractere`;
        contor.classList.toggle("aproape-plin", scrise > 450);
    });
}

// Exercițiu suplimentar — Vremea cu memorie (fetch + localStorage)
const buton = document.querySelector("#actualizeaza");
const stare = document.querySelector("#stare");
const rezultat = document.querySelector("#rezultat");
const CHEIE = "vreme-oradea";

function citeste(cheie, valoareImplicita) {
    try {
        const text = localStorage.getItem(cheie);
        return text === null ? valoareImplicita : JSON.parse(text);
    } catch (eroare) {
        console.warn("Datele din memorie nu pot fi citite:", eroare);
        return valoareImplicita;
    }
}
function salveaza(cheie, valoare) {
    try {
        localStorage.setItem(cheie, JSON.stringify(valoare));
    } catch (eroare) {
        console.warn("Datele nu au putut fi salvate:", eroare);
    }
}
function afiseazaVremea(date, mentiune) {
    const curent = date.current;
    const descrieri = {
        0: "cer senin", 1: "aproape senin", 2: "parțial noros", 3: "înnorat",
        45: "ceață", 48: "ceață", 51: "burniță", 53: "burniță",
        55: "burniță deasă", 61: "ploaie slabă", 63: "ploaie",
        65: "ploaie puternică", 71: "ninsoare slabă", 73: "ninsoare",
        75: "ninsoare puternică", 80: "averse", 81: "averse", 82: "averse puternice", 95: "furtună",
    };
    rezultat.innerHTML = `<h2>Oradea</h2>
        <p class="temperatura">${Math.round(curent.temperature_2m)} °C</p>
        <p>${descrieri[curent.weather_code] || "vreme schimbătoare"}</p>
        <p>Vânt: ${Math.round(curent.wind_speed_10m)} km/h</p>
        <p class="nota-memorie">${mentiune}</p>`;
}
function minuteTrecute(moment) {
    return Math.max(0, Math.floor((Date.now() - moment) / 60000));
}
async function incarcaVremea() {
    const salvate = citeste(CHEIE, null);
    if (salvate && salvate.date && Date.now() - salvate.moment < 10 * 60 * 1000) {
        afiseazaVremea(salvate.date, `Din memorie, acum ${minuteTrecute(salvate.moment)} min.`);
        stare.textContent = "";
        return;
    }
    stare.textContent = "Se încarcă…";
    stare.className = "stare incarcare";
    buton.disabled = true;
    try {
        const parametri = new URLSearchParams({
            latitude: 47.05,
            longitude: 21.93,
            current: "temperature_2m,weather_code,wind_speed_10m",
            timezone: "Europe/Bucharest",
        });
        const raspuns = await fetch(`https://api.open-meteo.com/v1/forecast?${parametri}`);
        if (!raspuns.ok) throw new Error(`Serverul a răspuns ${raspuns.status}`);
        const date = await raspuns.json();
        const moment = Date.now();
        salveaza(CHEIE, { moment, date });
        afiseazaVremea(date, "Actualizat acum.");
        stare.textContent = "";
        stare.className = "stare";
    } catch (eroare) {
        console.error("Nu s-a putut actualiza vremea:", eroare);
        if (salvate && salvate.date) {
            afiseazaVremea(salvate.date, `Date vechi, de acum ${minuteTrecute(salvate.moment)} min.`);
            stare.textContent = "Nu s-a putut actualiza; este afișată ultima valoare salvată.";
            stare.className = "stare";
        } else {
            stare.textContent = "Nu am putut afla vremea. Verifică conexiunea.";
            stare.className = "stare eroare";
            rezultat.innerHTML = "";
        }
    } finally {
        buton.disabled = false;
    }
}
buton.addEventListener("click", incarcaVremea);

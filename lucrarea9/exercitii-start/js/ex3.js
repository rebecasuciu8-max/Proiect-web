// Exercițiul 3 — Vremea în orașe (API Open-Meteo)
const orase = {
    oradea:    { nume: "Oradea",      lat: 47.05, lon: 21.93 },
    cluj:      { nume: "Cluj-Napoca", lat: 46.77, lon: 23.59 },
    bucuresti: { nume: "București",   lat: 44.43, lon: 26.10 },
    timisoara: { nume: "Timișoara",   lat: 45.75, lon: 21.23 },
    iasi:      { nume: "Iași",        lat: 47.16, lon: 27.59 },
};
const descrieri = {
    0: "cer senin", 1: "aproape senin", 2: "parțial noros", 3: "înnorat",
    45: "ceață", 51: "burniță", 61: "ploaie slabă", 63: "ploaie",
    65: "ploaie puternică", 71: "ninsoare slabă", 73: "ninsoare",
    80: "averse", 95: "furtună",
};
const selector = document.querySelector("#oras");
const buton = document.querySelector("#actualizeaza");
const stare = document.querySelector("#stare");
const rezultat = document.querySelector("#rezultat");

for (const [cheie, oras] of Object.entries(orase)) {
    const optiune = document.createElement("option");
    optiune.value = cheie;
    optiune.textContent = oras.nume;
    selector.append(optiune);
}

async function arataVremea(cheie) {
    const oras = orase[cheie];
    if (!oras) return;
    const parametri = new URLSearchParams({
        latitude: oras.lat,
        longitude: oras.lon,
        current: "temperature_2m,weather_code,wind_speed_10m",
    });
    stare.textContent = "Se încarcă…";
    stare.className = "stare incarcare";
    rezultat.innerHTML = "";
    buton.disabled = true;
    try {
        const raspuns = await fetch(`https://api.open-meteo.com/v1/forecast?${parametri}`);
        if (!raspuns.ok) throw new Error(`Serverul a răspuns ${raspuns.status}`);
        const date = await raspuns.json();
        const acum = date.current;
        const descriere = descrieri[acum.weather_code] || "vreme schimbătoare";
        rezultat.innerHTML = `
            <h2>${oras.nume}</h2>
            <p class="temperatura">${Math.round(acum.temperature_2m)} °C</p>
            <p>${descriere}</p>
            <p>Vânt: ${Math.round(acum.wind_speed_10m)} km/h</p>`;
        stare.textContent = "";
        stare.className = "stare";
    } catch (eroare) {
        console.error("Vremea nu s-a putut încărca:", eroare);
        stare.textContent = "Nu am putut afla vremea. Încearcă din nou.";
        stare.className = "stare eroare";
        rezultat.innerHTML = "";
    } finally {
        buton.disabled = false;
    }
}
selector.addEventListener("change", () => arataVremea(selector.value));
buton.addEventListener("click", () => arataVremea(selector.value));
arataVremea(selector.value);

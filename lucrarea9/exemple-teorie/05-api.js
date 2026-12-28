const orase = {
    oradea:    { nume: "Oradea",       lat: 47.05, lon: 21.93 },
    cluj:      { nume: "Cluj-Napoca",  lat: 46.77, lon: 23.59 },
    bucuresti: { nume: "București",    lat: 44.43, lon: 26.10 },
};
const selector = document.querySelector("#oras");
const vreme = document.querySelector("#vreme");

async function arataVremea(cheie) {
    const oras = orase[cheie];
    vreme.textContent = "Se încarcă…";
    const parametri = new URLSearchParams({         // construiește „?latitude=47.05&longitude=…”
        latitude: oras.lat,
        longitude: oras.lon,
        current: "temperature_2m,wind_speed_10m",
    });
    try {
        const raspuns = await fetch(`https://api.open-meteo.com/v1/forecast?${parametri}`);
        if (!raspuns.ok) {
            throw new Error(`Serverul a răspuns ${raspuns.status}`);
        }
        const date = await raspuns.json();
        vreme.textContent = `${oras.nume}: ${date.current.temperature_2m} °C, vânt ${date.current.wind_speed_10m} km/h`;
    } catch (eroare) {
        vreme.textContent = "Nu am putut afla vremea acum.";
    }
}

selector.addEventListener("change", () => arataVremea(selector.value));
arataVremea(selector.value);

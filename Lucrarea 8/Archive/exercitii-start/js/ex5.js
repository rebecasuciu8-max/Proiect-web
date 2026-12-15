
// 1. Selectăm elementele HTML
const formular = document.getElementById("formular");

const nume = document.getElementById("nume");
const sosire = document.getElementById("sosire");
const plecare = document.getElementById("plecare");
const adulti = document.getElementById("adulti");
const copii = document.getElementById("copii");

const estimare = document.getElementById("estimare");
const rezultat = document.getElementById("rezultat");

// Prețul unei nopți
const pretNoapte = 280;


// 2. Completăm automat numele salvat
nume.value = localStorage.getItem("numeRezervare") || "";


// 3. Funcție pentru afișarea erorilor
function eroare(camp, mesaj) {
    document.getElementById("eroare-" + camp).textContent = mesaj;
}


// 4. Funcția de validare
function valideaza() {
    let valid = true;

    // Ștergem mesajele vechi
    ["nume", "sosire", "plecare", "adulti", "copii"]
        .forEach(camp => eroare(camp, ""));

    // Verificăm numele
    if (nume.value.trim() === "") {
        eroare("nume", "Introdu numele!");
        valid = false;
    }

    // Verificăm data sosirii
    const azi = new Date();
    azi.setHours(0, 0, 0, 0);

    const dataSosire = sosire.value
        ? new Date(sosire.value + "T00:00:00")
        : null;

    if (!dataSosire) {
        eroare("sosire", "Introdu data sosirii!");
        valid = false;
    } else if (dataSosire < azi) {
        eroare("sosire", "Sosirea nu poate fi în trecut!");
        valid = false;
    }

    // Verificăm data plecării
    const dataPlecare = plecare.value
        ? new Date(plecare.value + "T00:00:00")
        : null;

    if (!dataPlecare) {
        eroare("plecare", "Introdu data plecării!");
        valid = false;
    } else if (dataSosire && dataPlecare <= dataSosire) {
        eroare("plecare", "Plecare trebuie să fie după sosire!");
        valid = false;
    }

    // Verificăm numărul adulților
    const nrAdulti = Number(adulti.value);
    const nrCopii = Number(copii.value);

    if (!adulti.value || nrAdulti < 1 || nrAdulti > 6 ||
        !Number.isInteger(nrAdulti)) {
        eroare("adulti", "Numărul adulților trebuie să fie între 1 și 6!");
        valid = false;
    }

    // Verificăm numărul copiilor
    if (copii.value === "" || nrCopii < 0 ||
        !Number.isInteger(nrCopii)) {
        eroare("copii", "Introdu un număr valid de copii!");
        valid = false;
    } else if (nrAdulti + nrCopii > 6) {
        eroare("copii", "Adulți + copii nu pot depăși 6 persoane!");
        valid = false;
    }

    return valid;
}


// 5. Calculăm estimarea în timp real
function calculeaza() {
    if (!sosire.value || !plecare.value) {
        estimare.textContent = "";
        return;
    }

    const data1 = new Date(sosire.value + "T00:00:00");
    const data2 = new Date(plecare.value + "T00:00:00");

    const nopti = Math.round(
        (data2 - data1) / (1000 * 60 * 60 * 24)
    );

    if (nopti <= 0) {
        estimare.textContent = "";
        return;
    }

    const total = nopti * pretNoapte;

    estimare.textContent =
        `${nopti} nopți × ${pretNoapte} lei = ${total} lei`;
}


// 6. Actualizăm estimarea la modificarea datelor
sosire.addEventListener("input", calculeaza);
plecare.addEventListener("input", calculeaza);


// 7. Validare la trimiterea formularului
formular.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!valideaza()) {
        return;
    }

    // Salvăm numele pentru următoarea vizită
    localStorage.setItem("numeRezervare", nume.value.trim());

    // Salvăm ultima rezervare
    const rezervare = {
        nume: nume.value.trim(),
        sosire: sosire.value,
        plecare: plecare.value,
        adulti: Number(adulti.value),
        copii: Number(copii.value)
    };

    localStorage.setItem(
        "ultimaRezervare",
        JSON.stringify(rezervare)
    );

    // Afișăm confirmarea
    rezultat.textContent =
        `Rezervare realizată cu succes pentru ${rezervare.nume}!`;

    calculeaza();
});

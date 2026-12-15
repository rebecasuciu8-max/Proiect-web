
// 1. Obiectul cu regulile de validare
const reguli = {
    nume: {
        test: valoare => /^[a-zA-Z0-9_]{3,}$/.test(valoare),
        mesaj: "Numele trebuie să aibă minimum 3 caractere și să conțină doar litere, cifre sau _."
    },

    email: {
        test: valoare => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valoare),
        mesaj: "Introdu o adresă de e-mail validă."
    },

    parola: {
        test: valoare => /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/.test(valoare),
        mesaj: "Parola trebuie să aibă minimum 8 caractere, o literă și o cifră."
    },

    confirmare: {
        test: valoare => valoare === document.getElementById("parola").value,
        mesaj: "Parolele nu coincid."
    },

    acord: {
        test: valoare => valoare === true,
        mesaj: "Trebuie să accepți acordul."
    }
};

// Selectăm formularul
const formular = document.querySelector("form");

// Validarea unui singur câmp
function valideaza(camp) {
    const nume = camp.name;
    const regula = reguli[nume];

    if (!regula) return true;

    const valoare = camp.type === "checkbox"
        ? camp.checked
        : camp.value.trim();

    const esteValid = regula.test(valoare);

    const mesaj = document.getElementById("eroare-" + nume);

    if (mesaj) {
        mesaj.textContent = esteValid ? "" : regula.mesaj;
    }

    camp.classList.toggle("invalid", !esteValid);

    return esteValid;
}

// 2. Validare la blur și la fiecare literă
Object.keys(reguli).forEach(nume => {
    const camp = formular.elements[nume];

    if (!camp) return;

    camp.addEventListener("blur", () => {
        valideaza(camp);
    });

    camp.addEventListener("input", () => {
        valideaza(camp);

        // Dacă se modifică parola, verificăm și confirmarea
        if (nume === "parola") {
            const confirmare = formular.elements["confirmare"];

            if (confirmare.value !== "") {
                valideaza(confirmare);
            }
        }
    });
});

// 3 și 4. Validare la trimiterea formularului
formular.addEventListener("submit", function(event) {
    event.preventDefault();

    let primulCampGresit = null;

    Object.keys(reguli).forEach(nume => {
        const camp = formular.elements[nume];

        if (!valideaza(camp) && primulCampGresit === null) {
            primulCampGresit = camp;
        }
    });

    // Dacă există erori, mutăm cursorul pe primul câmp greșit
    if (primulCampGresit) {
        primulCampGresit.focus();
        return;
    }

    // Dacă toate câmpurile sunt corecte
    const nume = formular.elements["nume"].value.trim();

    alert(`Bine ai venit, ${nume}!`);

    formular.reset();

    // Ștergem eventualele mesaje și clase de eroare
    document.querySelectorAll('[id^="eroare-"]').forEach(element => {
        element.textContent = "";
    });

    document.querySelectorAll(".invalid").forEach(element => {
        element.classList.remove("invalid");
    });
});

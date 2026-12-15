// o regulă = o funcție care primește valoarea și întoarce mesajul de eroare ("" = în regulă)
const reguli = {
    nume: (v) => v.trim().length < 3 ? "Numele are minimum 3 caractere." : "",
    varsta: (v) => {
        const n = Number(v);
        return v !== "" && n >= 18 && n <= 99 ? "" : "Vârsta trebuie să fie între 18 și 99.";
    },
};

const formular = document.querySelector("#formular");

function valideazaCamp(nume) {
    const camp = formular.elements[nume];
    const eroare = reguli[nume](camp.value);
    document.querySelector(`#eroare-${nume}`).textContent = eroare;
    camp.classList.toggle("invalid", eroare !== "");
    camp.setAttribute("aria-invalid", eroare !== "");
    return eroare === "";
}

for (const nume of Object.keys(reguli)) {
    formular.elements[nume].addEventListener("blur", () => valideazaCamp(nume));
}

formular.addEventListener("submit", (eveniment) => {
    eveniment.preventDefault();
    const gresite = Object.keys(reguli).filter((nume) => !valideazaCamp(nume));
    if (gresite.length > 0) {
        formular.elements[gresite[0]].focus();   // cursorul pe prima greșeală
        return;
    }
    document.querySelector("#rezultat").textContent = "Cont creat!";
});

// 1. Funcție pentru citirea datelor în siguranță
function citeste(cheie, implicit) {
    try {
        const date = localStorage.getItem(cheie);
        // Dacă nu există cheia, returnăm valoarea implicită
        if (date === null) {
            return implicit;
    }
        // Transformăm textul JSON în obiect JavaScript
        return JSON.parse(date);
    } catch (eroare) {
        console.log("Date invalide:", eroare);
        // Dacă apare o eroare, returnăm valoarea implicită
        return implicit;
    }
}
// 2. Citim datele salvate
const nume = citeste("nume", "Utilizator");
const scor = citeste("scor", 0);
const produse = citeste("produse", []);
// 3. Afișăm rezultatul pe pagină
const mesaj = document.getElementById("mesaj");
mesaj.textContent =
    `Nume: ${nume} | Scor: ${scor} | Produse: ${produse.length}`;
console.log("Nume:", nume);
console.log("Scor:", scor);
console.log("Produse:", produse);
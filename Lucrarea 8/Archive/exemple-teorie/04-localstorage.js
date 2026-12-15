const mesaj = document.querySelector("#mesaj");
const camp = document.querySelector("#nume");

function afiseaza() {
    const nume = localStorage.getItem("nume");            // null dacă nu există
    mesaj.textContent = nume ? `Bine ai revenit, ${nume}!` : "Nu ne-am mai văzut până acum.";
}

document.querySelector("#salveaza").addEventListener("click", () => {
    localStorage.setItem("nume", camp.value.trim());      // cheie, valoare (text)
    afiseaza();
});

document.querySelector("#uita").addEventListener("click", () => {
    localStorage.removeItem("nume");
    afiseaza();
});

afiseaza();

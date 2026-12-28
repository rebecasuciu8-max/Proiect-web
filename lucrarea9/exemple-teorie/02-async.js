// O „promisiune” = o valoare care va exista mai târziu (sau o eroare)
function asteapta(milisecunde) {
    return new Promise((rezolva) => {
        setTimeout(rezolva, milisecunde);
    });
}

// async + await: scriem codul pe rând, ca și cum ar fi „normal”
async function pregatesteCafea() {
    console.log("Macin boabele…");
    await asteapta(300);                 // aici funcția „așteaptă”, dar pagina NU îngheață
    console.log("Pun apa…");
    await asteapta(300);
    console.log("Cafeaua este gata ☕");
    return "espresso";
}

console.log("Încep");
pregatesteCafea().then((rezultat) => console.log("Servit:", rezultat));
console.log("Funcția a pornit; eu merg mai departe");

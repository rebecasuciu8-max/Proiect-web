const formular = document.querySelector("#formular");
const rezultat = document.querySelector("#rezultat");

formular.addEventListener("submit", (eveniment) => {
    eveniment.preventDefault();                  // oprește reîncărcarea paginii
    const email = formular.elements.email.value;   // citim câmpul după atributul name
    rezultat.textContent = `Te-ai abonat cu adresa ${email}.`;
    rezultat.className = "ok";
    formular.reset();                            // golim câmpurile
});

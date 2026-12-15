// o expresie regulată (regex) descrie „forma” unui text
const formate = [
    { nume: "Telefon mobil (07 + 8 cifre)", regex: /^07[0-9]{8}$/ },
    { nume: "Cod poștal (6 cifre)",          regex: /^[0-9]{6}$/ },
    { nume: "Doar litere și spații",          regex: /^[A-Za-zĂÂÎȘȚăâîșț ]+$/ },
    { nume: "E-mail simplu",                  regex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/ },
];

const camp = document.querySelector("#text");
const lista = document.querySelector("#rezultate");

function verifica() {
    lista.innerHTML = formate.map((f) => {
        const potrivit = f.regex.test(camp.value);          // true sau false
        return `<li><span>${f.nume}</span><strong class="${potrivit ? "ok" : ""}">${potrivit ? "✓ da" : "✗ nu"}</strong></li>`;
    }).join("");
}

camp.addEventListener("input", verifica);
verifica();

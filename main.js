// ===== 1. Formatarea prețului ===== //
function formatPret(valoare) {
  return `${valoare} lei`;
}

// ===== 2. Este cafeneaua deschisă? ===== //
// ziua: 0 = duminică, 1 = luni, …, 6 = sâmbătă (așa numără JavaScript)
function esteDeschis(ziua, ora) {
  const esteWeekend = ziua === 0 || ziua === 6;
  let deschide = program.deschidere;
  let inchide = program.inchidere;
  if (esteWeekend) {
    deschide = program.deschidereWeekend;
    inchide = program.inchidereWeekend;
  }
  return ora >= deschide && ora < inchide;
}

// ===== 3. Produsele disponibile dintr-o categorie ===== //
function produseDinCategoria(categorie) {
  const rezultat = [];
  for (const produs of produse) {
    if (produs.categorie === categorie && produs.disponibil) {
      rezultat.push(produs);
    }
  }
  return rezultat;
}

// ===== 4. Totalul unei comenzi ===== //
// comanda este un tablou de forma [{ id: 2, cantitate: 2 }, ...]
function totalComanda(comanda) {
  let total = 0;
  for (const linie of comanda) {
    const produs = produse.find((p) => p.id === linie.id);
    total = total + produs.pret * linie.cantitate;
  }
  return total;
}

// ===== 5. Folosim funcțiile ===== //
console.log(`Bun venit la ${numeCafenea}!`);

const acum = new Date();
if (esteDeschis(acum.getDay(), acum.getHours())) {
  console.log("Suntem deschiși acum.");
} else {
  console.log("Acum suntem închiși.");
}

console.log("Deserturi disponibile:");
for (const produs of produseDinCategoria("desert")) {
  console.log(`- ${produs.nume}: ${formatPret(produs.pret)}`);
}

const comandaTest = [
  { id: 2, cantitate: 2 }, // două flat white
  { id: 5, cantitate: 1 }, // un cheesecake
];
console.log(`Total comandă de test: ${formatPret(totalComanda(comandaTest))}`);

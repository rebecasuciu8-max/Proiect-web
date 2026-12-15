// =========================================================
//  Cafeneaua Aroma — datele site-ului (Lucrarea 6)
//  Le folosim în main.js; din Lucrarea 7 le afișăm pe pagină.
// =========================================================

const numeCafenea = "Cafeneaua Aroma";

// orele de deschidere și de închidere
const program = {
  deschidere: 8,
  inchidere: 20,
  deschidereWeekend: 10,
  inchidereWeekend: 18,
};

// meniul: un tablou de obiecte, câte un obiect pentru fiecare produs
const produse = [
  { id: 1, nume: "Espresso", categorie: "cafea", pret: 9, disponibil: true },
  { id: 2, nume: "Flat white", categorie: "cafea", pret: 14, disponibil: true },
  {
    id: 3,
    nume: "Latte cu caramel",
    categorie: "cafea",
    pret: 16,
    disponibil: true,
  },
  { id: 4, nume: "Ceai verde", categorie: "ceai", pret: 10, disponibil: false },
  {
    id: 5,
    nume: "Cheesecake cu zmeură",
    categorie: "desert",
    pret: 18,
    disponibil: true,
  },
  {
    id: 6,
    nume: "Croissant cu unt",
    categorie: "desert",
    pret: 8,
    disponibil: true,
  },
  {
    id: 7,
    nume: "Brioșă cu afine",
    categorie: "desert",
    pret: 10,
    disponibil: true,
  },
];

// =========================================================
//  Cafeneaua Aroma — datele site-ului (Lucrarea 7)
//  Față de Lucrarea 6, fiecare produs are și descriere, imagine și text alternativ.
// =========================================================

const numeCafenea = "Cafeneaua Aroma";

const program = {
    deschidere: 8,
    inchidere: 20,
    deschidereWeekend: 10,
    inchidereWeekend: 18,
};

const produse = [
    {
        id: 1, nume: "Espresso", categorie: "cafea", pret: 9, disponibil: true,
        descriere: "Shot scurt și intens, din boabe prăjite local.",
        imagine: "img/espresso.jpg", alt: "Ceașcă mică de espresso cu cremă",
    },
    {
        id: 2, nume: "Flat white", categorie: "cafea", pret: 14, disponibil: true,
        descriere: "Espresso dublu cu lapte catifelat.",
        imagine: "img/flat-white.jpg", alt: "Flat white într-o ceașcă albă",
    },
    {
        id: 3, nume: "Latte cu caramel", categorie: "cafea", pret: 16, disponibil: true,
        descriere: "Espresso, lapte și sirop de caramel făcut în casă.",
        imagine: "img/latte.jpg", alt: "Latte cu caramel într-un pahar înalt",
    },
    {
        id: 4, nume: "Ceai verde", categorie: "ceai", pret: 10, disponibil: false,
        descriere: "Sencha japonez, servit în ceainic.",
        imagine: "img/ceai.jpg", alt: "Ceainic cu ceai verde și o ceașcă",
    },
    {
        id: 5, nume: "Cheesecake cu zmeură", categorie: "desert", pret: 18, disponibil: true,
        descriere: "Făcut în casă, în fiecare dimineață.",
        imagine: "img/cheesecake.jpg", alt: "Felie de cheesecake cu zmeură",
    },
    {
        id: 6, nume: "Croissant cu unt", categorie: "desert", pret: 8, disponibil: true,
        descriere: "Copt în cuptorul nostru, servit cald.",
        imagine: "img/croissant.jpg", alt: "Croissant auriu pe o farfurie",
    },
    {
        id: 7, nume: "Brioșă cu afine", categorie: "desert", pret: 10, disponibil: true, nou: true,
        descriere: "Pufoasă, cu afine proaspete.",
        imagine: "img/briosa.jpg", alt: "Brioșă cu afine, cu fructe la vedere",
    },
];

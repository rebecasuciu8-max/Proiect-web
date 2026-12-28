// JSON este mai strict decât obiectele JavaScript
const texte = [
    '{ nume: "Espresso" }',          // chei fără ghilimele
    "{ 'nume': 'Espresso' }",        // apostroafe în loc de ghilimele
    '{ "nume": "Espresso", }',       // virgulă în plus la final
    '{ "nume": "Espresso" }',        // corect
];

for (const text of texte) {
    try {
        const obiect = JSON.parse(text);
        console.log("OK:", obiect.nume);
    } catch (eroare) {
        console.log("Eroare:", eroare.name);
    }
}

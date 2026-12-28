import Ex1 from "./exercitii/Ex1.jsx";
import Ex2 from "./exercitii/Ex2.jsx";
import Ex3 from "./exercitii/Ex3.jsx";
import Ex4 from "./exercitii/Ex4.jsx";
import Ex5 from "./exercitii/Ex5.jsx";
import Ex6 from "./exercitii/Ex6.jsx";

// Fiecare exercițiu are fișierul lui, în src/exercitii. Aici doar le afișăm pe rând.
// Dacă vreți să lucrați la unul singur, comentați celelalte (Ctrl + / în VS Code).
function App() {
    return (
        <>
            <h1>Lucrarea 10 — Exerciții React</h1>
            <section className="exercitiu"><h2>Exercițiul 1 — Cărți de vizită</h2><Ex1 /></section>
            <section className="exercitiu"><h2>Exercițiul 2 — Cursurile semestrului</h2><Ex2 /></section>
            <section className="exercitiu"><h2>Exercițiul 3 — Adăpostul de animale</h2><Ex3 /></section>
            <section className="exercitiu"><h2>Exercițiul 4 — Panouri și alerte</h2><Ex4 /></section>
            <section className="exercitiu"><h2>Exercițiul 5 — Orarul zilei</h2><Ex5 /></section>
            <section className="exercitiu"><h2>Exercițiu suplimentar — Meniu pe categorii</h2><Ex6 /></section>
        </>
    );
}

export default App;

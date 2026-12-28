function CarteDeVizita({ nume, functie = "Student", email }) {
    return (
        <article className="card">
            <h3>{nume}</h3>
            <p>{functie}</p>
            <p>{email}</p>
        </article>
    );
}

function App() {
    return (
        <>
            <h1>Echipa proiectului</h1>
            <CarteDeVizita nume="Ana Popescu" functie="Coordonator" email="ana@exemplu.ro" />
            <CarteDeVizita nume="Mihai Ionescu" email="mihai@exemplu.ro" />
            <CarteDeVizita nume="Elena Pop" functie="Designer" email="elena@exemplu.ro" />
        </>
    );
}

export default App;

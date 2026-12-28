const produse = [
    { id: 1, nume: "Espresso", disponibil: true, nou: false },
    { id: 4, nume: "Ceai verde", disponibil: false, nou: false },
    { id: 7, nume: "Brioșă cu afine", disponibil: true, nou: true },
];

function Produs({ nume, disponibil, nou }) {
    return (
        <li className="card">
            <h3>
                {nume}
                {nou && <span className="insigna">Nou</span>}
            </h3>
            {disponibil ? <p>Disponibil acum</p> : <p className="rosu">Momentan indisponibil</p>}
        </li>
    );
}

function Lista({ produse }) {
    if (produse.length === 0) {
        return <p>Niciun produs de afișat.</p>;
    }
    return (
        <ul style={{ padding: 0, listStyle: "none" }}>
            {produse.map((p) => (
                <Produs key={p.id} nume={p.nume} disponibil={p.disponibil} nou={p.nou} />
            ))}
        </ul>
    );
}

function App() {
    return (
        <>
            <h1>Meniu</h1>
            <Lista produse={produse} />
            <h2>Desert</h2>
            <Lista produse={[]} />
        </>
    );
}

export default App;

const produse = [
    { id: 1, nume: "Espresso", pret: 9 },
    { id: 2, nume: "Flat white", pret: 14 },
    { id: 3, nume: "Latte cu caramel", pret: 16 },
];

function Produs({ nume, pret }) {
    return (
        <li className="card">
            <h3>{nume}</h3>
            <p>{pret} lei</p>
        </li>
    );
}

function App() {
    return (
        <>
            <h1>Meniu</h1>
            <ul style={{ padding: 0, listStyle: "none" }}>
                {produse.map((p) => (
                    <Produs key={p.id} nume={p.nume} pret={p.pret} />
                ))}
            </ul>
            <p>{produse.length} produse, în total {produse.reduce((s, p) => s + p.pret, 0)} lei.</p>
        </>
    );
}

export default App;

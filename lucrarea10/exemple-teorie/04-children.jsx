function Cutie({ titlu, children }) {
    return (
        <section className="cutie">
            <h2>{titlu}</h2>
            {children}
        </section>
    );
}

function Alerta({ tip, children }) {
    return <p className={`alerta ${tip}`}>{children}</p>;
}

function App() {
    return (
        <>
            <Cutie titlu="Rezervare">
                <p>Masa pentru 4 persoane, sâmbătă, ora 12:30.</p>
                <Alerta tip="succes">Rezervarea a fost salvată.</Alerta>
            </Cutie>
            <Cutie titlu="Atenție">
                <Alerta tip="eroare">Data nu poate fi în trecut.</Alerta>
                <Alerta tip="info">Programul se poate schimba de sărbători.</Alerta>
            </Cutie>
        </>
    );
}

export default App;

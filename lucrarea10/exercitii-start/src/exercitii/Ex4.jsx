// Exercitiul 4 - Panouri si alerte (children)
function Panou({ titlu, children }) {
    return (
        <section className="panou">
            <h3>{titlu}</h3>
            {children}
        </section>
    );
}

function Alerta({ tip = "info", important = false, children }) {
    return (
        <p className={`alerta ${tip}`}>
            {important ? <strong>{children}</strong> : children}
        </p>
    );
}

function Ex4() {
    return (
        <div>
            <Panou titlu="Rezervare">
                <p>Masa pentru 4 persoane, sambata, ora 12:30.</p>
                <Alerta tip="succes" important>
                    Rezervarea a fost salvata.
                </Alerta>
            </Panou>

            <Panou titlu="Probleme">
                <Alerta tip="eroare" important>
                    Data selectata nu poate fi in trecut.
                </Alerta>
                <Alerta>
                    Programul se poate schimba in zilele de sarbatoare.
                </Alerta>
            </Panou>
        </div>
    );
}

export default Ex4;

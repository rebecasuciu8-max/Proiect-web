// Exercitiul 5 - Orarul zilei (tabele din date, componente reutilizabile)
import orar from "../data/orar.json";

function RandOrar({ ora }) {
    return (
        <tr className={ora.tip === "laborator" ? "laborator" : ""}>
            <td>{ora.ora}</td>
            <td>{ora.materie}</td>
            <td>{ora.sala}</td>
            <td>{ora.tip === "laborator" ? "Laborator" : "Curs"}</td>
        </tr>
    );
}

function Zi({ nume, ore }) {
    if (ore.length === 0) {
        return (
            <section className="card">
                <h3>{nume}</h3>
                <p className="gol">Nicio ora in aceasta zi.</p>
            </section>
        );
    }

    const numarLaboratoare = ore.filter((ora) => ora.tip === "laborator").length;

    return (
        <section className="card">
            <h3>{nume}</h3>
            <table>
                <thead>
                    <tr>
                        <th>Ora</th>
                        <th>Materia</th>
                        <th>Sala</th>
                        <th>Tipul</th>
                    </tr>
                </thead>
                <tbody>
                    {ore.map((ora) => (
                        <RandOrar key={ora.id} ora={ora} />
                    ))}
                </tbody>
            </table>
            <p>{ore.length} ore, dintre care {numarLaboratoare} de laborator.</p>
        </section>
    );
}

function Ex5() {
    return (
        <div>
            <Zi nume="Luni" ore={orar.luni} />
            <Zi nume="Marti" ore={orar.marti} />
            <Zi nume="Miercuri" ore={orar.miercuri} />
        </div>
    );
}

export default Ex5;

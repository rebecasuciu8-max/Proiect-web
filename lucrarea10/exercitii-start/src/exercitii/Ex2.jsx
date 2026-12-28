// Exercitiul 2 - Cursurile semestrului (liste cu map si key)
import cursuri from "../data/cursuri.json";

function CardCurs({ curs }) {
    return (
        <article className="card">
            <h3>
                {curs.nume}
                {curs.obligatoriu
                    ? <span className="insigna">Obligatoriu</span>
                    : <span className="insigna gri">Opțional</span>}
            </h3>
            <p>Profesor: {curs.profesor}</p>
            <p>{curs.credite} credite</p>
        </article>
    );
}

function Ex2() {
    const totalCredite = cursuri.reduce((suma, curs) => suma + curs.credite, 0);
    const numarObligatorii = cursuri.filter((curs) => curs.obligatoriu).length;

    return (
        <div>
            <div className="grila">
                {cursuri.map((curs) => (
                    <CardCurs key={curs.id} curs={curs} />
                ))}
            </div>
            <p className="card">
                {cursuri.length} cursuri, {totalCredite} de credite in total.
            </p>
            <p>{numarObligatorii} obligatorii</p>
        </div>
    );
}

export default Ex2;

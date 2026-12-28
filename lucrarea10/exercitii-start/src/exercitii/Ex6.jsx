// Exercitiu suplimentar - Meniu pe categorii (liste in liste)
import produse from "../data/produse.json";

const categorii = ["cafea", "ceai", "desert"];

function Categorie({ nume, produse: listaProduse }) {
    if (listaProduse.length === 0) {
        return null;
    }

    const titlu = nume.charAt(0).toUpperCase() + nume.slice(1);

    return (
        <section className="card">
            <h3>{titlu}</h3>
            <ul>
                {listaProduse.map((produs) => (
                    <li key={produs.id}>
                        {produs.nume} - {produs.pret} lei
                        {!produs.disponibil && (
                            <span className="insigna rosu">indisponibil</span>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}

function Ex6() {
    return (
        <div>
            {categorii.map((categorie) => (
                <Categorie
                    key={categorie}
                    nume={categorie}
                    produse={produse.filter((produs) => produs.categorie === categorie)}
                />
            ))}
        </div>
    );
}

export default Ex6;

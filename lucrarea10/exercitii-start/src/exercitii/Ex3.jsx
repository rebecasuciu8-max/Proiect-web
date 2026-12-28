// Exercitiul 3 - Adapostul de animale (componente care folosesc alte componente)
import animale from "../data/animale.json";

const numeSpecii = { caine: "Câine", pisica: "Pisică", iepure: "Iepure" };

function CardAnimal({ animal }) {
    const varstaText = animal.varsta === 1 ? "1 an" : `${animal.varsta} ani`;

    return (
        <article className="card">
            <h3>{animal.nume}</h3>
            <p>{numeSpecii[animal.specie] || animal.specie}</p>
            <p>{varstaText}</p>
            {animal.adoptat
                ? <span className="insigna gri">Adoptat</span>
                : <span className="insigna">Disponibil</span>}
        </article>
    );
}

function ListaAnimale({ animale: lista }) {
    if (lista.length === 0) {
        return <p className="gol">Niciun animal de afisat.</p>;
    }

    return (
        <div className="grila">
            {lista.map((animal) => (
                <CardAnimal key={animal.id} animal={animal} />
            ))}
        </div>
    );
}

function Ex3() {
    const disponibile = animale.filter((animal) => !animal.adoptat);
    const adoptate = animale.filter((animal) => animal.adoptat);
    const listaGoala = animale.filter((animal) => animal.specie === "hamster");

    return (
        <div>
            <h3>Cauta o familie</h3>
            <ListaAnimale animale={disponibile} />
            <h3>Adoptate</h3>
            <ListaAnimale animale={adoptate} />
            <h3>Test - lista goala</h3>
            <ListaAnimale animale={listaGoala} />
        </div>
    );
}

export default Ex3;

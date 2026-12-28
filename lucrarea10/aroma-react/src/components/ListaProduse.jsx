import CardProdus from "./CardProdus.jsx";

function ListaProduse({ produse }) {
    if (produse.length === 0) {
        return <p className="mesaj-gol">Niciun produs de afisat.</p>;
    }

    return (
        <div className="produse">
            {produse.map((produs) => (
                <CardProdus key={produs.id} produs={produs} />
            ))}
        </div>
    );
}

export default ListaProduse;

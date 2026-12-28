import { formatPret } from "../utils.js";

function CardProdus({ produs }) {
    const { nume, descriere, pret, imagine, alt, disponibil, nou } = produs;

    return (
        <article className={disponibil ? "card produs" : "card produs indisponibil"}>
            {nou && <span className="eticheta">Nou</span>}
            <img
                src={`${import.meta.env.BASE_URL}${imagine}`}
                alt={alt}
                width="400"
                height="300"
                loading="lazy"
            />
            <h3>{nume}</h3>
            <p>{descriere}</p>
            <p className="pret">{formatPret(pret)}</p>
            {disponibil ? (
                <a href="#program" className="buton">Rezerva o masa</a>
            ) : (
                <p className="indisponibil-text">Momentan indisponibil</p>
            )}
        </article>
    );
}

export default CardProdus;

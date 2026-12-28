function Antet({ linkuri }) {
    return (
        <header className="antet">
            <a href="#despre" className="logo" aria-label="Cafeneaua Aroma - acasa">
                <img
                    src={`${import.meta.env.BASE_URL}img/logo.png`}
                    alt="Cafeneaua Aroma"
                    width="120"
                    height="60"
                />
            </a>
            <nav id="navigare" aria-label="Navigare principala">
                <ul className="meniu">
                    {linkuri.map((link) => (
                        <li key={link.adresa}>
                            <a href={link.adresa}>{link.text}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Antet;

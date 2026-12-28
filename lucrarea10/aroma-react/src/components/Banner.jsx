function Banner({ titlu, text, children }) {
    return (
        <section id="despre" className="hero">
            <div className="hero-text">
                <h1>{titlu}</h1>
                <p>{text}</p>
                {children}
            </div>
        </section>
    );
}

export default Banner;

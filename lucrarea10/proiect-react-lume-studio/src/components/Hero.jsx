function Hero({ eyebrow, title, accent, description, image }) {
    return (
        <section id="home" className="hero">
            <div className="hero-copy">
                <p className="eyebrow">{eyebrow}</p>
                <h1>{title}<br /><em>{accent}</em></h1>
                <p className="hero-description">{description}</p>
                <a className="text-link" href="#work">Explore the work <span aria-hidden="true">↘</span></a>
            </div>
            <div className="hero-art" aria-label="Studio visual artwork">
                <img src={`${import.meta.env.BASE_URL}${image}`} alt="Abstract studio visual placeholder" />
                <span className="hero-stamp">EST. 2026<br />PHOTOGRAPHY<br />& VISUAL STORIES</span>
            </div>
        </section>
    );
}

export default Hero;

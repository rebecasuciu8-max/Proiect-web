function Section({ id, eyebrow, title, description, children }) {
    return (
        <section id={id} className="content-section">
            <div className="section-heading">
                <div>
                    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                    <h2>{title}</h2>
                </div>
                {description && <p className="section-description">{description}</p>}
            </div>
            {children}
        </section>
    );
}

export default Section;

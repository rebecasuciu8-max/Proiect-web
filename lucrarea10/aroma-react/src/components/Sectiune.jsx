function Sectiune({ id, titlu, children }) {
    return (
        <section id={id}>
            <h2>{titlu}</h2>
            {children}
        </section>
    );
}

export default Sectiune;

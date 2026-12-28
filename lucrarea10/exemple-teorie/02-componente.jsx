function Salut() {
    return <p className="card">Bun venit la Aroma! ☕</p>;
}

function Antet() {
    return (
        <header>
            <h1>Cafeneaua Aroma</h1>
        </header>
    );
}

function App() {
    return (
        <>
            <Antet />
            <Salut />
            <Salut />
            <Salut />
        </>
    );
}

export default App;

function App() {
    const nume = "Ana";
    const ani = 19;
    const stil = { color: "#6b3e26" };

    return (
        <>
            <h1 style={stil}>Salut, {nume}!</h1>
            <p className="card">
                Peste 5 ani vei avea {ani + 5} ani.
                <br />
                Numele tău are {nume.length} litere și se scrie {nume.toUpperCase()}.
            </p>
            <label htmlFor="camp">Scrie ceva:</label>
            <input id="camp" type="text" placeholder="de exemplu: cafea" />
        </>
    );
}

export default App;

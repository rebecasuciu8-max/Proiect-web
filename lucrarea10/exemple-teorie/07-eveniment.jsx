function Buton({ text }) {
    function laClick() {
        console.log(`Ai apăsat: ${text}`);
    }
    return <button onClick={laClick}>{text}</button>;
}

function App() {
    return (
        <>
            <h1>Un eveniment în React</h1>
            <Buton text="Rezervă" />
            <Buton text="Anulează" />
            <p className="card">Deschideți consola (F12) și apăsați butoanele.</p>
        </>
    );
}

export default App;

// Exercitiul 1 - Carti de vizita (componente si props)
function CarteDeVizita({ nume, functie = "Student", email, telefon }) {
    return (
        <article className="card">
            <h3>{nume}</h3>
            <p>{functie}</p>
            <p>{email}</p>
            {telefon && <p>Tel: {telefon}</p>}
        </article>
    );
}

function Ex1() {
    return (
        <div>
            <CarteDeVizita
                nume="Szabo Rebeca"
                functie="Studenta"
                email="suciu.rebeca@student.uoradea.ro"
            />
            <CarteDeVizita
                nume="Andrei Popescu"
                email="andrei@exemplu.ro"
                telefon="0700 000 111"
            />
            <CarteDeVizita
                nume="Maria Ionescu"
                functie="Designer"
                email="maria@exemplu.ro"
                telefon="0700 000 222"
            />
        </div>
    );
}

export default Ex1;

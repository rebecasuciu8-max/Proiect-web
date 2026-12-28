import Antet from "./components/Antet.jsx";
import Banner from "./components/Banner.jsx";
import StareProgram from "./components/StareProgram.jsx";
import Sectiune from "./components/Sectiune.jsx";
import ListaProduse from "./components/ListaProduse.jsx";
import Program from "./components/Program.jsx";
import Subsol from "./components/Subsol.jsx";
import produse from "./data/produse.json";
import { numeCafenea, program } from "./data/program.js";

const linkuri = [
    { text: "Acasa", adresa: "#despre" },
    { text: "Recomandari", adresa: "#recomandari" },
    { text: "Meniu", adresa: "#meniu" },
    { text: "Program", adresa: "#program" },
];

function App() {
    const recomandate = produse.filter((produs) => produs.id === 2 || produs.id === 5);

    return (
        <>
            <Antet linkuri={linkuri} />
            <main>
                <Banner
                    titlu={numeCafenea}
                    text="Cafea de specialitate, prajituri de casa si un loc linistit pentru invatat."
                >
                    <StareProgram />
                </Banner>

                <Sectiune id="recomandari" titlu="Recomandarile saptamanii">
                    <ListaProduse produse={recomandate} />
                </Sectiune>

                <Sectiune id="meniu" titlu="Meniul nostru">
                    <ListaProduse produse={produse} />
                </Sectiune>

                <Sectiune id="program" titlu="Program">
                    <Program program={program} />
                </Sectiune>
            </main>
            <Subsol nume={numeCafenea} email="salut@aroma.ro" />
        </>
    );
}

export default App;

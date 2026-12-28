import { esteDeschis } from "../utils.js";

function StareProgram() {
    const acum = new Date();
    const deschis = esteDeschis(acum.getDay(), acum.getHours());

    return (
        <p className={deschis ? "stare stare-deschis" : "stare stare-inchis"}>
            {deschis
                ? "Suntem deschisi acum - va asteptam!"
                : "Acum suntem inchisi. Programul este mai jos."}
        </p>
    );
}

export default StareProgram;

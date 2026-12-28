import { program } from "./data/program.js";

// Funcții obișnuite, fără React — le știm din Lucrarea 6.
export function formatPret(valoare) {
    return `${valoare} lei`;
}

export function esteDeschis(ziua, ora) {
    const esteWeekend = ziua === 0 || ziua === 6;
    let deschide = program.deschidere;
    let inchide = program.inchidere;
    if (esteWeekend) {
        deschide = program.deschidereWeekend;
        inchide = program.inchidereWeekend;
    }
    return ora >= deschide && ora < inchide;
}

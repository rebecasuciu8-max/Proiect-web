const note = [8, 4, 10, 7, 9, 3, 6];

console.log(
  `Note: ${note.length}, prima: ${note[0]}, ultima: ${note[note.length - 1]}`,
);

let suma = 0;
for (const nota of note) {
  suma += nota;
}
const media = suma / note.length;
console.log(`Media: ${media.toFixed(2)}`);

let maxim = note[0];
for (const nota of note) {
  if (nota > maxim) {
    maxim = nota;
  }
}
console.log(`Nota maximă: ${maxim}`);

let restante = 0;
for (const nota of note) {
  if (nota < 5) {
    restante++;
  }
}
console.log(`Restanțe: ${restante}`);

const noteDeTrecere = note.filter((nota) => nota >= 5);
console.log(noteDeTrecere);

const noteMarite = note.map((nota) => Math.min(nota + 1, 10));
console.log(noteMarite);

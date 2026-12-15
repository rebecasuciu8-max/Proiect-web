function celsiusInFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

console.log(
  celsiusInFahrenheit(0),
  celsiusInFahrenheit(37),
  celsiusInFahrenheit(100),
);

function pretCuTVA(pret, cota = 19) {
  return Number((pret * (1 + cota / 100)).toFixed(2));
}

console.log(pretCuTVA(100), pretCuTVA(100, 9));

const esteNumarPar = (n) => n % 2 === 0;

console.log(esteNumarPar(4), esteNumarPar(7));

function calificativ(nota) {
  if (nota === 10) {
    return "Excelent";
  } else if (nota === 9) {
    return "Foarte bine";
  } else if (nota >= 7) {
    return "Bine";
  } else if (nota >= 5) {
    return "Suficient";
  } else {
    return "Nepromovat";
  }
}

for (let nota = 1; nota <= 10; nota++) {
  console.log(`${nota}: ${calificativ(nota)}`);
}

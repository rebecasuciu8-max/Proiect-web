const PRET_INTREG = 30;

let varsta = 21;
let ziua = 3;

function pretBilet(varsta, ziua) {
  if (varsta < 0 || varsta > 120) {
    return "vârstă invalidă";
  }

  let pret = PRET_INTREG;

  if (varsta < 7) {
    pret = 0;
  } else if (varsta <= 25 || varsta >= 65) {
    pret = PRET_INTREG * 0.5;
  }

  if (ziua === 0) {
    pret = pret / 2;
  }

  return pret;
}

console.log(`Vârsta ${varsta}, ziua ${ziua}: ${pretBilet(varsta, ziua)} lei`);
console.log(`Vârsta 5, ziua 3: ${pretBilet(5, 3)} lei`);
console.log(`Vârsta 40, ziua 3: ${pretBilet(40, 3)} lei`);
console.log(`Vârsta 70, ziua 3: ${pretBilet(70, 3)} lei`);
console.log(`Vârsta -2, ziua 3: ${pretBilet(-2, 3)}`);
console.log(`Vârsta 40, ziua 0: ${pretBilet(40, 0)} lei`);
console.log(`Vârsta 21, ziua 0: ${pretBilet(21, 0)} lei`);

const produs = { id: 2, nume: "Flat white", pret: 14, disponibil: true };

// obiect → text (pentru localStorage sau pentru trimis pe internet)
const text = JSON.stringify(produs);
console.log(text);
console.log(typeof text);

// text → obiect
const inapoi = JSON.parse(text);
console.log(inapoi.nume, inapoi.pret + 1);

// un tablou de obiecte merge la fel
const favorite = [2, 5, 7];
console.log(JSON.stringify(favorite));
console.log(JSON.parse("[2,5,7]").includes(5));

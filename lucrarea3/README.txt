LUCRAREA 3 – CSS

Continut:
- aroma-start: proiectul Aroma stilizat cu css/style.css comun celor trei pagini.
- exercitii-start: exercitiile individuale si foile CSS completate.
- curat.css: rescrierea ceruta a fragmentului vechi.css.

Exercitiul 2 – modelul box:
- Latimea totala cu margin: 260 + 20*2 + 2*2 + 16*2 = 336px.
- Cu box-sizing: border-box, latimea cutiei include padding si border: 260 + 16*2 = 292px cu margin inclus.

Exercitiul 4 – specificitate:
- #meniu a = 1 ID + 0 clase + 1 element (aur).
- .link.activ = 0 ID + 2 clase + 0 elemente (argint).
- nav a = 0 ID + 0 clase + 2 elemente (bronz).
- a.activ = 0 ID + 1 clasa + 1 element (argint).
Castiga #meniu a, deci link-ul este albastru.

Verificare vizuala:
Deschideti index.html, meniu.html si contact.html in browser cu Live Server.

# Intrebari de control - Lucrarea 10

**Student:** Szabo Rebeca  
**E-mail:** suciu.rebeca@student.uoradea.ro

### 1. Ce este React si ce problema rezolva fata de JavaScript-ul simplu din Lucrarea 7?
React este o biblioteca JavaScript pentru construirea interfetelor. Imparte pagina in componente reutilizabile si actualizeaza interfata pornind de la date, astfel incat nu mai trebuie sa modificam manual elementele cu `querySelector`, `innerHTML` si `classList`.

### 2. Ce sunt Node.js, npm si Vite? Ce face comanda `npm run dev`?
Node.js permite rularea JavaScript in afara browserului. npm este managerul de pachete care instaleaza biblioteci. Vite este unealta de dezvoltare si construire a aplicatiei React. `npm run dev` porneste serverul local de dezvoltare si permite vizualizarea proiectului in browser.

### 3. Care este rolul fisierelor `index.html`, `main.jsx` si `App.jsx`?
`index.html` contine elementul radacina `div#root`. `main.jsx` creeaza radacina React si monteaza componenta `App` in acel element. `App.jsx` este componenta principala si organizeaza celelalte componente ale paginii.

### 4. Ce este JSX? Enumerati cinci reguli care il deosebesc de HTML.
JSX este o sintaxa folosita in React, asemanatoare cu HTML, dar scrisa in JavaScript. Reguli: folosim `className` in loc de `class`; `htmlFor` in loc de `for`; toate etichetele trebuie inchise; o componenta intoarce un singur element parinte sau un fragment; expresiile JavaScript se scriu intre acolade `{}`; stilurile inline sunt obiecte; comentariile JSX se scriu `{/* ... */}`.

### 5. Ce este o componenta? De ce numele ei incepe cu litera mare?
O componenta este o functie care intoarce JSX si reprezinta o parte reutilizabila a interfetei. Numele incepe cu litera mare pentru ca React sa o recunoasca drept componenta, nu drept o eticheta HTML nativa.

### 6. Ce sunt props? Cum se transmit si cum se primesc? Pot fi modificate?
Props sunt datele transmise de componenta parinte catre componenta copil. Se transmit ca atribute, de exemplu `<Card nume="Ana" pret={9} />`, si se primesc ca obiect, de obicei prin destructurare: `function Card({ nume, pret })`. Props sunt doar pentru citire si nu trebuie modificate de componenta copil.

### 7. Ce este children si cand il folosim?
`children` este prop-ul special care contine continutul scris intre etichetele de deschidere si inchidere ale unei componente. Il folosim pentru componente care infasoara alt continut, de exemplu un panou, o sectiune sau o alerta.

### 8. Cum afisati o lista de componente dintr-un tablou? Ce este key si de ce este necesar?
Folosim metoda `map()` pentru a transforma fiecare element din tablou intr-o componenta. Fiecare componenta din lista primeste un `key` unic, de obicei `id`-ul elementului, pentru ca React sa poata identifica elementele cand lista se modifica.

### 9. Care sunt cele trei moduri de a afisa conditionat ceva in React?
Putem folosi `conditie && <Element />` pentru a afisa sau nu un element, operatorul ternar `conditie ? <A /> : <B />` pentru a alege intre doua variante si un `if` inainte de `return` pentru a returna anticipat o varianta intreaga a componentei.

### 10. De ce `{lista.length && ...}` poate afisa 0? Cum se corecteaza?
Cand lista este goala, `lista.length` este `0`, iar React poate afisa valoarea numerica zero. Corect este `{lista.length > 0 && <Lista />}`, deoarece expresia devine explicit booleana.

### 11. Cum folositi un fisier JSON intr-o componenta? Prin ce difera de fetch?
Intr-un proiect Vite putem importa direct fisierul cu `import produse from "./data/produse.json";`, iar datele sunt disponibile ca tablou sau obiect. Importul este potrivit pentru date incluse in proiect; `fetch` face o cerere asincrona catre o resursa de pe server si este folosit cand datele trebuie citite de la o adresa externa sau de pe server.

### 12. Dati trei echivalente intre codul din Lucrarea 7 si codul din React.
- Functia `creeazaCard(produs)` care intoarce HTML devine componenta `CardProdus({ produs })` care intoarce JSX.
- `lista.map(creeazaCard).join("")` + `innerHTML` devine `{produse.map((p) => <CardProdus key={p.id} produs={p} />)}`.
- `produs.nou ? "..." : ""` devine `{produs.nou && <span>Nou</span>}`.
- `element.classList.toggle(...)` este inlocuit de o clasa calculata in JSX, de exemplu `className={disponibil ? "card" : "card indisponibil"}`.
- Antetul copiat pe mai multe pagini devine o singura componenta `Antet`, reutilizata.

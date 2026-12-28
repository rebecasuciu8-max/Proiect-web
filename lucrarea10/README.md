# Lucrarea 10 - Introducere in React

**Student:** Szabo Rebeca  
**E-mail:** suciu.rebeca@student.uoradea.ro  
**Disciplina:** Informatica aplicata

Arhiva este organizata in trei proiecte Vite + React si materialele teoretice:

| Folder | Continut |
|---|---|
| `exercitii-start/` | Exercitiile 1-5 si exercitiul suplimentar 6, complet rezolvate conform cerintelor din PDF. |
| `aroma-react/` | Exemplul rezolvat din capitolul 3: site-ul Aroma rescris in componente React. |
| `proiect-react-lume-studio/` | Inceputul Etapei 3 pentru proiectul personal LUMÉ STUDIO, cu componente separate si date JSON. |
| `exemple-teorie/` | Exemplele JSX furnizate de profesor, pastrate in arhiva. |
| `Raspunsuri-intrebari-control.md` | Raspunsuri la cele 12 intrebari de control din capitolul 5. |

## Cerinte tehnice

- Este necesar Node.js LTS 22 sau mai nou si npm.
- Fiecare folder de proiect are propriul `package.json`.
- Pentru fiecare proiect: deschideti folderul respectiv in VS Code, rulati `npm install`, apoi `npm run dev`.
- Nu stergeti `.gitignore`; `node_modules/` si `dist/` nu se incarca pe GitHub.

## Pornirea proiectelor

### Exercitii
```bash
cd exercitii-start
npm install
npm run dev
```

### Exemplul Aroma
```bash
cd aroma-react
npm install
npm run dev
```

### Proiectul personal LUMÉ STUDIO
```bash
cd proiect-react-lume-studio
npm install
npm run dev
```

Porniti cate un proiect o data, in terminale separate daca lucrati simultan. Opriti serverul cu `Ctrl + C`.

## Nota despre LUMÉ STUDIO

In arhiva primita pentru Lucrarea 10 nu era inclus codul sursa anterior al proiectului personal si nici setul de fotografii finale. De aceea, folderul React este construit ca o etapa de pornire pe baza directiei confirmate anterior: **Photography Studio, English, Dark Luxury, LUMÉ STUDIO**. Imaginile SVG sunt doar substituenti grafici demonstrativi, nu fotografii reale. Inlocuiti fisierele din `public/img/` cu fotografiile voastre inainte de predarea finala. Efectul alb-negru -> color se face prin CSS la hover/focus/active; interactiunea persistenta la click necesita stare si poate fi adaugata in Lucrarea 11.

## Verificare

- Exercitiile folosesc componente, props, valori implicite, `children`, `map`, `key`, `filter`, `reduce` si randare conditionata.
- Exemplul Aroma foloseste componente independente, import de date JSON si program JS, props si children, lista cu `map` + `key` si conditii.
- LUMÉ STUDIO are componente separate, date importate din JSON, liste cu `map` + `key` si etichete conditionate.
- Niciun proiect nu include `node_modules/`.

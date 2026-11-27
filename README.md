# Pietro Marvulli — Personal website

Sito personale statico in italiano e inglese, basato sui contenuti di `CV_Marvulli.pdf`.

## Avvio

Aprire `index.html` nel browser. Non servono Node, npm o una compilazione.
Per un server locale: `python -m http.server 8000`, poi visitare http://localhost:8000.

## Personalizzazione

- Testi, progetti, esperienze e pubblicazioni: `index.html`.
- Colori, layout responsive e stampa: `assets/style.css`.
- Tema chiaro/scuro e lingua IT/EN persistenti: `assets/main.js`.
- Traduzioni: dizionario `translations` in `assets/main.js` e attributi `data-i18n` / `data-i18n-attr` in `index.html`. La lingua iniziale e italiana; lo switch mostra entrambe le bandiere e il cursore indica la lingua attiva. Il PDF del CV resta in italiano.
- Foto: sostituire `assets/portrait-placeholder.svg` con una foto e aggiornare il percorso e il testo alternativo dell'immagine in `index.html`; rimuovere lo span `portrait-label`.
- CV: sostituire `CV_Marvulli.pdf` mantenendo il nome, oppure aggiornare il link e il workflow.

## GitHub Pages

Repository consigliato per il sito personale: `PietroMarvulli/pietromarvulli.github.io`.

1. Creare il repository su GitHub e caricare questi file sul branch `main`, inclusa la cartella `.github`.
2. In Settings > Pages scegliere **GitHub Actions** come origine.
3. Eseguire il workflow "Deploy to GitHub Pages" oppure effettuare un push su `main`.
4. Il sito sarà disponibile su `https://pietromarvulli.github.io/` dopo il deploy.

Il workflow pubblica solo HTML, assets e CV. I link relativi funzionano anche su un repository di progetto. Il repository remoto non viene creato automaticamente.

## Riferimento grafico e sorgenti

Sito di riferimento: https://guidosassaroli.github.io/
Repository originale individuato: https://github.com/guidosassaroli/guidosassaroli.github.io (branch `master`).

La repository originale non dichiara una licenza. Questa implementazione è stata scritta ex novo, riprendendone l'impostazione visiva: palette scura/chiara, Inter, accenti azzurri, schede, timeline, tag e navigazione sticky. Non include codice, fotografie o testi biografici dell'autore originale.

Dati biografici, date, titoli e DOI provengono dal CV fornito. Non sono stati aggiunti risultati quantitativi, coautori o collegamenti a progetti non presenti nel CV. Il PDF resta disponibile integralmente tramite il pulsante di download.

Google Fonts viene usato per Inter; in assenza di connessione è disponibile il font di sistema. Il sito non utilizza analytics, cookie applicativi o chiamate GitHub API. Il tema viene salvato nel localStorage del browser quando disponibile.
## Modificare le scritte

I testi bilingui si modificano nel dizionario `translations` di `assets/main.js`: ogni chiave contiene `it` per italiano ed `en` per inglese. Ad esempio `lead` e il testo introduttivo, `profile1` e una parte del profilo e `contactTitle` e il titolo dei contatti.

`index.html` contiene i testi italiani iniziali, visibili prima del caricamento JavaScript: mantenerli allineati alle traduzioni. Contiene anche nome, titoli delle pubblicazioni, URL e struttura delle sezioni. Gli attributi `data-i18n` indicano la chiave del dizionario usata per ciascun testo.

Lo switch lingua mostra entrambe le bandiere: cursore a sinistra per italiano, a destra per inglese. Si usa con click, Invio, Spazio e frecce destra/sinistra. Le bandiere sono SVG locali e funzionano anche sui sistemi che non mostrano le emoji delle bandiere.

Il sito ha un solo punto di ingresso, `index.html`, e una sola pubblicazione. Le due lingue condividono la stessa pagina. I parametri `?v=` dei file CSS/JS servono solo ad aggiornare la cache.

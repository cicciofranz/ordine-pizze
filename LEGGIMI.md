# Stasera? Cosa mangiamo?: come metterla online (circa 15 minuti, gratis)

Finché non colleghi Firebase, l'app funziona in **modalità demo**: puoi provarla, ma i dati restano sul tuo telefono o PC.

## 1. Crea il database (Firebase, piano gratuito "Spark")
1. Vai su https://console.firebase.google.com e fai "Aggiungi progetto" (es. `ordine-pizze`). Google Analytics non serve.
2. Nel menu **Build › Authentication** premi "Inizia". In "Metodo di accesso" attiva **Anonimo**.
3. Nel menu **Build › Firestore Database** fai "Crea database". Scegli la località `europe-west` e la modalità produzione.
4. In Firestore apri la scheda **Regole**. Cancella tutto, incolla il contenuto di `firestore.rules` e premi "Pubblica".
5. Apri **Impostazioni progetto** (rotellina) e, in "Le tue app", premi l'icona **Web `</>`**. Registra l'app (senza Hosting) e copia l'oggetto `firebaseConfig`.

## 2. Collega l'app
Apri `index.html` con un editor di testo e cerca la riga:

```js
const FIREBASE_CONFIG = null;
```

Sostituisci `null` con l'oggetto copiato, per esempio:

```js
const FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "ordine-pizze.firebaseapp.com",
  projectId: "ordine-pizze",
  storageBucket: "ordine-pizze.appspot.com",
  messagingSenderId: "123...",
  appId: "1:123...:web:abc..."
};
```

La apiKey di Firebase non è un segreto: la protezione la danno le regole del punto 1.4.

## 3. Pubblica la pagina
La via più semplice è Netlify Drop:
1. Vai su https://app.netlify.com/drop, accedi e trascina la cartella che contiene `index.html`.
2. Otterrai un indirizzo tipo `https://nome-a-caso.netlify.app` (puoi rinominarlo in Site settings).

In alternativa puoi usare GitHub Pages: crea un repository, carica `index.html` e attiva Pages da Settings › Pages.

## 4. Autorizza il dominio
In Firebase apri **Authentication › Impostazioni › Domini autorizzati** e aggiungi il dominio del punto 3 (es. `nome-a-caso.netlify.app`).

## Come si usa
- **Tu** apri l'app, premi "Crea sessione" e poi "Invita il gruppo su WhatsApp": il link della sessione (`…?s=ID`) va nella chat.
- **Gli altri** aprono il link, scrivono il nome, scelgono le pizze e premono "Aggiungi alla lista". Non serve nessun account.
- Una **pizza fuori menù** si può aggiungere senza prezzo. Chiunque abbia il link può inserirlo o correggerlo in "Prezzi", e i totali si aggiornano per tutti.
- Alla fine premi **"Manda il riepilogo su WhatsApp"**.
- **Solo tu**, che hai creato la sessione, puoi archiviarla (gli ordini si chiudono e la lista resta leggibile; puoi riaprirla) oppure eliminarla del tutto.

Nota: il ruolo di "creatore" è legato al browser con cui hai creato la sessione. Se gestisci gli ordini sempre dallo stesso telefono, non ci sono problemi.

## 5. Pizzerie da Google Maps (facoltativo)
Serve per avere i suggerimenti con le stelle, la ricerca "qui vicino", il telefono e il link Maps compilati da soli. Senza chiave l'app funziona lo stesso: il nome e il telefono si scrivono a mano e "Cerca pizzerie qui vicino" apre Google Maps.

1. Vai su https://console.cloud.google.com e in alto scegli il progetto **stasera-pizza**, che è lo stesso di Firebase.
2. Apri **Fatturazione** e collega un account di fatturazione. Google chiede la carta, ma ogni mese ci sono richieste gratuite: con l'uso tra amici non si paga nulla.
3. Apri **API e servizi › Libreria** e abilita **Maps JavaScript API** e **Places API (New)**.
4. Apri **API e servizi › Credenziali** e scegli **Crea credenziali › Chiave API**. Poi modifica la chiave:
   - in "Restrizioni delle applicazioni" scegli **Siti web** e aggiungi `https://cicciofranz.github.io/*`;
   - in "Restrizioni API" scegli **Limita chiave** e seleziona le due API del punto 3.
5. Per stare tranquillo, in **API e servizi › Places API (New) › Quote** imposta un limite giornaliero basso (per esempio 50 richieste al giorno) e in **Fatturazione › Budget e avvisi** crea un avviso a 1 €.
6. Copia la chiave in `index.html` nella riga `const GOOGLE_MAPS_KEY = "";`, oppure mandala a Claude.

## Categorie e cataloghi
L'app ha cinque sezioni: pizza, sushi, piadina, hamburger e poke. Menu, ingredienti e illustrazioni stanno nel file `catalog.js`. Una riga per prodotto, nel formato `nome|illustrazione|ingredienti|prezzo`; le righe che iniziano con `#` sono titoli di sezione.
Per hamburger, piadina e poke ci sono i cataloghi delle catene principali più una lista "Altro". I menu delle catene cambiano spesso: aggiorna `catalog.js` quando serve. I prezzi delle catene restano vuoti, perché variano da locale a locale.
Le illustrazioni sono disegni originali: non vengono usate foto né loghi delle catene.

## Privacy: cancellazione automatica dopo 90 giorni

Ogni sessione e ogni ordine hanno un campo `exp` con la data di scadenza (90 giorni dalla creazione). Per far cancellare a Firebase i dati scaduti, una volta sola:

1. Apri la console Firebase → **Firestore Database** → scheda **TTL** (o "Criteri TTL").
2. **Crea criterio**: gruppo di raccolte `sessions`, campo `exp` → Salva.
3. Crea un secondo criterio: gruppo di raccolte `orders`, campo `exp` → Salva.

Firebase cancella i documenti scaduti entro circa 24 ore dalla scadenza. L'informativa è in `privacy.html`.

## Pagina delle statistiche (solo per l'amministratore)

Indirizzo: https://cicciofranz.github.io/ordine-pizze/stats.html — non è collegata dall'app e non viene indicizzata dai motori di ricerca. Si entra solo con l'account Google francesco.clerissi@gmail.com: lo controllano le regole di Firestore, non solo la pagina.

Da fare una volta sola nella console Firebase:

1. **Authentication → Metodo di accesso → Aggiungi provider → Google** → Attiva, scegli l'email di assistenza → Salva.
2. **Authentication → Impostazioni → Domini autorizzati**: verifica che ci sia `cicciofranz.github.io` (se manca, aggiungilo).
3. **Firestore Database → Regole**: incolla il contenuto aggiornato di `firestore.rules` → Pubblica.

L'app normale continua a usare l'accesso anonimo: l'accesso Google della pagina statistiche è separato e non cambia le sessioni create dal tuo telefono.

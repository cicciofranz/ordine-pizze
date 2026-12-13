# Stasera Pizza?: come metterla online (circa 15 minuti, gratis)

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

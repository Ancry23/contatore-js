# Contatore

**[Prova la demo online](https://ancry23.github.io/contatore-js/)**

**Prova in locale** · Apri [`index.html`](index.html) nel browser dalla cartella del progetto.

App web in JavaScript puro. Mostra **0** a ogni caricamento. Il pulsante **+** aumenta il valore di 1 e **−** lo diminuisce di 1, anche sotto lo zero.

## Avvio

Apri il file `index.html` in un browser moderno. Non servono installazioni, server, framework o librerie.

## Sorgenti

| File | Contenuto |
| --- | --- |
| [`index.html`](index.html) | Struttura della pagina e contenitore in cui viene montato il contatore |
| [`js/counter.js`](js/counter.js) | Creazione degli elementi DOM, gestione degli eventi e aggiornamento del valore |
| [`css/style.css`](css/style.css) | Layout adattabile e stili del display, dei pulsanti e del focus |

`createCounter()` crea i controlli e il display con `document.createElement()`. I due eventi `click` chiamano `changeValue(step)` con `1` o `-1`. La funzione aggiorna lo stato e richiama `renderValue()`, che scrive il risultato in un elemento `output`.

I pulsanti nativi si possono selezionare con **Tab** e attivare con **Invio** o **Spazio**. Il display ha un’etichetta accessibile e l’elemento `output` espone gli aggiornamenti alle tecnologie assistive.

## Verifiche nel browser

| Prova | Risultato osservato |
| --- | --- |
| Primo caricamento | Il display mostra `0` |
| Due pressioni di **+** | Il display passa da `0` a `1`, poi a `2` |
| Tre pressioni di **−** a partire da `2` | Il display mostra `1`, `0`, poi `-1` |
| **Invio** su **−** e **Spazio** su **+** | Da `-1` si passa a `-2` e poi si torna a `-1` |
| Ricarica | Il display torna a `0` |
| Finestra larga 320 px | Nessuno scorrimento orizzontale, pulsanti funzionanti |

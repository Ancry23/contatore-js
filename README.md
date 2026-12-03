# Contatore

**[Prova la demo online della versione base](https://ancry23.github.io/contatore-js/)**

Contatore interattivo in JavaScript puro. I pulsanti **+** e **−** modificano il valore, anche sotto lo zero.

![Contatore con valore 5, comandi −5 e +5, selettore del passo, Reset e opzione di salvataggio](img/contatore.png)

## Come si usa

- **Passo** imposta una variazione di 1 o 5 per ogni pressione di **+** o **−**.
- **Reset** riporta il valore a 0 e mantiene il passo selezionato.
- **Ricorda il valore su questo browser** salva il valore corrente in `localStorage` e lo ripristina alla prossima apertura. Se disattivi l’opzione, il valore salvato viene rimosso e il prossimo caricamento parte da 0. Il passo predefinito è 1 a ogni apertura.

## Avvio in locale

Apri [`index.html`](index.html) in un browser moderno. Non servono installazioni, framework o librerie. Per provare il salvataggio, apri il progetto da un indirizzo locale. Se hai Python 3, esegui `python3 -m http.server 8000 --bind 127.0.0.1` dalla cartella del progetto e apri `http://127.0.0.1:8000/`.

## Sorgenti

| File | Contenuto |
| --- | --- |
| [`index.html`](index.html) | Struttura della pagina e contenitore del contatore |
| [`js/counter.js`](js/counter.js) | Creazione dell’interfaccia, aggiornamento del valore e salvataggio locale |
| [`css/style.css`](css/style.css) | Layout adattabile e stili dei controlli, del display e del focus |
| [`img/contatore.png`](img/contatore.png) | Screenshot della versione portfolio |

`createCounter()` crea i controlli e il display tramite il DOM. `createButton()` è riutilizzata per i tre pulsanti. Entrambi i pulsanti **+** e **−** passano la direzione a `changeValue()`. L’aggiornamento del valore, condiviso con **Reset**, passa da `setValue()` e `renderValue()`.

I controlli sono elementi nativi, raggiungibili con **Tab** e con un indicatore di focus visibile. Il valore viene esposto tramite un elemento `output` con un’etichetta accessibile.

## Verifiche nel browser

| Prova | Risultato osservato |
| --- | --- |
| Avvio senza salvataggio | Valore 0 e passo 1 |
| **+** e **−** con passo 1 o 5 | Il valore cambia del passo scelto, anche sotto lo zero |
| **Reset** | Il display torna a 0 |
| Salvataggio attivo e ricarica | Il browser ripristina il valore, anche quando è 0 |
| Disattivazione del salvataggio e ricarica | Il valore corrente resta visibile fino alla ricarica, poi torna a 0 |
| Salvataggio bloccato dal browser | Compare un messaggio e il contatore resta utilizzabile |
| Invio e Spazio sui pulsanti | I comandi si attivano da tastiera |
| Finestra larga 320 px | Nessuno scorrimento orizzontale, pulsanti funzionanti |

/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/* SCRIVI QUI LA TUA RISPOSTA */


// Number: numeri (es. 3, 4.5). Usa i Number per contare punti, soldi o qualsiasi valore numerico.
let numero = 5;
// String: testo racchiuso tra virgolette o doppi apici (es. "ciao", 'ciao'). Serve per parole, frasi, nomi, messaggi. (meglio usare le virgolette doppie per convenzione).
let testo = "hello world"
// Boolean: vero/falso (true / false). Perfetto per risposte tipo "sì/no" o per controllare condizioni.
let isTrue = true;
// Undefined: una variabile a cui non è stato ancora dato un valore. È come una scatola ancora vuota.
let qualcosa;
// Null: indicazione esplicita che non c'è valore; è una scatola vuota voluta.
let niente = null;
// Object: insieme di coppie chiave/valore (es. {nome: "Luca", età: 16}). È come una scheda profilo con informazioni.
let persona = {
    nome: "Maikel",
    età: 21,
    indirizzo: {
        città: "Roma",
        CAP: "00100"
    }
};
// Array: lista ordinata di valori (es. ["rosso","blu", "verde"]). Come una playlist o una fila di elementi.
let colori = ["rosso", "blu", "verde"];
// Function: blocco di codice riutilizzabile che fa qualcosa quando lo chiami. Come una ricetta o una macchina che esegue un'azione.
function saluta() {
    console.log("Ciao!");
}
saluta
// Symbol: un identificatore unico, usato quando serve un nome davvero unico.

// BigInt: numeri interi molto grandi, oltre il limite dei Number normali. 


/* ESERCIZIO 2
 Descrivi cos'è un oggetto in JavaScript, con parole tue.
*/


/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 3
 Scriti il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
let num1 = 12;
let num2 = 20;
let somma = num1 + num2;
console.log(somma);

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
let x = 12;

/* ESERCIZIO 5
 Crea una variable chiamata "name" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
let name = "Maikel";

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

/* SCRIVI QUI LA TUA RISPOSTA */
let sottrazione = 4 - x;
console.log(sottrazione);

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 Infine, verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
 NON HAI BISOGNO DI UN BLOCCO IF/ELSE. E' sufficiente utilizzare console.log().
*/

/* SCRIVI QUI LA TUA RISPOSTA */
let name1 = "john";
let name2 = "John";
console.log(name1 !== name2);
console.log(name1 === name2.toLowerCase());

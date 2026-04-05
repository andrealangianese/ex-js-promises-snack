// 🏆 Snack 1
// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}

function getPostTitle(id) {
    const promessa = new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(res => res.json())
            .then(obj => resolve(obj.title))
            .catch(reject)

    })
    return promessa
}

getPostTitle(5)
    .then(obj => console.log(obj))
    .catch(err => console.error(err))



// 🎯 Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che
//  contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.


// 🏆 Snack 2
// Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

function lanciaDado() {
    return new Promise((resolve, reject) => {
        console.log('waitingggg');

        setTimeout(() => {
            //probabilità di errore del 20%
            const probErr = Math.random()

            if (probErr < 0.2) {
                reject('dado is stuck')
            } else {
                const num = Math.floor(Math.random() * 6) + 1;
                resolve(num)
            }

        }, 3000)
    })
}

lanciaDado()
    .then(res => console.log('Numero uscito:', res))
    .catch(err => console.error('Errore:', err));

// 🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato. Se il numero esce due volte di fila, stampa "Incredibile!""
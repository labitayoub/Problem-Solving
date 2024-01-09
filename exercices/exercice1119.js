// Exercice 1119: Promises et asynchrone
function simulerRequeteAPI(delai, succes = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (succes) {
                resolve({
                    status: "success",
                    data: { id: Math.floor(Math.random() * 1000), message: "Données récupérées" }
                });
            } else {
                reject(new Error("Erreur de réseau"));
            }
        }, delai);
    });
}

async function gererRequetes() {
    try {
        console.log("Début de la requête...");
        
        const resultat = await simulerRequeteAPI(1000);
        console.log("Succès:", resultat);
        
        // Plusieurs requêtes en parallèle
        const promesses = [
            simulerRequeteAPI(500),
            simulerRequeteAPI(800),
            simulerRequeteAPI(300)
        ];
        
        const resultats = await Promise.all(promesses);
        console.log("Toutes les requêtes terminées:", resultats.length);
        
    } catch (erreur) {
        console.error("Erreur:", erreur.message);
    }
}

gererRequetes();

// Chaînage de promesses
simulerRequeteAPI(200)
    .then(data => {
        console.log("Première étape:", data.status);
        return simulerRequeteAPI(300);
    })
    .then(data => {
        console.log("Deuxième étape:", data.status);
    })
    .catch(erreur => {
        console.error("Erreur dans la chaîne:", erreur.message);
    });

// Défi: Implémenter un système de retry automatique
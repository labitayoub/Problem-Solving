// Exercice 1038: DOM et événements (simulation)
// Simulation d'interaction DOM
const elementSimule = {
    innerHTML: "",
    style: {},
    addEventListener: function(event, callback) {
        console.log(`Événement ${event} ajouté`);
        // Simulation d'exécution de callback
        if (event === "click") {
            setTimeout(callback, 1000);
        }
    }
};

function changerTexte() {
    elementSimule.innerHTML = "Texte modifié par JavaScript!";
    console.log("Contenu:", elementSimule.innerHTML);
}

function changerStyle() {
    elementSimule.style.color = "blue";
    elementSimule.style.fontSize = "18px";
    console.log("Style appliqué:", elementSimule.style);
}

// Simulation d'événements
elementSimule.addEventListener("click", changerTexte);
elementSimule.addEventListener("mouseover", changerStyle);

// Simuler un formulaire
function validerFormulaire(donnees) {
    const erreurs = [];
    
    if (!donnees.nom || donnees.nom.length < 2) {
        erreurs.push("Le nom doit contenir au moins 2 caractères");
    }
    
    if (!donnees.email || !donnees.email.includes("@")) {
        erreurs.push("Email invalide");
    }
    
    return erreurs.length === 0 ? "Formulaire valide" : erreurs;
}

const testDonnees = { nom: "Jean", email: "jean@email.com" };
console.log("Validation:", validerFormulaire(testDonnees));

// Défi: Créer un système de validation plus complexe
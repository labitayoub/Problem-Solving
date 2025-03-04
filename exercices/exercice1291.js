// Exercice 1291: Fonctions basiques
function saluer(nom) {
    return "Bonjour " + nom + "!";
}

function calculerAge(anneeNaissance) {
    const anneeActuelle = new Date().getFullYear();
    return anneeActuelle - anneeNaissance;
}

console.log(saluer("Alice"));
console.log("Âge:", calculerAge(1995));

// Défi: Créer une fonction qui calcule la surface d'un rectangle
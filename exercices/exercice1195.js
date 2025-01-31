// Exercice 1195: Manipulation de chaînes
const phrase = "JavaScript est un langage de programmation puissant";

console.log("Phrase originale:", phrase);
console.log("Longueur:", phrase.length);
console.log("En majuscules:", phrase.toUpperCase());
console.log("Premier mot:", phrase.split(" ")[0]);

function compterMots(texte) {
    return texte.split(" ").length;
}

function inverserPhrase(texte) {
    return texte.split("").reverse().join("");
}

console.log("Nombre de mots:", compterMots(phrase));
console.log("Phrase inversée:", inverserPhrase(phrase));

// Défi: Créer une fonction pour compter les voyelles
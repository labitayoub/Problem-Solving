// Exercice 1097: Date et temps
const maintenant = new Date();

console.log("Date actuelle:", maintenant.toLocaleDateString());
console.log("Heure actuelle:", maintenant.toLocaleTimeString());

function calculerDifferenceJours(date1, date2) {
    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

const anniversaire = new Date("2024-12-25");
const joursRestants = calculerDifferenceJours(maintenant, anniversaire);

console.log("Jours jusqu'à Noël:", joursRestants);

function formaterDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    return date.toLocaleDateString('fr-FR', options);
}

console.log("Date formatée:", formaterDate(maintenant));

// Défi: Créer un compteur de temps en temps réel
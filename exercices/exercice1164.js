// Exercice 1164: Conditions et logique
function evaluerNote(note) {
    if (note >= 90) {
        return "Excellent";
    } else if (note >= 80) {
        return "Très bien";
    } else if (note >= 70) {
        return "Bien";
    } else if (note >= 60) {
        return "Passable";
    } else {
        return "Insuffisant";
    }
}

// Tests
console.log("Note 95:", evaluerNote(95));
console.log("Note 75:", evaluerNote(75));
console.log("Note 55:", evaluerNote(55));

// Défi: Ajouter une validation pour les notes invalides
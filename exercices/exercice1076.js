// Exercice 1076: Math et nombres
function calculerStatistiques(nombres) {
    const somme = nombres.reduce((acc, num) => acc + num, 0);
    const moyenne = somme / nombres.length;
    const max = Math.max(...nombres);
    const min = Math.min(...nombres);
    
    return {
        somme,
        moyenne: Math.round(moyenne * 100) / 100,
        maximum: max,
        minimum: min,
        count: nombres.length
    };
}

const notes = [85, 92, 78, 96, 87, 93, 89];
const stats = calculerStatistiques(notes);

console.log("Notes:", notes);
console.log("Statistiques:", stats);

// Générer des nombres aléatoires
function genererNombresAleatoires(count, min, max) {
    return Array.from({length: count}, () => 
        Math.floor(Math.random() * (max - min + 1)) + min
    );
}

const nombresRandom = genererNombresAleatoires(10, 1, 100);
console.log("Nombres aléatoires:", nombresRandom);

// Défi: Calculer la médiane des nombres
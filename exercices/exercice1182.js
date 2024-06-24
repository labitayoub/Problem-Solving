// Exercice 1182: Tableaux et boucles
const fruits = ["pomme", "banane", "orange", "kiwi"];

console.log("Mes fruits préférés:");
for (let i = 0; i < fruits.length; i++) {
    console.log((i + 1) + ". " + fruits[i]);
}

// Utilisation de forEach
fruits.forEach((fruit, index) => {
    console.log(`${index + 1}: ${fruit}`);
});

// Défi: Filtrer les fruits qui contiennent la lettre 'a'
// Exercice 1003: Objets JavaScript
const personne = {
    nom: "Marie",
    age: 28,
    ville: "Paris",
    hobbies: ["lecture", "sport", "voyage"],
    
    sePresenter: function() {
        return `Je suis ${this.nom}, j'ai ${this.age} ans et j'habite à ${this.ville}`;
    },
    
    ajouterHobby: function(hobby) {
        this.hobbies.push(hobby);
    }
};

console.log(personne.sePresenter());
personne.ajouterHobby("cuisine");
console.log("Hobbies:", personne.hobbies);

// Défi: Ajouter une méthode pour calculer l'année de naissance
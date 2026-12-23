// ICI SE TROUVENT LES FONCTIONS QUI INTERRAGISSENT AVEC LES APIS
// ON EXPORTE LES FONCTIONS SUR LES DIFFERENTS FICHIER.JS / JSX DU SITE

// 1. RÉCUPÉRER LES LOGEMENTS DEPUIS L'API
export function recupererLogements() {

    // On envoie une requête à l'API pour récupérer les logements.
    return fetch("http://localhost:8080/api/properties")

        // On vérifie si la requête a fonctionné,
        // puis on convertit la réponse au format JSON.
        .then(response => {
            if (!response.ok) {
                throw new Error("Erreur lors de la récupération des logements.");
            }

            return response.json();
        })
        .then (data => {
            console.log(data);
            return data;
        });
};
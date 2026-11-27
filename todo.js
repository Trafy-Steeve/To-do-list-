const champTexte = document.querySelector("input");
const boutonAjouter = document.querySelector("button");
const listeTaches = document.querySelector("ul");
const compteur = document.querySelector("#compteur");

function mettreAJourCompteur() {

    compteur.textContent =
        "Mes tâches (" + listeTaches.children.length + ")";

}

champTexte.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        boutonAjouter.click();
    }

});

boutonAjouter.addEventListener("click", function () {

    const texteTache = champTexte.value;

    if (texteTache === "") {
        return;
    }

    const nouvelleTache = document.createElement("li");

    const texte = document.createElement("span");

    texte.textContent = "⬜ " + texteTache;

    let terminee = false;

    nouvelleTache.addEventListener("click", function () {

        if (terminee === false) {

            texte.textContent = "✅ " + texteTache;
            terminee = true;

        } else {

            texte.textContent = "⬜ " + texteTache;
            terminee = false;

        }

    });

    const boutonSupprimer = document.createElement("button");

    boutonSupprimer.textContent = "Supprimer";

    boutonSupprimer.addEventListener("click", function (event) {

        event.stopPropagation();

        nouvelleTache.remove();

        mettreAJourCompteur();

    });

    nouvelleTache.appendChild(texte);

    nouvelleTache.appendChild(boutonSupprimer);

    listeTaches.appendChild(nouvelleTache);

    champTexte.value = "";

    mettreAJourCompteur();

});

mettreAJourCompteur();
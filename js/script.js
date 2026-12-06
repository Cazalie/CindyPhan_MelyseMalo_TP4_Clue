/******************** Vérification du thème ********************/
if (localStorage.getItem("theme") === "sombre") {
  document.documentElement.classList.add("theme-sombre");
}

/********** Exécution après le chargement de la page **********/
document.addEventListener("DOMContentLoaded", () => {
  //BOUTON DE THÈME
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    if (localStorage.getItem("theme") === "sombre") {
      toggle.checked = true;
    }

    toggle.addEventListener("change", () => {
      if (toggle.checked) {
        document.documentElement.classList.add("theme-sombre");
        localStorage.setItem("theme", "sombre");
        mettreAJourBoutonPlus();
      } else {
        document.documentElement.classList.remove("theme-sombre");
        localStorage.setItem("theme", "clair");
        mettreAJourBoutonPlus();
      }
    });
  }

  //https://youtu.be/HpjW9eaFLIg?si=MtOmp-Uijx7uxTse pour le aria-current

  //BARRE DE MENU
  const menu = document.getElementById("menu");
  if (menu) {
    fetch("menu.html")
      .then((response) => response.text())
      .then((html) => {
        menu.innerHTML = html;
        mettreAJourBoutonPlus();

        menu.querySelectorAll("nav.barre-menu a").forEach((lien) => {
          if (lien.href === window.location.href) {
            lien.setAttribute("aria-current", "page");
            const etiquetteActive = lien.querySelector("p");
            const imageActive = lien.querySelector("img");
            const boutonPlusImageActive = lien.querySelector("#bouton-plus");
            const cercleNonNecessaire = lien.querySelector("#cercle-non-neccessaire");
            if (etiquetteActive) {
              etiquetteActive.classList.add("page-active");
            }
            if (imageActive != null && imageActive != boutonPlusImageActive) {
              imageActive.classList.add("filtre-raisin-actif");
            }
            if (cercleNonNecessaire) {
              cercleNonNecessaire.classList.add("invisible");
            }
          }
        });
      });
  }

  function mettreAJourBoutonPlus() {
    const boutonPlus = document.querySelector("#bouton-plus");
    if (!boutonPlus) return;

    const estSombre =
      document.documentElement.classList.contains("theme-sombre");
    boutonPlus.src = estSombre
      ? "./images/icones/boutons-menu/bouton-action-sombre.svg"
      : "./images/icones/boutons-menu/bouton-action-clair.svg";
  }

  //LISTE DES RAPPELS
  const rappels = document.getElementById("rappels");
  if (rappels) {
    fetch("liste-rappels.html")
      .then((response) => response.text())
      .then((html) => {
        rappels.innerHTML = html;
      });
  }
});

// SÉLECTION DE LA DATE
const dateAffichage = document.getElementById("etiquette-date");
const dateCachee = document.getElementById("date-selection");
const dateCalendrier = document.getElementById("date-calendrier");

dateCalendrier.addEventListener("click", () => {
  dateCachee.showPicker();
});

dateCachee.addEventListener("change", () => {
  dateAffichage.textContent = dateCachee.value;
});

//CHANGEMENT DE COULEUR POUR LES SYMPTÔMES LORSQUE LA PILULE EST CLIQUÉE
const piluleSymptome = document.querySelectorAll(
  "div.cadre-verre.symptomes-liste div.item",
);

if (piluleSymptome) {
  piluleSymptome.forEach((pilule) => {
    const imageCliquee = pilule.querySelector("img");

    pilule.addEventListener("click", () => {
      if (imageCliquee) {
        imageCliquee.classList.toggle("filtre-icone-symptome-active");
      }
      pilule.classList.toggle("clique");
    });
  });
}

// REVENIR EN ARRIÈRE APRÈS LA SAUVEGARDE DES SYMPTÔMES OU AVOIR TOUCHÉ L'ÎCONE DE
// DE LA FLÈCHE
const boutonSauvegarder = document.querySelector(".bouton-sauvegarder");
const iconeRetourArriere = document.querySelector("#fleche-retour");
const iconeRetourArriereJumeau = document.querySelector("header.top a");

if (boutonSauvegarder) {
  boutonSauvegarder.addEventListener("click", () => {
    history.back();
  });
}
if (iconeRetourArriere) {
  iconeRetourArriere.addEventListener("click", () => {
    history.back();
  });
}
if (iconeRetourArriereJumeau) {
  iconeRetourArriereJumeau.addEventListener("click", () => {
    history.back();
  });
}

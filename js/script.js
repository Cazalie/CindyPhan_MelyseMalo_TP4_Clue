/******************** Vérification du thème ********************/
if (localStorage.getItem("theme") === "sombre") {
  document.documentElement.classList.add("theme-sombre");
}

/********** Exécution après le chargement de la page **********/
document.addEventListener("DOMContentLoaded", () => {
  //CHANGER LE MODE DE LA PAGE AVEC LE BOUTON DE THÈME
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

  //Source pour le aria-current https://youtu.be/HpjW9eaFLIg?si=MtOmp-Uijx7uxTse

  //INTÉGRER LA BARRE DE MENU
  const menu = document.getElementById("menu");
  if (menu) {
    fetch("menu.html")
      .then((response) => response.text())
      .then((html) => {
        menu.innerHTML = html;
        mettreAJourBoutonPlus();


        // METTRE DES COULEURS PLUS FONCÉES POUR L'ÎCONE ET LE NOM DE LA PAGE
        // POUR LA PAGE ACTIVE DANS LA BARRE DE MENU
        menu.querySelectorAll("nav.barre-menu a").forEach((lien) => {
          if (lien.href === window.location.href) {
            lien.setAttribute("aria-current", "page");
            const etiquetteActive = lien.querySelector("p");
            const imageActive = lien.querySelector("img");

            if (etiquetteActive) {
              etiquetteActive.classList.add("page-active");
            }
            if (imageActive) {
              imageActive.classList.add("filtre-raisin-actif");
            }
          }
        });
      });
  }

  //METTRE À JOUR L'IMAGE DU BOUTON PLUS SELON LE MODE CLAIR/SOMBRE
  function mettreAJourBoutonPlus() {
    const boutonPlus = document.querySelector("#bouton-plus");
    if (!boutonPlus) return;

    const estSombre =
      document.documentElement.classList.contains("theme-sombre");
    boutonPlus.src = estSombre
      ? "./images/icones/boutons-menu/bouton-action-sombre.svg"
      : "./images/icones/boutons-menu/bouton-action-clair.svg";
  }

  //INTÉGRER LA LISTE DES RAPPELS DANS LA PAGE
  const rappels = document.getElementById("rappels");
  if (rappels) {
    fetch("liste-rappels.html")
      .then((response) => response.text())
      .then((html) => {
        rappels.innerHTML = html;
      });
  }

  //INTÉGRÉR L'ARRIÈRE-PLAN DE BULLES DANS LA PAGE
  const bulles = document.getElementById("emplacement-bulles");
  if (bulles) {
    fetch("animation-arriere-plan.html")
      .then((response) => response.text())
      .then((html) => {
        bulles.innerHTML = html;
      });
  }
});

// SÉLECTIONNER LA DATE À PARTIR DE L'ÎCONE DE CALENDRIER
const dateAffichage = document.getElementById("etiquette-date");
const dateCachee = document.getElementById("date-selection");
const dateCalendrier = document.getElementById("date-calendrier");

if (dateCalendrier && dateAffichage && dateCachee) {
  dateCalendrier.addEventListener("click", () => {
    dateCachee.showPicker();
  });

  dateCachee.addEventListener("change", () => {
    dateAffichage.textContent = dateCachee.value;
  });
}

// GÉNÉRER INITIALEMENT LE CONTENU DE LA PAGE SUIVI (SYMPTÔMES) ET
// GÉNÉRER DYNAMIQUEMENT LE CONTENU SELON CE QUI EST ÉCRIT DANS LA BARRE DE RECHERCHE

async function initialiserSymptomes() {
  const reponse = await fetch("./data/symptomes.json");
  const reponseJson = await reponse.json();
  sectionsData = reponseJson.sections;

  afficherSections();

  const formulaire = document.getElementById("filtre-symptomes");
  const champRecherche = document.querySelector(".recherche-saisie");

  if (champRecherche) {
    champRecherche.addEventListener("input", (evt) => {
      afficherSections(evt.target.value);
    });
  }

  if (formulaire) {
    formulaire.addEventListener("submit", (evt) => {
      evt.preventDefault();
    });
  }
}

let sectionsData = [];

function sansAccents(texte) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function afficherSections(recherche = "") {
  const conteneur = document.querySelector(".section-liste-complete-symptomes");
  const gabaritSection = document.getElementById("gabarit-section-symptome");
  const gabaritItem = document.getElementById("gabarit-item-symptome");

  if (!conteneur || !gabaritSection || !gabaritItem) return;

  conteneur.innerHTML = "";

  const motCle = sansAccents(recherche);

  for (const section of sectionsData) {
    const itemsFiltres = !motCle
      ? section.items
      : section.items.filter((item) => sansAccents(item.nom).includes(motCle));

    if (itemsFiltres.length === 0) continue;

    const sectionClone = gabaritSection.content.cloneNode(true);
    const h2 = sectionClone.querySelector("h2");
    const liste = sectionClone.querySelector(".symptomes-liste");

    h2.textContent = section.titre;

    for (const item of itemsFiltres) {
      const itemClone = gabaritItem.content.cloneNode(true);
      const itemDiv = itemClone.querySelector(".item");
      const img = itemClone.querySelector("img");
      const p = itemClone.querySelector(".item-nom");

      itemDiv.classList.add(section.itemClass);
      img.src = item.icone;
      img.alt = item.nom;
      img.classList.add(section.imgClass);
      p.textContent = item.nom;

      liste.appendChild(itemClone);
    }

    conteneur.appendChild(sectionClone);

    activerClicItems();
  }
}

document.addEventListener("DOMContentLoaded", initialiserSymptomes);

//CHANGER DE COULEUR POUR LES SYMPTÔMES LORSQUE L'ITEM EST CLIQUÉ
function activerClicItems() {
  const itemsSymptome = document.querySelectorAll("div.item");

  if (itemsSymptome) {
    itemsSymptome.forEach((item) => {
      const imageCliquee = item.querySelector("img");

      item.addEventListener("click", () => {
        if (imageCliquee) {
          imageCliquee.classList.toggle("filtre-icone-symptome-active");
        }
        item.classList.toggle("clique");
      });
    });
  }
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

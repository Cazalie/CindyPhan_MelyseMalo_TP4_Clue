/******************** Vérification du thème ********************/
if (localStorage.getItem('theme') === 'sombre') {
    document.documentElement.classList.add('theme-sombre');
}

/********** Exécution après le chargement de la page **********/

document.addEventListener('DOMContentLoaded', () => {

    //BOUTON DE THÈME
    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
        if (localStorage.getItem('theme') === 'sombre') {
            toggle.checked = true;
        }

        toggle.addEventListener('change', () => {
            if (toggle.checked) {
                document.documentElement.classList.add('theme-sombre');
                localStorage.setItem('theme', 'sombre');
            } else {
                document.documentElement.classList.remove('theme-sombre');
                localStorage.setItem('theme', 'clair');
            }
        });
    }

    //BARRE DE MENU
    const menu = document.getElementById("menu");
    if (menu) {
        fetch("menu.html")
            .then(response => response.text())
            .then(html => {
                menu.innerHTML = html;
            });
    }

    //LISTE DES RAPPELS
    const rappels = document.getElementById("rappels");
    if (rappels) {
        fetch("liste-rappels.html")
            .then(response => response.text())
            .then(html => {
                rappels.innerHTML = html;
            });
    }

});
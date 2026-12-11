
/* =====================================
   JAVASCRIPT DU PORTFOLIO
   Thème sombre et animations au défilement.
===================================== */

// Attend le chargement complet de la page.
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. GESTION DU THÈME CLAIR ET SOMBRE
    ===================================== */

    // Récupère l'élément HTML principal.
    const html = document.documentElement;

    // Récupère le bouton de changement de thème.
    const themeButton = document.querySelector(".theme-toggle");

    // Vérifie si un thème a déjà été enregistré.
    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
        console.warn("Impossible de lire le thème enregistré.");
    }

    // Détecte le thème préféré de l'appareil.
    const prefersDark = window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Choisit le thème enregistré ou celui de l'appareil.
    const initialTheme =
        savedTheme === "dark" || savedTheme === "light"
            ? savedTheme
            : (prefersDark ? "dark" : "light");

    // Applique le thème sélectionné.
    html.setAttribute("data-theme", initialTheme);

    // Met à jour l'apparence et les informations du bouton.
    function updateThemeButton() {

        if (!themeButton) return;

        const isDark = html.getAttribute("data-theme") === "dark";

        // Change le symbole du bouton.
        themeButton.textContent = isDark ? "☀" : "☾";

        // Met à jour les informations d'accessibilité.
        themeButton.setAttribute(
            "aria-label",
            isDark ? "Activer le mode clair" : "Activer le mode sombre"
        );

        themeButton.setAttribute(
            "title",
            isDark ? "Activer le mode clair" : "Activer le mode sombre"
        );

        themeButton.setAttribute(
            "aria-pressed",
            isDark ? "true" : "false"
        );
    }

    // Affiche le bon symbole dès le chargement.
    updateThemeButton();

    // Change de thème lorsque l'utilisateur clique.
    if (themeButton) {

        themeButton.addEventListener("click", function () {

            // Détermine le thème actuel.
            const currentTheme = html.getAttribute("data-theme");

            // Inverse le thème actuel.
            const newTheme = currentTheme === "dark" ? "light" : "dark";

            // Applique le nouveau thème.
            html.setAttribute("data-theme", newTheme);

            // Enregistre le choix dans le navigateur.
            try {
                localStorage.setItem("portfolio-theme", newTheme);
            } catch (error) {
                console.warn("Impossible d'enregistrer le thème.");
            }

            // Actualise le bouton.
            updateThemeButton();
        });
    }


    /* =====================================
       2. ANIMATIONS AU DÉFILEMENT
    ===================================== */

    // Récupère tous les éléments à animer.
    const revealElements = document.querySelectorAll(".reveal");

    // Vérifie si l'utilisateur préfère réduire les animations.
    const reduceMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Si les animations sont désactivées, affiche directement les éléments.
    if (reduceMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    } else {

        // Observe l'entrée des éléments dans l'écran.
        const observer = new IntersectionObserver(

            function (entries, currentObserver) {

                entries.forEach(function (entry) {

                    // Vérifie si l'élément devient visible.
                    if (entry.isIntersecting) {

                        // Déclenche son animation.
                        entry.target.classList.add("is-visible");

                        // Arrête de surveiller cet élément.
                        currentObserver.unobserve(entry.target);
                    }
                });
            },

            {
                // L'animation commence lorsque 12 % de l'élément est visible.
                threshold: 0.12,

                // Déclenche légèrement avant que l'élément arrive complètement à l'écran.
                rootMargin: "0px 0px -35px 0px"
            }
        );

        // Lance l'observation de chaque élément.
        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    }


    /* =====================================
       3. BARRES DE PROGRESSION DES COMPÉTENCES
    ===================================== */

    // Récupère toutes les barres de progression.
    const skillBars = document.querySelectorAll(".skill-progress");

    skillBars.forEach(function (bar) {

        // Récupère le pourcentage indiqué dans le HTML.
        const level = bar.getAttribute("data-level");

        // Convertit la valeur en nombre.
        const percentage = Number(level);

        // Vérifie que le niveau est valide.
        if (Number.isFinite(percentage) && percentage >= 0 && percentage <= 100) {

            // Déclenche le remplissage de la barre.
            setTimeout(function () {
                bar.style.width = percentage + "%";
            }, 300);
        }
    });


    /* =====================================
       4. ANIMATION DES CARTES DE PROJETS
    ===================================== */

    // Récupère les cartes de projets.
    const projects = document.querySelectorAll(".project-item");

    // Ajoute un léger décalage à chaque carte.
    projects.forEach(function (project, index) {
        project.style.transitionDelay = (index * 0.08) + "s";
    });


    /* =====================================
       5. CONFIRMATION DU CHARGEMENT
    ===================================== */

    console.log("Portfolio chargé avec succès !");
});

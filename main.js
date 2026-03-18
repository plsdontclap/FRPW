document.addEventListener('DOMContentLoaded', () => {

  // --- GESTION DU MENU MOBILE ---
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const mobileNavContainer = document.querySelector('.mobile-nav');
  const desktopLinks = document.querySelector('.navbar-links');
  const desktopButtons = document.querySelector('.navbar-buttons');
  const body = document.body;

  if (mobileNavToggle && mobileNavContainer && desktopLinks && desktopButtons) {

    mobileNavToggle.addEventListener('click', () => {

      mobileNavToggle.classList.toggle('is-active');
      mobileNavContainer.classList.toggle('is-active');

      const isOpen = mobileNavContainer.classList.contains('is-active');

      // Bloque ou débloque le scroll du corps de la page
      if (isOpen) {
        body.classList.add('body-no-scroll');
      } else {
        body.classList.remove('body-no-scroll');
      }

      // Remplit le menu uniquement à l'ouverture
      if (isOpen) {
        mobileNavContainer.innerHTML = ''; // Vide le menu

        // Clone les liens
        const clonedLinks = desktopLinks.cloneNode(true);
        mobileNavContainer.appendChild(clonedLinks);

        // Crée la ligne de séparation
        const divider = document.createElement('hr');
        divider.className = 'mobile-nav-divider';
        mobileNavContainer.appendChild(divider);

        // Crée le conteneur pour les boutons
        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'mobile-nav-buttons';

        // Clone les boutons
        desktopButtons.querySelectorAll('a.btn').forEach(button => {
          const clonedButton = button.cloneNode(true);
          buttonsContainer.appendChild(clonedButton);
        });
        mobileNavContainer.appendChild(buttonsContainer);
      }
    });
  }

  // --- GESTION DES ANIMATIONS AU DÉFILEMENT (VERSION CORRIGÉE ET FIABLE) ---
  const sectionsToAnimate = document.querySelectorAll('.fade-in-section');

  // S'il n'y a rien à animer, on ne fait rien
  if (sectionsToAnimate.length > 0) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        // Si l'élément est en train d'entrer dans le champ de vision
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // On arrête d'observer cet élément une fois qu'il est visible
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1 // L'animation se déclenche quand 10% de l'élément est visible
    });

    // On lance l'observation sur chaque section
    sectionsToAnimate.forEach(section => {
      observer.observe(section);
    });
  }
});
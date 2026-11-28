document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });
    }

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (filterButtons.length > 0) {
        filterButtons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                filterButtons.forEach(b => b.classList.remove("active"));
                this.classList.add("active");

                const category = this.getAttribute("data-filter");

                projectCards.forEach(function (card) {
                    if (category === "all" || card.getAttribute("data-category") === category) {
                        card.style.display = "flex";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nom = document.getElementById("nom").value.trim();
            const prenom = document.getElementById("prenom").value.trim();
            const email = document.getElementById("email").value.trim();
            const objet = document.getElementById("objet").value;
            const message = document.getElementById("message").value.trim();

            const errorNom = document.getElementById("error-nom");
            const errorPrenom = document.getElementById("error-prenom");
            const errorEmail = document.getElementById("error-email");
            const errorObjet = document.getElementById("error-objet");
            const errorMessage = document.getElementById("error-message");
            const formSuccess = document.getElementById("form-success");

            errorNom.textContent = "";
            errorPrenom.textContent = "";
            errorEmail.textContent = "";
            errorObjet.textContent = "";
            errorMessage.textContent = "";
            formSuccess.textContent = "";

            let isValid = true;

            if (nom === "") {
                errorNom.textContent = "Veuillez saisir votre nom.";
                isValid = false;
            }

            if (prenom === "") {
                errorPrenom.textContent = "Veuillez saisir votre prénom.";
                isValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === "") {
                errorEmail.textContent = "Veuillez saisir votre adresse email.";
                isValid = false;
            } else if (!emailRegex.test(email)) {
                errorEmail.textContent = "Veuillez saisir une adresse email valide.";
                isValid = false;
            }

            if (objet === "") {
                errorObjet.textContent = "Veuillez sélectionner un objet.";
                isValid = false;
            }

            if (message.length < 20) {
                errorMessage.textContent = "Votre message doit contenir au moins 20 caractères (" + message.length + "/20).";
                isValid = false;
            }

            if (isValid) {
                formSuccess.textContent = "Merci " + prenom + " ! Votre message a bien été envoyé.";
                contactForm.reset();
            }
        });
    }
});

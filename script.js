// =================================
// VALMATY STUDIO
// MAIN INTERACTIONS
// =================================


// 1. MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// 2. SCROLL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


// 3. AUTOMATIC YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// 4. PROJECT LINKS

document.querySelectorAll("a.project-card").forEach(card => {

    card.addEventListener("click", event => {

        const destination = card.getAttribute("href");

        if (!destination) {

            event.preventDefault();

            return;

        }

        console.log("Opening project:", destination);

    });

});


// 5. PAGE LOADED

console.log("VALMATY STUDIO LOADED SUCCESSFULLY!");
console.log("Projects: NOIR BARBER CLUB, MIRA VISUAL PORTFOLIO");
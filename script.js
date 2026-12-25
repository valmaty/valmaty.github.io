// =========================
// VALMATY STUDIO
// MAIN JAVASCRIPT
// =========================


// 1. МОБИЛЬНОЕ МЕНЮ

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Закрытие меню после нажатия на ссылку

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 2. АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ

const revealElements = document.querySelectorAll(".reveal");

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


// 3. АВТОМАТИЧЕСКИЙ ГОД В ПОДВАЛЕ

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// 4. ПРОВЕРКА ЗАГРУЗКИ

console.log("VALMATY STUDIO LOADED!");
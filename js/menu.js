const nav = document.querySelector("nav");
const menuButton = document.querySelector(".menu_hamburger");

menuButton.setAttribute("aria-expanded", "false");

menuButton.addEventListener("click", function() {
    const isOpen = nav.classList.toggle("menu_open");
    menuButton.setAttribute("aria-expanded", isOpen);
});
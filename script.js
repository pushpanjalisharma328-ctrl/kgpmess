// ===================================
// 1. MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// ===================================
// 2. CLOSE MOBILE MENU AFTER CLICK
// ===================================

if (navLinks) {

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            if (menuToggle) {
                menuToggle.textContent = "☰";
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );
            }

        });

    });

}


// ===================================
// 3. INITIALIZE HOMEPAGE
// ===================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to HallBite!");

});

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        // Close mobile navigation after clicking a link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
            });

        });

    }


    // HOME DROPDOWN
    const homeDropdown = document.querySelector(".home-dropdown");
    const homeDropdownToggle = document.getElementById("homeDropdownToggle");
    const homeDropdownMenu = document.getElementById("homeDropdownMenu");

    if (homeDropdown && homeDropdownToggle && homeDropdownMenu) {

        // Open and close Home dropdown
        homeDropdownToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = homeDropdownMenu.classList.toggle("show");

            homeDropdownToggle.setAttribute("aria-expanded", isOpen);
        });

        // Close dropdown after selecting a link
        homeDropdownMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                homeDropdownMenu.classList.remove("show");
                homeDropdownToggle.setAttribute("aria-expanded", "false");

                // Also close mobile navigation
                if (navLinks && menuToggle) {
                    navLinks.classList.remove("show");
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            });

        });

        // Close dropdown when clicking outside
        document.addEventListener("click", function (event) {

            if (!homeDropdown.contains(event.target)) {
                homeDropdownMenu.classList.remove("show");
                homeDropdownToggle.setAttribute("aria-expanded", "false");
            }

        });

        // Close dropdown using Escape
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                homeDropdownMenu.classList.remove("show");  
                homeDropdownToggle.setAttribute("aria-expanded", "false");

                if (navLinks && menuToggle) {
                    navLinks.classList.remove("show");
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            }

        });

    }

});


/* =================================
   LUNTIAN - NAVIGATION MENU
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close mobile navigation
if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close navigation after selecting a link
    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =================================
   LUNTIAN - CATEGORY FILTER
================================= */

const collectionTabs = document.querySelectorAll(".collection-tab");
const foodCards = document.querySelectorAll(".food-card");

// Display selected category
function showCategory(category) {

    collectionTabs.forEach(function (tab) {

        const isActive = tab.dataset.category === category;

        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-pressed", isActive ? "true" : "false");

    });

    // Show only the selected food category
    foodCards.forEach(function (card) {

        const matchesCategory = card.dataset.category === category;

        card.hidden = !matchesCategory;

    });

}

// Make category buttons clickable
collectionTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        const selectedCategory = tab.dataset.category;

        showCategory(selectedCategory);

    });

});

// Display Main Dishes by default
showCategory("main");


/* =================================
   LUNTIAN - FOOD DETAILS POPUP
================================= */

// Modal elements
const foodModal = document.getElementById("foodModal");
const foodModalOverlay = document.getElementById("foodModalOverlay");
const foodModalClose = document.getElementById("foodModalClose");

// Food information elements
const modalFoodImage = document.getElementById("modalFoodImage");
const modalFoodName = document.getElementById("modalFoodName");
const modalFoodCategory = document.getElementById("modalFoodCategory");
const modalFoodDescription = document.getElementById("modalFoodDescription");
const modalFoodCounter = document.getElementById("modalFoodCounter");

// Navigation buttons
const modalPrevious = document.getElementById("modalPrevious");
const modalNext = document.getElementById("modalNext");

let currentFoodIndex = 0;
let visibleFoodCards = [];

const categoryNames = {
    main: "MAIN DISHES",
    snacks: "SNACKS",
    desserts: "DESSERTS",
    drinks: "DRINKS"
};


// Display selected food
function showFoodDetails() {

    const card = visibleFoodCards[currentFoodIndex];

    if (!card) return;

    const image = card.querySelector("img");
    const name = card.querySelector("h3");
    const description = card.querySelector("p");

    if (
        !image ||
        !name ||
        !description ||
        !modalFoodImage ||
        !modalFoodName ||
        !modalFoodDescription ||
        !modalFoodCategory ||
        !modalFoodCounter
    ) return;

    // Food image
    modalFoodImage.src = image.src;
    modalFoodImage.alt = image.alt || name.textContent.trim();

    // Food name
    modalFoodName.textContent = name.textContent.trim();

    // Food description
    modalFoodDescription.textContent = description.textContent.trim();

    // Food category
    const category = card.dataset.category || "main";

    modalFoodCategory.textContent =
        categoryNames[category] || category.toUpperCase();

    // Food counter
    modalFoodCounter.textContent =
        String(currentFoodIndex + 1).padStart(2, "0") +
        " / " +
        String(visibleFoodCards.length).padStart(2, "0");

}


// Open popup
function openFoodDetails(card) {

    if (!foodModal) {
        console.error("Food modal not found!");
        return;
    }

    // Get only currently visible food cards
    visibleFoodCards = Array.from(
        document.querySelectorAll(".food-card:not([hidden])")
    );

    // Find selected food
    currentFoodIndex = visibleFoodCards.indexOf(card);

    if (currentFoodIndex === -1) return;

    showFoodDetails();

    foodModal.hidden = false;
    foodModal.classList.add("active");

    document.body.style.overflow = "hidden";

}


// Close popup
function closeFoodDetails() {

    if (!foodModal) return;

    foodModal.classList.remove("active");
    foodModal.hidden = true;

    document.body.style.overflow = "";

}


// Click food cards
document.querySelectorAll(".food-card").forEach(function (card) {

    card.addEventListener("click", function (event) {

        event.preventDefault();

        openFoodDetails(card);

    });

});


// Next food
if (modalNext) {

    modalNext.addEventListener("click", function () {

        if (visibleFoodCards.length === 0) return;

        currentFoodIndex =
            (currentFoodIndex + 1) % visibleFoodCards.length;

        showFoodDetails();

    });

}


// Previous food
if (modalPrevious) {

    modalPrevious.addEventListener("click", function () {

        if (visibleFoodCards.length === 0) return;

        currentFoodIndex =
            (currentFoodIndex - 1 + visibleFoodCards.length) %
            visibleFoodCards.length;

        showFoodDetails();

    });

}


// Close button
if (foodModalClose) {

    foodModalClose.addEventListener("click", closeFoodDetails);

}


// Close by clicking overlay
if (foodModalOverlay) {

    foodModalOverlay.addEventListener("click", closeFoodDetails);

}


// Close using Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && foodModal && !foodModal.hidden) {
        closeFoodDetails();
    }

});


/* =================================
   LUNTIAN - OUR STORY IMAGE POPUP
================================= */

const storyImageModal = document.getElementById("storyImageModal");

function openStoryImage() {

    if (storyImageModal) {
        storyImageModal.classList.add("active");
    }

}

function closeStoryImage() {

    if (storyImageModal) {
        storyImageModal.classList.remove("active");
    }

}

if (storyImageModal) {

    storyImageModal.addEventListener("click", function (event) {

        if (event.target === this) {
            closeStoryImage();
        }

    });

}


/* =================================
   LUNTIAN - HOME DROPDOWN
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const homeDropdownToggle = document.getElementById("homeDropdownToggle");
    const homeDropdownMenu = document.getElementById("homeDropdownMenu");
    const homeDropdown = document.querySelector(".home-dropdown");

    if (!homeDropdownToggle || !homeDropdownMenu || !homeDropdown) {
        return;
    }

    // Open and close dropdown
    homeDropdownToggle.addEventListener("click", function () {

        const isOpen = homeDropdownMenu.classList.toggle("show");

        homeDropdownToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close when a section is selected
    homeDropdownMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            homeDropdownMenu.classList.remove("show");
            homeDropdownToggle.setAttribute("aria-expanded", "false");

        });

    });

    // Close when clicking outside
    document.addEventListener("click", function (event) {

        if (!homeDropdown.contains(event.target)) {

            homeDropdownMenu.classList.remove("show");
            homeDropdownToggle.setAttribute("aria-expanded", "false");

        }

    });

    // Close with Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            homeDropdownMenu.classList.remove("show");
            homeDropdownToggle.setAttribute("aria-expanded", "false");

        }

    });

});


/* =================================
   LUNTIAN - ABOUT SCROLL REVEAL
================================= */

const aboutSection = document.querySelector(".about");

if (aboutSection && "IntersectionObserver" in window) {

    aboutSection.classList.add("about-reveal");

    const aboutObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-active");

                aboutObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.05
    });

    aboutObserver.observe(aboutSection);

} else if (aboutSection) {

    aboutSection.classList.add("reveal-active");

}


/* =================================
   LUNTIAN - ORDER NOW BUTTON
================================= */

const modalOrderButton = document.getElementById("modalOrderButton");

if (modalOrderButton) {

    modalOrderButton.addEventListener("click", function () {

        window.location.href = "menu.html";

    });

}

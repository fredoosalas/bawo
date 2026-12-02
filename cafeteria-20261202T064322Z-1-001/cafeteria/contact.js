
/* =========================================
   LUNTIAN CAFETERIA
   CONTACT PAGE JAVASCRIPT
========================================= */


/* =========================================
   CONTACT FORM SUBMISSION
========================================= */

const contactForm = document.getElementById("contactForm");

const formFeedback = document.getElementById("formFeedback");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Prevent the page from refreshing
        event.preventDefault();


        // Ask for confirmation
        const confirmation = confirm(
            "Are you sure you want to send your message to LUNTIAN Cafeteria?"
        );


        // Stop if the user cancels
        if (!confirmation) {
            return;
        }


        // Get the user's name
        const customerName = document.getElementById("name").value.trim();


        // Display confirmation message
        formFeedback.textContent =
            "Thank you, " + customerName +
            "! Your message has been received. We appreciate you contacting LUNTIAN!";


        formFeedback.style.display = "block";


        // Reset the form
        contactForm.reset();


        // Bring the feedback message into view
        formFeedback.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}

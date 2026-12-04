
/* ==============================
   MOBILE NAVIGATION
================================ */

// Create mobile menu button
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

const menuButton = document.createElement("button");

menuButton.innerHTML = "☰";
menuButton.className = "menu-button";
menuButton.setAttribute("aria-label", "Toggle navigation");

navbar.insertBefore(menuButton, navLinks);

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuButton.innerHTML = "✕";
    } else {
        menuButton.innerHTML = "☰";
    }

});


// Close menu after clicking a link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuButton.innerHTML = "☰";

    });

});


/* ==============================
   ACTIVE NAVIGATION
================================ */

window.addEventListener("scroll", function () {

    const sections = document.querySelectorAll("section");

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    links.forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }

    });

});


/* ==============================
   SCROLL REVEAL ANIMATION
================================ */

const revealElements = document.querySelectorAll(
    ".about-content, .skill-card, .project-card, .activity-card"
);

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(function (element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});



/* ==============================
   CONTACT FORM SUBMISSION
================================ */

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");

const sendBtn = document.getElementById("send-btn");


contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check empty fields
    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.style.color = "#ff6b6b";

        return;

    }


    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";

        formMessage.style.color = "#ff6b6b";

        return;

    }


    // Disable button while sending
    sendBtn.disabled = true;

    sendBtn.textContent = "Sending...";

    formMessage.textContent = "";


    try {

        const response = await fetch(
            "https://formsubmit.co/ajax/gprathy@gmail.com",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                body: JSON.stringify({

                    name: name,

                    email: email,

                    message: message,

                    _subject: "New Portfolio Contact Message",

                    _template: "table"

                })

            }
        );


        const result = await response.json();


        if (response.ok && result.success === "true") {

            formMessage.textContent =
                "Thank you! Your message has been sent successfully.";

            formMessage.style.color = "#60a5fa";

            contactForm.reset();

        } else {

            formMessage.textContent =
                "Unable to send your message. Please try again.";

            formMessage.style.color = "#ff6b6b";

        }

    }

    catch (error) {

        formMessage.textContent =
            "Something went wrong. Please try again.";

        formMessage.style.color = "#ff6b6b";

    }

    finally {

        sendBtn.disabled = false;

        sendBtn.textContent = "Send Message";

    }

});

/* ==============================
   CURRENT YEAR IN FOOTER
================================ */

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        "© " + new Date().getFullYear() +
        " Prathyusha. All Rights Reserved.";

}

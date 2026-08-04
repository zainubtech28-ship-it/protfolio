/*==========================================
    PORTFOLIO SCRIPT
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================================
        ACTIVE NAVIGATION
    ==========================================*/

    const navLinks = document.querySelectorAll("nav ul li a");

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

    /*==========================================
        NAVBAR SHADOW
    ==========================================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.boxShadow = "0 5px 20px rgba(0,0,0,.5)";

        } else {

            header.style.boxShadow = "none";

        }

    });

    /*==========================================
        BACK TO TOP BUTTON
    ==========================================*/

    const topBtn = document.getElementById("topBtn");

    window.addEventListener("scroll", () => {

        if (!topBtn) return;

        if (window.scrollY > 300) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });

    if (topBtn) {

        topBtn.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /*==========================================
        FADE ANIMATION
    ==========================================*/

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("fade-up");

            }

        });

    }, {

        threshold: 0.2

    });

    document.querySelectorAll("section").forEach(section => {

        observer.observe(section);

    });

    /*==========================================
        TYPING EFFECT
    ==========================================*/

    const typing = document.getElementById("typing");

    if (typing) {

        const words = [

            "Full Stack Developer",

            "Web Developer",

            "Frontend Developer",

            "Backend Developer"

        ];

        let wordIndex = 0;

        let charIndex = 0;

        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                typing.textContent = currentWord.substring(0, charIndex++);

                if (charIndex > currentWord.length) {

                    deleting = true;

                    setTimeout(typeEffect, 1200);

                    return;

                }

            } else {

                typing.textContent = currentWord.substring(0, charIndex--);

                if (charIndex === 0) {

                    deleting = false;

                    wordIndex++;

                    if (wordIndex >= words.length) {

                        wordIndex = 0;

                    }

                }

            }

            setTimeout(typeEffect, deleting ? 60 : 120);

        }

        typeEffect();

    }

    /*==========================================
        PROFILE IMAGE EFFECT
    ==========================================*/

    const profile = document.querySelector(".home-image img");

    if (profile) {

        profile.addEventListener("mouseenter", () => {

            profile.style.transform = "scale(1.08) rotate(2deg)";

        });

        profile.addEventListener("mouseleave", () => {

            profile.style.transform = "scale(1) rotate(0deg)";

        });

    }

    /*==========================================
        PROJECT CARD EFFECT
    ==========================================*/

    const cards = document.querySelectorAll(".project-card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0px)";

        });

    });

    /*==========================================
        CERTIFICATE EFFECT
    ==========================================*/

    const certificates = document.querySelectorAll(".certificate-card");

    certificates.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "scale(1.03)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "scale(1)";

        });

    });

    /*==========================================
        BUTTON RIPPLE EFFECT
    ==========================================*/

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => {

        btn.addEventListener("click", function (e) {

            let ripple = document.createElement("span");

            ripple.classList.add("ripple");

            this.appendChild(ripple);

            let x = e.clientX - this.offsetLeft;

            let y = e.clientY - this.offsetTop;

            ripple.style.left = x + "px";

            ripple.style.top = y + "px";

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });

    /*==========================================
        LOADER (OPTIONAL)
    ==========================================*/

    const loader = document.getElementById("loader");

    if (loader) {

        window.addEventListener("load", () => {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 500);

        });

    }

    /*==========================================
        FOOTER YEAR
    ==========================================*/

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});
// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const data = {

            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value

        };

        try {

            const response = await fetch("/contact", {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(data)

            });

            const result = await response.json();

            if (result.success) {

                alert(result.message);

                contactForm.reset();

            } else {

                alert("Failed to send message.");

            }

        } catch (error) {

            console.error(error);

            alert("Server Error! Please try again.");

        }

    });

}
// ==========================================
// TIMER CONCEPTS
// setTimeout, clearTimeout,
// setInterval, clearInterval
// ==========================================


// ==========================================
// 1. setTimeout()
// Show welcome message after 2 seconds
// ==========================================

const welcomeMessage = document.getElementById("welcomeMessage");

const welcomeTimer = setTimeout(function () {

    if (welcomeMessage) {

        welcomeMessage.textContent =
            "Welcome to Zainudeen S Portfolio!";

    }

}, 2000);


// ==========================================
// 2. clearTimeout()
// Cancel the timeout when user clicks
// ==========================================

document.addEventListener("click", function () {

    clearTimeout(welcomeTimer);

});


// ==========================================
// 3. setInterval()
// Update live clock every 1 second
// ==========================================

const clock = document.getElementById("clock");

function updateClock() {

    if (clock) {

        const currentTime = new Date();

        clock.textContent =
            currentTime.toLocaleTimeString();

    }

}

// Display time immediately
updateClock();

// Update every second
const clockInterval = setInterval(updateClock, 1000);


// ==========================================
// 4. clearInterval()
// Stop interval when page is closed
// ==========================================

window.addEventListener("beforeunload", function () {

    clearInterval(clockInterval);

});
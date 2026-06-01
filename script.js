/* =========================
   MOBILE MENU
========================= */
function toggleMenu() {
    document
        .getElementById("navLinks")
        .classList.toggle("active");
}

function closeMenu() {
    document
        .getElementById("navLinks")
        .classList.remove("active");
}

/* =========================
   SCROLL ANIMATION
========================= */
const hiddenElements =
    document.querySelectorAll(".hidden");

const observer =
    new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    });

hiddenElements.forEach((el) => {
    observer.observe(el);
});

/* =========================
   ACTIVE NAVBAR
========================= */
const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 200;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
                sectionTop + sectionHeight
        ) {
            currentSection =
                section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href")
                .replace("#", "");

        if (href === currentSection) {
            link.classList.add("active");
        }
    });

});

/* =========================
   PROJECT CARD ANIMATION
========================= */
const cards =
    document.querySelectorAll(".project-card");

const cardObserver =
    new IntersectionObserver((entries) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

                setTimeout(() => {
                    entry.target.classList.add("show-card");
                }, index * 150);

            }

        });

    }, {
        threshold: 0.15
    });

cards.forEach((card) => {
    cardObserver.observe(card);
});

/* =========================
   SKILL BAR ANIMATION
========================= */
const skillBars =
    document.querySelectorAll(".progress-bar");

const skillObserver =
    new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const bar = entry.target;

                bar.style.width =
                    bar.dataset.width;
            }

        });

    }, {
        threshold: 0.5
    });

skillBars.forEach((bar) => {
    skillObserver.observe(bar);
});
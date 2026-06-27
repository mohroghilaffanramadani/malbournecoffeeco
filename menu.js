// ============================================================
// MENU DATA — SETIAP KATEGORI 1 FOTO LANDSCAPE
// ============================================================
const menuSlides = [
    {
        id: "coffee",
        image: "images/m1.png", 
    },
    {
        id: "milkshake",
        image: "images/m2.png",
    },
    {
        id: "healthy",
        image: "images/m3.png",
    },
    {
        id: "mocktail",
        image: "images/m4.png",
    },
    {
        id: "something",
        image: "images/m5.png",
    },
    {
        id: "tea",
        image: "images/m6.png",
    },
    {
        id: "signature",
        image: "images/m7.png",
    },
    {
        id: "iced",
        image: "images/m8.png",
    },
    {
        id: "milkcoffee",
        image: "images/m9.png",
    },
    {
        id: "milk",
        image: "images/m10.png",
    },
    {
        id: "breakfast",
        image: "images/m11.png",
    },
    {
        id: "chicken",
        image: "images/m12.png",
    },
];

// ============================================================
// RENDER SLIDES
// ============================================================
function renderSlides() {
    const container = document.getElementById("menu-slides-container");
    if (!container) return;

    let html = "";

    menuSlides.forEach((slide) => {
        const imageHtml = slide.image
            ? `<div class="menu-slide-image" style="background-image: url('${slide.image}');"></div>`
            : `<div class="menu-slide-placeholder"><i class="fas fa-image"></i></div>`;

        html += `
            <div class="menu-slide" data-id="${slide.id}">
                ${imageHtml}
            </div>
        `;
    });

    container.innerHTML = html;
}

// ============================================================
// NAVBAR SCROLL
// ============================================================
const navbar = document.querySelector(".navbar");
let navbarTicking = false;

window.addEventListener(
    "scroll",
    function () {
        if (!navbarTicking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    navbar.classList.add("scrolled");
                } else {
                    navbar.classList.remove("scrolled");
                }
                navbarTicking = false;
            });
            navbarTicking = true;
        }
    },
    { passive: true }
);

// ============================================================
// MOBILE NAV TOGGLE
// ============================================================
document.addEventListener("DOMContentLoaded", function () {
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const body = document.body;

    const navOverlay = document.createElement("div");
    navOverlay.className = "nav-overlay";
    document.body.appendChild(navOverlay);

    navToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
        navOverlay.classList.toggle("active");
        body.style.overflow = navMenu.classList.contains("active") ? "hidden" : "";

        const icon = this.querySelector("i");
        if (navMenu.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    navOverlay.addEventListener("click", function () {
        navMenu.classList.remove("active");
        this.classList.remove("active");
        body.style.overflow = "";
        const icon = navToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    });

    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");
    dropdownToggles.forEach((toggle) => {
        toggle.addEventListener("click", function (e) {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                e.stopPropagation();
                const dropdown = this.closest(".dropdown");
                dropdown.classList.toggle("active");
            }
        });
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 1024) {
            navMenu.classList.remove("active");
            navOverlay.classList.remove("active");
            body.style.overflow = "";
            const icon = navToggle.querySelector("i");
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
            document.querySelectorAll(".dropdown").forEach((d) => {
                d.classList.remove("active");
            });
        }
    });

    renderSlides();
});
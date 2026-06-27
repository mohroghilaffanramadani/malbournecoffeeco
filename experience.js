// experience.js
document.addEventListener("DOMContentLoaded", function () {
  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.querySelector('.navbar');
  
  function updateNavbarOnScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  updateNavbarOnScroll();
  window.addEventListener('scroll', updateNavbarOnScroll);
  
  // ===== MOBILE & TABLET MENU TOGGLE - TAMBAHKAN INI =====
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  // Buat overlay element jika belum ada
  let navOverlay = document.querySelector('.nav-overlay');
  if (!navOverlay) {
    navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);
  }
  
  // Toggle menu saat hamburger diklik
  if (navToggle) {
    navToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      const icon = this.querySelector('i');
      navMenu.classList.toggle('active');
      navOverlay.classList.toggle('active');
      
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        document.body.style.overflow = 'hidden';
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = '';
      }
    });
  }
  
  // Tutup menu saat klik overlay
  if (navOverlay) {
    navOverlay.addEventListener('click', function() {
      navMenu.classList.remove('active');
      navOverlay.classList.remove('active');
      
      if (navToggle) {
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
      
      document.body.style.overflow = '';
      
      // Tutup semua dropdown yang terbuka
      document.querySelectorAll('.dropdown.active').forEach(drop => {
        drop.classList.remove('active');
      });
    });
  }
  
  // Tutup menu saat resize ke desktop
  window.addEventListener('resize', function() {
    if (window.innerWidth > 1024) {
      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        if (navToggle) {
          const icon = navToggle.querySelector('i');
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
        document.body.style.overflow = '';
      }
    }
  });
  
  // ===== DROPDOWN MENU UNTUK MOBILE & TABLET =====
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      // Cek apakah di mobile atau tablet (max-width: 1024px)
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        e.stopPropagation();
        const dropdown = this.closest('.dropdown');
        
        // Tutup dropdown lain yang terbuka
        dropdownToggles.forEach(otherToggle => {
          const otherDropdown = otherToggle.closest('.dropdown');
          if (otherDropdown !== dropdown && otherDropdown.classList.contains('active')) {
            otherDropdown.classList.remove('active');
          }
        });
        
        // Toggle dropdown yang diklik
        dropdown.classList.toggle('active');
      }
    });
  });
  
  // ===== SET ACTIVE LINK DI NAVBAR =====
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.classList.remove("active");

    const href = link.getAttribute("href");
    if (currentPage === "experience.html" && href && href.includes("experience")) {
      link.classList.add("active");
    } else if (currentPage === "" || currentPage === "index.html") {
      if (href && (href.includes("index.html#home") || href === "index.html")) {
        link.classList.add("active");
      }
    }
  });
  
  // Active link untuk dropdown items
  const dropdownItems = document.querySelectorAll('.dropdown-item');
  dropdownItems.forEach(item => {
    if (item.getAttribute('href') === 'experience.html') {
      item.classList.add('active');
    }
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
      }
    });
  }, observerOptions);

  document
    .querySelectorAll(".animate-left, .animate-right, .animate-up")
    .forEach((el) => {
      observer.observe(el);
    });

  // ===== PARALLAX EFFECT UNTUK HERO =====
  const heroSection = document.querySelector(".exp-hero");
  const heroBackground = document.querySelector(".exp-hero-background");

  if (heroSection && heroBackground) {
    window.addEventListener(
      "scroll",
      function () {
        const scrollPosition = window.scrollY;
        const heroTop = heroSection.offsetTop;
        const heroHeight = heroSection.offsetHeight;

        if (scrollPosition <= heroTop + heroHeight) {
          const yOffset = scrollPosition * 0.5;
          heroBackground.style.transform = `translateY(${yOffset}px) scale(1.1)`;
        }
      },
      { passive: true },
    );
  }

  // ===== COUNTER ANIMATION UNTUK STATS =====
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const statNumbers = entry.target.querySelectorAll(".stat-number");
          statNumbers.forEach((stat) => {
            const text = stat.textContent;
            if (text.includes("+")) {
              const value = parseInt(text);
              animateCounter(stat, 0, value, 2000);
            } else if (text === "∞") {
              // Infinity symbol, no animation needed
            } else {
              const value = parseInt(text);
              animateCounter(stat, 0, value, 2000);
            }
          });
        }
      });
    },
    { threshold: 0.5 },
  );

  const statsSection = document.querySelector(".philosophy-stats");
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      element.textContent = value + (end >= 5 ? "+" : "");
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // ===== SMOOTH SCROLL UNTUK ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      if (href === "#" || this.classList.contains("dropdown-toggle")) {
        return;
      }

      e.preventDefault();

      const targetElement = document.querySelector(href);
      if (targetElement) {
        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition = targetElement.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
      
      // Tutup menu mobile setelah klik anchor link
      if (window.innerWidth <= 1024 && navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        if (navToggle) {
          const icon = navToggle.querySelector('i');
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
        document.body.style.overflow = '';
      }
    });
  });

  // ===== INITIAL CHECK FOR VISIBLE ELEMENTS =====
  setTimeout(() => {
    document
      .querySelectorAll(".animate-left, .animate-right, .animate-up")
      .forEach((el) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight * 0.8) {
          el.classList.add("revealed");
        }
      });
  }, 200);
});

// Supabase function (tetap sama)
async function loadExperienceMedia() {
  // ... kode supabase Anda tetap sama ...
}

loadExperienceMedia();
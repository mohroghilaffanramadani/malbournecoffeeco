// Beans Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
    const animateElements = document.querySelectorAll('.category-card, .product-card, .howto-step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
});

// ===== LOAD RETAIL BEANS IMAGES FROM SUPABASE =====

async function loadBeansMedia() {

  const { data, error } = await supabaseClient
    .from("media")
    .select("*")
    .eq("category", "retail-beans");

  if (error) {
    console.log("ERROR LOAD BEANS:", error);
    return;
  }

  data.forEach((item) => {

    if (item.position == 1) {
      const el = document.querySelector(".espresso-bg");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

    if (item.position == 2) {
      const el = document.querySelector(".filter-bg");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

    if (item.position == 3) {
      const el = document.querySelector(".signature-blend");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

    if (item.position == 4) {
      const el = document.querySelector(".house-blend");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

    if (item.position == 5) {
      const el = document.querySelector(".decaf-espresso");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

    if (item.position == 6) {
      const el = document.querySelector(".ethiopia-guji");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

    if (item.position == 7) {
      const el = document.querySelector(".kenya");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

    if (item.position == 8) {
      const el = document.querySelector(".colombia-geisha");
      if (el) el.style.backgroundImage = `url(${item.url})`;
    }

  });

}

loadBeansMedia();
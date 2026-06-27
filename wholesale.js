// Wholesale Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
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
    
    // ===== MOBILE MENU TOGGLE =====
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            const icon = this.querySelector('i');
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            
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
    
    overlay.addEventListener('click', function() {
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        
        document.body.style.overflow = '';
        
        document.querySelectorAll('.dropdown.active').forEach(drop => {
            drop.classList.remove('active');
        });
    });
    
    window.addEventListener('resize', function() {
        // Ubah dari 768 menjadi 1024 untuk tablet
        if (window.innerWidth > 1024) {
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            
            document.body.style.overflow = '';
            
            // Reset dropdown saat resize ke desktop
            document.querySelectorAll('.dropdown.active').forEach(drop => {
                drop.classList.remove('active');
            });
        }
    });
    
    // ===== DROPDOWN MENU - PERBAIKAN UNTUK TABLET =====
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            // Ubah dari 768 menjadi 1024 untuk mencakup tablet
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
    
    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '') return;
            
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                e.preventDefault();
                
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Ubah dari 768 menjadi 1024 untuk tablet
                if (window.innerWidth <= 1024 && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    overlay.classList.remove('active');
                    
                    const icon = navToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                    
                    document.body.style.overflow = '';
                }
            }
        });
    });
    
    // ===== ACTIVE LINK HANDLING =====
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        if (href && href.includes('wholesale.html')) {
            link.classList.add('active');
        } else if (href && !href.includes('wholesale.html')) {
            link.classList.remove('active');
        }
    });
    
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        if (item.getAttribute('href') === 'wholesale.html') {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
    const animateElements = document.querySelectorAll(
        '.audience-card, .partner-step, .offer-grid, .approach-content, .differentiation-content'
    );
    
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
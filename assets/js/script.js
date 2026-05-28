document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    const headerActions = document.querySelector('.header-actions');
    const toggleIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        headerActions.classList.toggle('active');
        
        // Toggle menu icons between hamburger and close
        if (navLinks.classList.contains('active')) {
            toggleIcon.className = 'ri-close-line';
        } else {
            toggleIcon.className = 'ri-menu-line';
        }
    });

    // Close menu when a navigation item is clicked
    document.querySelectorAll('.Menu').forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            headerActions.classList.remove('active');
            toggleIcon.className = 'ri-menu-line';
        });
    });

    // 2. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animations (Premium Fade/Slide effect)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once it is revealed, we can stop observing it
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });
});

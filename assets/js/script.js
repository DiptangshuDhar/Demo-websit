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

    // 2.5. Theme Switcher (Dark / Light Mode)
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleIcon = themeToggle.querySelector('i');

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.classList.add('dark-theme');
        themeToggleIcon.className = 'ri-sun-line';
    } else {
        document.body.classList.remove('dark-theme');
        themeToggleIcon.className = 'ri-moon-line';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            themeToggleIcon.className = 'ri-sun-line';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggleIcon.className = 'ri-moon-line';
            localStorage.setItem('theme', 'light');
        }
    });

    // 3. Scroll Reveal Animations (Premium Fade/Slide effect)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Specific trigger for Stats Section Counters
                if (entry.target.id === 'stats-section') {
                    animateCounters();
                }
                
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

    // 4. Stats Counter Animation Function
    function animateCounters() {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = parseFloat(stat.getAttribute('data-target'));
            const prefix = stat.getAttribute('data-prefix') || '';
            const suffix = stat.getAttribute('data-suffix') || '';
            const duration = 1500; // 1.5 seconds animation
            const startVal = stat.getAttribute('data-prefix') ? 100 : 0; // if speed query, start from 100 and countdown
            let startTime = null;

            function step(timestamp) {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                
                let currentVal;
                if (target < startVal) {
                    // Countdown (e.g. query speed 100ms -> 12ms)
                    currentVal = Math.floor(startVal - (progress * (startVal - target)));
                } else {
                    // Countup
                    currentVal = Math.floor(progress * target);
                }

                stat.textContent = prefix + currentVal + suffix;
                
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    stat.textContent = prefix + target + suffix;
                }
            }
            window.requestAnimationFrame(step);
        });
    }

    // 5. Interactive Demo Section Logic
    const tabs = document.querySelectorAll('.demo-tab');
    const panels = document.querySelectorAll('.tab-panel');
    let activeTabIndex = 0;
    const tabCycleDuration = 8000; // 8 seconds per tab
    let tabProgressPercent = 0;
    let progressTimer = null;

    function switchTab(index) {
        // Clear active classes
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        
        // Reset all progress bars
        document.querySelectorAll('.tab-progress').forEach(p => p.style.width = '0%');

        // Set active tab & panel
        tabs[index].classList.add('active');
        const tabName = tabs[index].getAttribute('data-tab');
        const targetPanel = document.getElementById(`panel-${tabName}`);
        if (targetPanel) targetPanel.classList.add('active');
        
        activeTabIndex = index;
        tabProgressPercent = 0;

        // Perform specific panel reset/triggers
        if (tabName === 'ingest') {
            startLiveIngestionLog();
        } else {
            stopLiveIngestionLog();
        }

        if (tabName === 'segment') {
            animateSegmentDonut();
        }
    }

    function startProgressTracker() {
        if (progressTimer) clearInterval(progressTimer);
        progressTimer = setInterval(() => {
            tabProgressPercent += (100 / (tabCycleDuration / 50)); // update every 50ms
            if (tabProgressPercent >= 100) {
                tabProgressPercent = 0;
                activeTabIndex = (activeTabIndex + 1) % tabs.length;
                switchTab(activeTabIndex);
            }
            const activeProgressBar = tabs[activeTabIndex].querySelector('.tab-progress');
            if (activeProgressBar) {
                activeProgressBar.style.width = `${tabProgressPercent}%`;
            }
        }, 50);
    }

    // Initialize Demo Section
    switchTab(0);
    startProgressTracker();

    // User interactions on tabs
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            // Stop auto cycle once user interacts
            clearInterval(progressTimer);
            document.querySelectorAll('.tab-progress').forEach(p => p.style.width = '0%');
            switchTab(index);
        });
    });

    // Ingestion Panel Logger Simulation
    const eventStreamLog = document.getElementById('eventStreamLog');
    let logInterval = null;
    const mockEvents = [
        { source: 'Web', action: 'page_view', detail: '/pricing', color: '#60a5fa' },
        { source: 'Mobile', action: 'button_click', detail: 'start_trial', color: '#f472b6' },
        { source: 'CRM', action: 'profile_sync', detail: 'customer_9921', color: '#fbbf24' },
        { source: 'Web', action: 'add_to_cart', detail: 'item_id_891', color: '#60a5fa' },
        { source: 'Web', action: 'checkout_start', detail: 'total_$249.00', color: '#60a5fa' },
        { source: 'Mobile', action: 'app_launch', detail: 'v2.4.1', color: '#f472b6' },
        { source: 'CRM', action: 'offline_sale', detail: 'store_chicago', color: '#fbbf24' },
        { source: 'Web', action: 'search_query', detail: 'customer data platform', color: '#60a5fa' }
    ];

    function startLiveIngestionLog() {
        if (logInterval) clearInterval(logInterval);
        
        // Add initial batch of logs
        if (eventStreamLog.children.length === 0) {
            for (let i = 0; i < 4; i++) {
                addLogLine();
            }
        }

        logInterval = setInterval(() => {
            addLogLine();
        }, 2200);
    }

    function stopLiveIngestionLog() {
        if (logInterval) clearInterval(logInterval);
    }

    function addLogLine() {
        if (!eventStreamLog) return;
        const randomEvent = mockEvents[Math.floor(Math.random() * mockEvents.length)];
        const time = new Date().toLocaleTimeString();
        const randMs = Math.floor(Math.random() * 90) + 10;
        
        const row = document.createElement('div');
        row.className = 'event-row';
        row.innerHTML = `<span class="event-time">[${time}]</span><span class="event-method" style="color: ${randomEvent.color}">[${randomEvent.source}]</span><span class="event-payload">${randomEvent.action}: ${randomEvent.detail} (${randMs}ms)</span>`;
        
        eventStreamLog.insertBefore(row, eventStreamLog.firstChild);
        
        // Keep logs capped to prevent overflow
        if (eventStreamLog.children.length > 8) {
            eventStreamLog.removeChild(eventStreamLog.lastChild);
        }
    }

    // Identity Resolution Panel Merging Logic
    const mergeBtn = document.getElementById('mergeBtn');
    const rawCard1 = document.getElementById('rawCard1');
    const rawCard2 = document.getElementById('rawCard2');
    const unifiedCard = document.getElementById('unifiedCard');

    mergeBtn.addEventListener('click', () => {
        if (mergeBtn.classList.contains('merged')) {
            // Reset
            mergeBtn.classList.remove('merged');
            mergeBtn.textContent = 'Resolve Identity';
            rawCard1.style.opacity = '1';
            rawCard1.style.transform = 'scale(1)';
            rawCard2.style.opacity = '1';
            rawCard2.style.transform = 'scale(1)';
            unifiedCard.classList.remove('active');
        } else {
            // Animate Merge
            mergeBtn.classList.add('merged');
            mergeBtn.textContent = 'Reset Demo';
            rawCard1.style.opacity = '0.2';
            rawCard1.style.transform = 'scale(0.9) translateX(30px)';
            rawCard2.style.opacity = '0.2';
            rawCard2.style.transform = 'scale(0.9) translateX(-30px)';
            unifiedCard.classList.add('active');
        }
    });

    // Audience Segmentation Donut Number Animation
    function animateSegmentDonut() {
        const donutNumber = document.querySelector('.donut-number');
        if (!donutNumber) return;
        
        const targetNumber = 42109;
        const duration = 1200;
        let startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const current = Math.floor(progress * targetNumber);
            donutNumber.textContent = current.toLocaleString();
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                donutNumber.textContent = targetNumber.toLocaleString();
            }
        }
        window.requestAnimationFrame(step);
    }

    // 6. FAQ Accordion Click Toggles
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));
            // Open clicked item if it was closed
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // FAQ Real-Time Search Filter
    const faqSearch = document.getElementById('faqSearch');
    faqSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        faqItems.forEach(item => {
            const qText = item.querySelector('.faq-question h3').textContent.toLowerCase();
            const aText = item.querySelector('.faq-answer-content p').textContent.toLowerCase();
            
            if (qText.includes(query) || aText.includes(query)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });

    // 7. Footer Newsletter Signup Live Form Validation & Feedback
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterSubmitBtn = document.getElementById('newsletterSubmitBtn');
    const newsletterFeedback = document.getElementById('newsletterFeedback');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailVal = newsletterEmail.value.trim();
        
        // Simple regex verification
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            newsletterFeedback.className = 'form-feedback error';
            newsletterFeedback.textContent = 'Please enter a valid email address.';
            return;
        }

        // Simulate API call
        newsletterSubmitBtn.disabled = true;
        newsletterSubmitBtn.innerHTML = 'Subscribing...';
        newsletterFeedback.textContent = '';

        setTimeout(() => {
            newsletterSubmitBtn.style.display = 'none';
            newsletterEmail.style.display = 'none';
            newsletterForm.querySelector('.newsletter-input-group').style.display = 'none';
            
            newsletterFeedback.className = 'form-feedback success';
            newsletterFeedback.innerHTML = `<i class="ri-checkbox-circle-fill"></i> Thank you! Verification email sent to <strong>${emailVal}</strong>.`;
        }, 1000);
    });
});

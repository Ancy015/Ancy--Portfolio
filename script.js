document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.panel');

    // Smooth navigation and active state
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Update active nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Scroll to section
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Intersection Observer for scroll-based active state
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // Progress bar animation on scroll
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.progress');
                bars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);
                });
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => progressObserver.observe(section));

    // Typing Effect Logic (Multi-phrase loop)
    const textElement = document.querySelector('.typing-text');
    const phrases = [
        "Aspiring Full Stack Developer",
        "Computer Science Student",
        "Basher"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let deleteOffset = 0;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (!isDeleting) {
            // Typing: Standard "texting" format (Left to Right)
            textElement.textContent = currentPhrase.substring(0, charIndex);
            charIndex++;

            if (charIndex > currentPhrase.length) {
                isDeleting = true;
                deleteOffset = 0; // Initialize deletion from the start
                setTimeout(typeEffect, 2000); // Pause after typing
                return;
            }
            setTimeout(typeEffect, 100);
        } else {
            // Deleting: Custom "Left to Right" deletion as requested
            // We remove characters from the BEGINNING of the string
            textElement.textContent = currentPhrase.substring(deleteOffset);
            deleteOffset++;

            if (deleteOffset > currentPhrase.length) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                charIndex = 0; // Reset for next phrase
                setTimeout(typeEffect, 500); // Short pause before next phrase
                return;
            }
            setTimeout(typeEffect, 50); // Faster deletion speed
        }
    }

    typeEffect();

    // premium Reveal Animation for Skills & Education
    const revealCards = document.querySelectorAll('.skill-matrix-card, .timeline-card');
    const revealObserverOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealCards.forEach(card => revealObserver.observe(card));

    // Project & Internship Toggle Logic
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const toggleContents = document.querySelectorAll('.toggle-content');

    if (toggleBtns && toggleBtns.length > 0) {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const target = this.getAttribute('data-target');

                // Update active button
                toggleBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                // Update visible content with a smooth transition
                toggleContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === target) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }

    // Make simple project cards clickable for better UX
    const projectCards = document.querySelectorAll('.portfolio-card');
    projectCards.forEach(card => {
        card.addEventListener('click', function (e) {
            // If the user clicked a link, a button, or an icon inside a link, don't trigger the card click
            if (e.target.closest('a')) return;

            // Only auto-click if there's exactly one main view button
            const actionBtns = this.querySelectorAll('.view-btn');
            if (actionBtns.length === 1) {
                window.open(actionBtns[0].href, '_blank');
            }
        });
    });

    // Certifications & Engagement Toggle Logic
    const certToggleBtns = document.querySelectorAll('.cert-toggle-btn');
    const certToggleContents = document.querySelectorAll('.cert-toggle-content');

    if (certToggleBtns && certToggleBtns.length > 0) {
        certToggleBtns.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const target = this.getAttribute('data-target');

                // Update active button
                certToggleBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                // Update visible content
                certToggleContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === target) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }

});

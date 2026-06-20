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

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (!isDeleting) {
            // Typing: Standard "texting" format (Left to Right)
            textElement.textContent = currentPhrase.substring(0, charIndex);
            charIndex++;

            if (charIndex > currentPhrase.length) {
                isDeleting = true;
                charIndex = currentPhrase.length; // Start deleting from the last character
                setTimeout(typeEffect, 2000); // Pause after typing
                return;
            }
            setTimeout(typeEffect, 100);
        } else {
            // Deleting: Standard backspacing (Smooth and modern)
            textElement.textContent = currentPhrase.substring(0, charIndex);
            charIndex--;

            if (charIndex < 0) {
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

    // Navigation entrance logic (slides items in one by one)
    navItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 150 * index + 300);
    });

    // Premium Reveal Animation for ALL sections
    // This selection now captures all major containers and their direct headers/cards
    const revealElements = document.querySelectorAll(
        '.panel-header, .hero-container > *, ' + 
        '.about-images-hero, .about-card-container, ' +
        '.skill-matrix-card, .portfolio-card, .edu-step-row, ' +
        '.cert-card, .contact-container > *, .event-horizontal-card, ' +
        '.community-event-box, .skill-item-row, .panel > p, .panel > div:not(.sidebar)'
    );

    const revealObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, revealObserverOptions);

    revealElements.forEach((el, index) => {
        if (!el.classList.contains('scroll-reveal')) {
            el.classList.add('scroll-reveal');
        }
        
        // Add staggered delays for items in the same container
        const parent = el.parentElement;
        const indexInParent = Array.from(parent.children).indexOf(el);
        if (indexInParent > 0) {
            el.style.transitionDelay = `${indexInParent * 0.1}s`;
        }
        
        // Specialized classes for About section to slide in from different sides
        if (el.closest('#about')) {
            if (el.classList.contains('about-images-hero')) el.classList.add('reveal-left');
            if (el.classList.contains('about-card-container')) el.classList.add('reveal-right');
        }
        
        revealObserver.observe(el);
    });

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
                    if (content.id === target) {
                        content.classList.add('active');
                        content.style.display = 'block';
                    } else {
                        content.classList.remove('active');
                        content.style.display = 'none';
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
                    if (content.id === target) {
                        content.classList.add('active');
                        content.style.display = 'block';
                        if (target === 'community-view') {
                            content.scrollIntoView({ behavior: 'smooth' });
                        }
                    } else {
                        content.classList.remove('active');
                        content.style.display = 'none';
                    }
                });
            });
        });
    }

    // Community modal viewer (keeps the grid layout unchanged)
    const communityImageCards = Array.from(document.querySelectorAll('#communityEventGrid .event-main-photo'));
    const communityModal = document.getElementById('communityModal');
    const communityModalImage = document.getElementById('communityModalImage');
    const communityModalTitle = document.getElementById('communityModalTitle');
    const communityModalMeta = document.getElementById('communityModalMeta');
    const communityModalDesc = document.getElementById('communityModalDesc');
    const communityPrevBtn = document.getElementById('communityPrevBtn');
    const communityNextBtn = document.getElementById('communityNextBtn');
    const communityModalClose = document.getElementById('communityModalClose');

    const communityDetailMap = {
        'basher.img.jpeg': {
            title: 'Community Hub',
            meta: 'Basher Community Event',
            desc: 'A collaborative event where members shared project ideas, discussed workflows, and learned through peer mentoring.'
        },
        'techwork.img.jpeg': {
            title: 'Innovation Lab',
            meta: 'Hands-on Collaboration',
            desc: 'Focused on practical building sessions, code discussions, and teamwork to create useful prototypes.'
        },
        'ai.img.jpeg': {
            title: 'AI Integration',
            meta: 'Applied AI Session',
            desc: 'Explored AI-based solutions and how to integrate them into student projects for real-world impact.'
        },
        'github.img.jpeg': {
            title: 'Open Source',
            meta: 'GitHub Contribution Event',
            desc: 'Covered contribution workflow, collaboration etiquette, and version control best practices in team projects.'
        },
        'dataanalaysis.img.jpeg': {
            title: 'Data Insights',
            meta: 'Data Discussion Event',
            desc: 'Discussed analytics fundamentals, data storytelling, and using insights to improve decision-making.'
        }
    };

    let communityIndex = 0;

    function getCommunityCardDetails(imageElement) {
        const eventBox = imageElement.closest('.community-event-box');
        if (!eventBox) {
            return {
                title: 'Community Event',
                meta: 'Community Innovation',
                desc: 'Community event snapshot and activity details.'
            };
        }

        const titleElement = eventBox.querySelector('.event-box-header h4');
        const metaElement = eventBox.querySelector('.event-box-meta');
        const descElement = eventBox.querySelector('.event-box-footer p');

        return {
            title: titleElement ? titleElement.textContent : 'Community Event',
            meta: metaElement ? metaElement.textContent : 'Community Innovation',
            desc: descElement ? descElement.textContent : 'Community event snapshot and activity details.'
        };
    }

    function getCommunityDetails(src, fallbackAlt) {
        const fileName = src.split('/').pop().split('?')[0];
        return communityDetailMap[fileName] || {
            title: fallbackAlt || 'Community Event',
            meta: 'Community Innovation',
            desc: 'Community event snapshot and activity details.'
        };
    }

    function renderCommunityModal(index) {
        if (!communityImageCards.length || !communityModalImage) return;

        const selected = communityImageCards[index];
        const details = getCommunityCardDetails(selected);

        communityModalImage.src = selected.getAttribute('src') || '';
        communityModalImage.alt = selected.getAttribute('alt') || 'Community Event Image';
        if (communityModalTitle) communityModalTitle.textContent = details.title;
        if (communityModalMeta) communityModalMeta.textContent = details.meta;
        if (communityModalDesc) communityModalDesc.textContent = details.desc;
    }

    function openCommunityModal(index) {
        if (!communityModal) return;
        communityIndex = index;
        renderCommunityModal(communityIndex);
        communityModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCommunityModal() {
        if (!communityModal) return;
        communityModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (communityImageCards.length > 0 && communityModal) {
        communityImageCards.forEach((img, index) => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                openCommunityModal(index);
            });
        });

        if (communityPrevBtn) {
            communityPrevBtn.addEventListener('click', () => {
                communityIndex = (communityIndex - 1 + communityImageCards.length) % communityImageCards.length;
                renderCommunityModal(communityIndex);
            });
        }

        if (communityNextBtn) {
            communityNextBtn.addEventListener('click', () => {
                communityIndex = (communityIndex + 1) % communityImageCards.length;
                renderCommunityModal(communityIndex);
            });
        }

        if (communityModalClose) {
            communityModalClose.addEventListener('click', closeCommunityModal);
        }

        communityModal.addEventListener('click', (e) => {
            if (e.target === communityModal) closeCommunityModal();
        });

        document.addEventListener('keydown', (e) => {
            if (!communityModal.classList.contains('active')) return;
            if (e.key === 'Escape') closeCommunityModal();
            if (e.key === 'ArrowLeft' && communityPrevBtn) communityPrevBtn.click();
            if (e.key === 'ArrowRight' && communityNextBtn) communityNextBtn.click();
        });
    }

    // Event box grid (one event per box, supports image/video media)
    const communityEventGrid = document.getElementById('communityEventGrid');
    const eventBoxModal = document.getElementById('eventBoxModal');
    const eventBoxModalImage = document.getElementById('eventBoxModalImage');
    const eventBoxModalVideo = document.getElementById('eventBoxModalVideo');
    const eventBoxModalTitle = document.getElementById('eventBoxModalTitle');
    const eventBoxModalMeta = document.getElementById('eventBoxModalMeta');
    const eventBoxModalDesc = document.getElementById('eventBoxModalDesc');
    const eventBoxPrevBtn = document.getElementById('eventBoxPrevBtn');
    const eventBoxNextBtn = document.getElementById('eventBoxNextBtn');
    const eventBoxModalClose = document.getElementById('eventBoxModalClose');

    const communityEvents = [
        {
            title: 'Badge Day Celebration',
            meta: 'Byte Bash Blitz - 2025',
            desc: '✨ Proud to share a milestone in my learning journey. Through consistent effort and collaboration, I earned recognition as a certified Basher in the Byte Bash Blitz program. This experience helped me step out of my comfort zone, strengthen my problem-solving skills, and grow both technically and personally. More than just an achievement, it reflects my commitment to continuous learning and improvement. Grateful for the support from mentors and the community. Looking forward to growing further. 💻✨',
            photos: [
                'assets/basher.img.jpeg',
                'assets/bashercerification.img.jpeg',
                'assets/badgedaymasterclan.img.jpeg',
                'assets/badgeday.img.jpeg'
            ]
        },
        {
            title: 'Clan Selection',
            meta: 'First Day as Rookie',
            desc: '🤍 On my very first day, I started as a rookie with uncertainty but strong determination. Through consistent effort and hard work, I was selected as a Rookie . This experience pushed me out of my comfort zone and helped me grow independently. It also gave me confidence to step forward and engage without hesitation.☺️',
            photos: [
                'assets/clanselection.img.jpeg'
            ]
        },
        {
            title: 'Weekly Bash 18',
            meta: 'First Success',
            desc: '✨ Happy to share a proud moment from Weekly Bash 18. 🎮 Secured 3rd place in the gaming session. It was an exciting experience filled with teamwork and fun challenges. This event helped me improve my focus and quick decision-making skills. Grateful for the opportunity to learn and compete. Looking forward to achieving more in the future!',
            photos: [
                'assets/quiz win.img.jpeg'
            ]
        },
        {
            title: 'Weekly Bash 21',
            meta: 'Group Work',
            desc: '✨ Proud to share my experience from Weekly Bash 21. Secured a win in the quiz competition and gained insights into Vibe Coding, building with confidence not fear. Learned that everyone’s learning journey is unique and to avoid overthinking challenges. One key takeaway was that instead of saying “I don’t know,” it is better to try and fail This experience strengthened my mindset to learn, adapt, and grow continuously. 💻✨',
            photos: [
                'assets/game.img.jpeg',
                'assets/video.img.mp4',
                'assets/quize2win.img.jpeg'
            ]
        },
        {
            title: 'First Time on Stage',
            meta: 'stepped up',
            desc: 'For the first time, I got the opportunity to handle and present a session in front of everyone. Despite initial nervousness, I stepped forward and confidently delivered my part. This experience helped me improve my communication and presentation skills. It also pushed me out of my comfort zone and gave me real confidence.🤗🤗',
            photos: [
                'assets/tech memes.img.jpeg'
            ]
        },
        {
            title: 'Nothing can stop us',
            meta: 'unstoppable',
            desc: '✨ Nothing can stop us — only push us forward. This session showed the power of mindset and teamwork. Even as rookies, we stepped up with confidence and courage. We learned, explored, and grew together. Every challenge became an opportunity to improve. Strong, focused, and unstoppable — this is just the beginning. 💻🔥',
            photos: [
                'assets/techwork.img.jpeg'
            ]
        },
        {
            title: 'Turned Fear into Confidence',
            meta: 'Upgraded',
            desc: '🤖 A proud moment from my Weekly Bash journey. I took my first session infront of rookies, explaining n8n with simple and structured clarity. Despite initial hesitation, I stepped forward and delivered the concept with confidence. I broke down workflow automation in an easy way, helping others connect it with real-world use cases. The session not only improved my communication but also strengthened my understanding. What started as fear turned into confidence — a step forward in my growth.😇',
            photos: [
                'assets/myself2.img.jpeg',
                'assets/n8nphoto1.img.jpeg',
                'assets/n8nphoto2.img.jpeg',
                'assets/n8nphoto3.img.jpeg',
                'assets/n8nphoto4.img.jpeg'
            ]
        },
        {
            title: 'Built on Consistency',
            meta: 'Small Steps Daily',
            desc: '😃 Consistently participated in Weekly Bash sessions, daily gatherings, and clan meetings. Maintained active involvement in all learning activities, showing commitment, discipline, and continuous improvement. This regular participation helped me stay engaged, learn from peers, and grow both technically and personally.',
            photos: [
                'assets/weeklybash.img.jpeg',
                 'assets/daily gathering.img.jpeg',
                  'assets/clangrathering.img.jpeg'
            ]
        },
        {
            title: 'Project Showcase',
            meta: 'Built and Presented',
            desc: '👩‍💻 Showcased my projects in the community, presenting the work I built with dedication and consistency. Each project reflects my learning journey, problem-solving approach, and hands-on experience. Whether small or complex, every project represents the effort and time I invested in improving my skills.📈.',
            photos: [
                'assets/projectshowcase.img.jpeg'
                
            ]
        }
    ];

    let activeEventIndex = 0;
    let activePhotoIndex = 0;

    function getEventMediaType(src) {
        return /\.(mp4|webm|ogg)(\?|#|$)/i.test(src) ? 'video' : 'image';
    }

    function getEventMediaItem(src, eventTitle, index) {
        const type = getEventMediaType(src);
        return {
            src,
            type,
            alt: `${eventTitle} ${type === 'video' ? 'Video' : 'Photo'} ${index + 1}`
        };
    }

    function renderMediaPreview(container, mediaItem) {
        container.innerHTML = '';

        if (mediaItem.type === 'video') {
            const video = document.createElement('video');
            video.className = 'event-main-video';
            video.src = mediaItem.src;
            video.muted = true;
            video.loop = true;
            video.autoplay = true;
            video.playsInline = true;
            video.controls = false;
            video.preload = 'metadata';
            video.onerror = function () {
                const fallback = document.createElement('div');
                fallback.className = 'event-media-fallback';
                fallback.textContent = 'Video preview unavailable';
                container.appendChild(fallback);
            };
            container.appendChild(video);
            return;
        }

        const img = document.createElement('img');
        img.src = mediaItem.src;
        img.alt = mediaItem.alt;
        img.className = 'event-main-photo';
        img.onerror = function () {
            this.src = 'https://placehold.co/600x400/0d1425/00e5ff?text=Community+Event';
        };
        container.appendChild(img);
    }

    function mountEventMedia(mediaContainer, mediaItem, prevBtn, nextBtn, indicator) {
        renderMediaPreview(mediaContainer, mediaItem);
        const currentMedia = mediaContainer.querySelector('.event-main-photo, .event-main-video');

        if (currentMedia) {
            currentMedia.addEventListener('click', (e) => {
                e.stopPropagation();
                const currentBox = mediaContainer.closest('.community-event-box');
                const currentIdx = currentBox ? parseInt(currentBox.getAttribute('data-photo-index'), 10) : 0;
                const eventIndex = currentBox ? parseInt(currentBox.getAttribute('data-event-id'), 10) : 0;
                activeEventIndex = eventIndex;
                activePhotoIndex = currentIdx;
                openEventModal(eventIndex);
            });
        }

        mediaContainer.appendChild(currentMedia);
        mediaContainer.appendChild(prevBtn);
        mediaContainer.appendChild(nextBtn);
        mediaContainer.appendChild(indicator);
    }

    function renderEventModal() {
        if (!eventBoxModalImage) return;
        const event = communityEvents[activeEventIndex];
        const mediaSrc = event.photos[activePhotoIndex];
        const mediaType = getEventMediaType(mediaSrc);

        if (eventBoxModalTitle) eventBoxModalTitle.textContent = event.title;
        if (eventBoxModalMeta) eventBoxModalMeta.textContent = event.meta;
        if (eventBoxModalDesc) eventBoxModalDesc.textContent = event.desc;

        if (eventBoxModalVideo) eventBoxModalVideo.pause();

        if (mediaType === 'video' && eventBoxModalVideo) {
            eventBoxModalImage.hidden = true;
            eventBoxModalVideo.hidden = false;
            eventBoxModalVideo.src = mediaSrc;
            eventBoxModalVideo.play().catch(() => {});
            return;
        }

        eventBoxModalVideo.hidden = true;
        eventBoxModalVideo.removeAttribute('src');
        eventBoxModalVideo.load();
        eventBoxModalImage.hidden = false;
        eventBoxModalImage.src = mediaSrc;
        eventBoxModalImage.alt = `${event.title} Photo ${activePhotoIndex + 1}`;
    }

    function openEventModal(eventIndex) {
        if (!eventBoxModal) return;
        activeEventIndex = eventIndex;
        // activePhotoIndex is now set by the caller (the box click listener)
        renderEventModal();
        eventBoxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeEventModal() {
        if (!eventBoxModal) return;
        eventBoxModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (communityEventGrid) {
        communityEvents.forEach((event, eventIndex) => {
            const box = document.createElement('div');
            box.className = 'community-event-box';
            box.setAttribute('data-event-id', eventIndex);
            box.setAttribute('data-photo-index', 0);

            // 1. Header Area
            const header = document.createElement('div');
            header.className = 'event-box-header';
            
            const title = document.createElement('h4');
            title.textContent = event.title;
            
            const meta = document.createElement('span');
            meta.className = 'event-box-meta';
            meta.textContent = event.meta;
            
            header.appendChild(title);
            header.appendChild(meta);

            // 2. Image Container (The Carousel)
            const mediaContainer = document.createElement('div');
            mediaContainer.className = 'event-media-container';

            const mediaItem = getEventMediaItem(event.photos[0], event.title, 0);

            // Navigation Buttons
            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'event-nav-btn prev';
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            prevBtn.ariaLabel = 'Previous Photo';

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'event-nav-btn next';
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            nextBtn.ariaLabel = 'Next Photo';

            // Photo Indicator
            const indicator = document.createElement('div');
            indicator.className = 'event-photo-indicator';
            indicator.textContent = `1 / ${event.photos.length}`;

            mountEventMedia(mediaContainer, mediaItem, prevBtn, nextBtn, indicator);

            // 3. Footer/Desc Area
            const footer = document.createElement('div');
            footer.className = 'event-box-footer';
            
            const desc = document.createElement('p');
            desc.textContent = event.desc;
            
            footer.appendChild(desc);

            // Assemble
            box.appendChild(header);
            box.appendChild(mediaContainer);
            box.appendChild(footer);
            communityEventGrid.appendChild(box);

            // Logic for internal navigation
            const updatePhoto = (newIdx) => {
                const total = event.photos.length;
                const idx = (newIdx + total) % total;
                box.setAttribute('data-photo-index', idx);
                mountEventMedia(mediaContainer, getEventMediaItem(event.photos[idx], event.title, idx), prevBtn, nextBtn, indicator);
                indicator.textContent = `${idx + 1} / ${total}`;
            };

            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const currentIdx = parseInt(box.getAttribute('data-photo-index'));
                updatePhoto(currentIdx - 1);
            });

            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const currentIdx = parseInt(box.getAttribute('data-photo-index'));
                updatePhoto(currentIdx + 1);
            });

            // Click anywhere on the box to open zoomed modal with the current photo.
            box.addEventListener('click', (e) => {
                if (e.target.closest('button') || e.target.classList.contains('event-main-photo')) return;
                const currentIdx = parseInt(box.getAttribute('data-photo-index'));
                activeEventIndex = eventIndex;
                activePhotoIndex = currentIdx;
                // Center the clicked box before opening the modal to keep the scroll smooth.
                box.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
                setTimeout(() => openEventModal(eventIndex), 220);
            });

        });
    }

    if (eventBoxModal) {
        if (eventBoxPrevBtn) {
            eventBoxPrevBtn.addEventListener('click', () => {
                const currentEvent = communityEvents[activeEventIndex];
                activePhotoIndex = (activePhotoIndex - 1 + currentEvent.photos.length) % currentEvent.photos.length;
                renderEventModal();
            });
        }

        if (eventBoxNextBtn) {
            eventBoxNextBtn.addEventListener('click', () => {
                const currentEvent = communityEvents[activeEventIndex];
                activePhotoIndex = (activePhotoIndex + 1) % currentEvent.photos.length;
                renderEventModal();
            });
        }

        if (eventBoxModalClose) {
            eventBoxModalClose.addEventListener('click', closeEventModal);
        }

        eventBoxModal.addEventListener('click', (e) => {
            if (e.target === eventBoxModal) closeEventModal();
        });

        document.addEventListener('keydown', (e) => {
            if (!eventBoxModal.classList.contains('active')) return;
            if (e.key === 'Escape') closeEventModal();
            if (e.key === 'ArrowLeft' && eventBoxPrevBtn) eventBoxPrevBtn.click();
            if (e.key === 'ArrowRight' && eventBoxNextBtn) eventBoxNextBtn.click();
        });
    }

    // Gallery Expansion Logic
    const galleryItems = document.querySelectorAll('.collage-item');
    const galleryOverlay = document.getElementById('galleryOverlay');
    const galleryClose = document.querySelector('.gallery-close');
    const expandedImg = document.getElementById('expandedImg');
    const expandedTitle = document.getElementById('expandedTitle');
    const expandedDesc = document.getElementById('expandedDesc');
    const expandedDate = document.getElementById('expandedDate');
    const expandedLoc = document.getElementById('expandedLoc');

    if (galleryItems && galleryOverlay) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img').src;
                const title = item.getAttribute('data-title');
                const desc = item.getAttribute('data-desc');
                const date = item.getAttribute('data-date');
                const loc = item.getAttribute('data-loc');

                expandedImg.src = img;
                expandedTitle.textContent = title;
                expandedDesc.textContent = desc;
                expandedDate.innerHTML = `<i class="fas fa-calendar-alt"></i> ${date}`;
                expandedLoc.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${loc}`;

                galleryOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeGallery = () => {
            galleryOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (galleryClose) galleryClose.addEventListener('click', closeGallery);
        galleryOverlay.addEventListener('click', (e) => {
            if (e.target === galleryOverlay) closeGallery();
        });
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Resolve EmailJS config from env.js (browser) or fall back to embedded values.
        const EMAILJS_CONFIG = (window.__EMAILJS_CONFIG__ || {
            serviceId: 'service_5kmwirf',
            templateId: 'template_hgb0iuq',
            publicKey: 'OO63GVdoR8giFHY0I'
        });

        if (typeof emailjs === 'undefined') {
            console.error('EmailJS library is not loaded. Ensure email.min.js is included before script.js.');
        } else if (emailjs.init) {
            // Optional when passing publicKey to sendForm, but safe to call.
            try { emailjs.init(EMAILJS_CONFIG.publicKey); } catch (err) { console.warn('EmailJS init failed:', err); }
        }

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simple email validation
            const email = document.getElementById('email').value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Debug: show resolved config in console before sending
            try { console.log('EMAILJS_CONFIG', EMAILJS_CONFIG); } catch (e) {}

            // Send the form using EmailJS using values from `env.js` or the fallback above
            emailjs.sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, contactForm, EMAILJS_CONFIG.publicKey)
            .then(() => {
                alert('Message sent!');
                contactForm.reset();
            })
            .catch((error) => {
                console.error('EmailJS error:', error);
                const status = error && error.status ? error.status : 'unknown';
                const text = error && error.text ? error.text : (error && error.message ? error.message : 'No additional info');
                alert(`Failed to send message (${status}): ${text}`);
            });
        });
    }
});

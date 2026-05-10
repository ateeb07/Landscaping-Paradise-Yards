const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Fix Fonts for Numbers
// Update .stat-num and .badge-card h3 to use --font-body
const oldStatNum = `        .stat-num {
            font-family: var(--font-headline); font-size: 3.5rem;
            background: linear-gradient(135deg, var(--color-gold-light), var(--color-gold));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            font-weight: 700; line-height: 1; margin-bottom: 0.75rem;
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
        }`;
const newStatNum = `        .stat-num {
            font-family: var(--font-body); font-size: 4rem;
            background: linear-gradient(135deg, var(--color-gold-light), var(--color-gold));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            font-weight: 700; line-height: 1; margin-bottom: 0.5rem;
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
        }`;
content = content.replace(oldStatNum, newStatNum);

const oldBadgeH3 = `        .badge-card h3 { color: var(--color-gold-pale); font-size: 1.25rem; line-height: 1.3; margin-bottom: 0.75rem; font-weight: 600; }`;
const newBadgeH3 = `        .badge-card h3 { font-family: var(--font-body); color: var(--color-gold-pale); font-size: 1.35rem; line-height: 1.3; margin-bottom: 0.75rem; font-weight: 600; }`;
content = content.replace(oldBadgeH3, newBadgeH3);

// Update H1 typography clamp for better mobile scaling
content = content.replace(
    `h1 { font-size: clamp(3rem, 5vw, 5rem); margin-bottom: 1.2rem; color: var(--color-white); line-height: 1.05; letter-spacing: -1px; }`,
    `h1 { font-size: clamp(2.5rem, 8vw, 5rem); margin-bottom: 1.2rem; color: var(--color-white); line-height: 1.05; letter-spacing: -1px; }`
);

// 2. Mobile Optimization CSS Additions
// I will append a mobile optimization block before the closing </style> tag.
const mobileOptimizations = `
        /* Enhanced Mobile Optimizations */
        @media (max-width: 768px) {
            .hero { padding: 3rem 0; min-height: 75vh; }
            .hero-stats { grid-template-columns: 1fr; gap: 1rem; }
            .stat-item { padding: 1.5rem; }
            .service-card { height: 320px; }
            .badge-card { padding: 2.5rem 1.5rem; }
            .contact-info { padding: 2rem; }
            
            /* Carousel arrows for mobile */
            .carousel-arrow { width: 40px; height: 40px; font-size: 1.2rem; }
            .left-arrow { left: -10px; }
            .right-arrow { right: -10px; }
        }
        
        /* Carousel Arrows CSS */
        .carousel-wrapper { position: relative; max-width: var(--max-width); margin: 0 auto; }
        .carousel-arrow {
            position: absolute; top: 40%; transform: translateY(-50%); z-index: 10;
            background: var(--color-white); border: 1px solid rgba(0,0,0,0.1); border-radius: 50%;
            width: 48px; height: 48px; display: flex; align-items: center; justify-content: center;
            font-size: 1.5rem; color: var(--color-darkest); cursor: pointer;
            box-shadow: 0 4px 15px rgba(0,0,0,0.15); transition: all 0.3s ease;
        }
        .carousel-arrow:hover { background: var(--color-gold); color: white; box-shadow: 0 4px 15px rgba(201, 150, 58, 0.4); }
        .left-arrow { left: -24px; }
        .right-arrow { right: -24px; }
`;
content = content.replace('</style>', mobileOptimizations + '\n    </style>');


// 3. Update HTML for Carousel (Wrapping the carousel-container to hold arrows)
const oldCarouselHTML = `<div class="carousel-container fade-up" id="reviews-carousel">`;
const newCarouselHTML = `<div class="carousel-wrapper fade-up">
                <button class="carousel-arrow left-arrow" id="prev-btn" aria-label="Previous">❮</button>
                <button class="carousel-arrow right-arrow" id="next-btn" aria-label="Next">❯</button>
                <div class="carousel-container" id="reviews-carousel">`;

content = content.replace(oldCarouselHTML, newCarouselHTML);

// Close the wrapper
const oldCarouselClose = `                </div>
            </div>
        </div>
    </section>`;
const newCarouselClose = `                </div>
                </div>
            </div>
        </div>
    </section>`;
content = content.replace(oldCarouselClose, newCarouselClose);

// Remove the inline max-width from .carousel-container since .carousel-wrapper now handles it
content = content.replace(
    `.carousel-container { position: relative; width: 100%; max-width: var(--max-width); margin: 0 auto; overflow: hidden; padding-bottom: 4rem; }`,
    `.carousel-container { position: relative; width: 100%; margin: 0 auto; overflow: hidden; padding-bottom: 4rem; }`
);


// 4. Update JS for Faster Speed, Swipe, and Arrows
const oldJSBlock = `        // Dynamic Carousel Logic
        const track = document.getElementById('carousel-track');
        const dotsContainer = document.getElementById('carousel-dots');
        const carousel = document.getElementById('reviews-carousel');
        const progressBar = document.getElementById('progress-bar');
        const totalCards = 6;
        const slideDuration = 6000; // 6 seconds per slide
        
        let currentIndex = 0;
        let visibleCards = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
        let maxIndex = totalCards - visibleCards;
        
        let progressTime = 0;
        let isPaused = false;
        let lastTimestamp = 0;

        function renderDots() {
            dotsContainer.innerHTML = '';
            for(let i = 0; i <= maxIndex; i++) {
                const btn = document.createElement('button');
                btn.className = i === currentIndex ? 'dot active' : 'dot';
                btn.setAttribute('aria-label', 'Go to slide ' + (i+1));
                btn.addEventListener('click', () => {
                    currentIndex = i;
                    updateCarousel();
                    progressTime = 0; // reset progress
                });
                dotsContainer.appendChild(btn);
            }
        }

        function updateCarousel() {
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            const cardWidth = 100 / visibleCards;
            track.style.transform = \`translateX(-\${currentIndex * cardWidth}%)\`;
            
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        // Animation Loop for Progress Bar and Auto-scroll
        function animateCarousel(timestamp) {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const delta = timestamp - lastTimestamp;
            lastTimestamp = timestamp;

            if (!isPaused) {
                progressTime += delta;
                const percentage = (progressTime / slideDuration) * 100;
                progressBar.style.width = \`\${Math.min(percentage, 100)}%\`;

                if (progressTime >= slideDuration) {
                    progressTime = 0;
                    currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
                    updateCarousel();
                }
            }
            requestAnimationFrame(animateCarousel);
        }

        window.addEventListener('resize', () => {
            let newVisibleCards = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
            if(newVisibleCards !== visibleCards) {
                visibleCards = newVisibleCards;
                maxIndex = totalCards - visibleCards;
                if(currentIndex > maxIndex) currentIndex = maxIndex;
                renderDots();
                updateCarousel();
            }
        });

        // Pause on Hover or Touch
        carousel.addEventListener('mouseenter', () => isPaused = true);
        carousel.addEventListener('mouseleave', () => isPaused = false);
        carousel.addEventListener('touchstart', () => isPaused = true, {passive: true});
        carousel.addEventListener('touchend', () => isPaused = false);

        // Initialize
        renderDots();
        requestAnimationFrame(animateCarousel);`;

const newJSBlock = `        // Enhanced Carousel Logic (Swipe, Arrows, Faster Speed)
        const track = document.getElementById('carousel-track');
        const dotsContainer = document.getElementById('carousel-dots');
        const carousel = document.getElementById('reviews-carousel');
        const progressBar = document.getElementById('progress-bar');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const totalCards = 6;
        const slideDuration = 4000; // Faster: 4 seconds per slide
        
        let currentIndex = 0;
        let visibleCards = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
        let maxIndex = totalCards - visibleCards;
        
        let progressTime = 0;
        let isPaused = false;
        let lastTimestamp = 0;

        function renderDots() {
            dotsContainer.innerHTML = '';
            for(let i = 0; i <= maxIndex; i++) {
                const btn = document.createElement('button');
                btn.className = i === currentIndex ? 'dot active' : 'dot';
                btn.setAttribute('aria-label', 'Go to slide ' + (i+1));
                btn.addEventListener('click', () => {
                    currentIndex = i;
                    progressTime = 0;
                    updateCarousel();
                });
                dotsContainer.appendChild(btn);
            }
        }

        function updateCarousel() {
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;
            const cardWidth = 100 / visibleCards;
            track.style.transform = \`translateX(-\${currentIndex * cardWidth}%)\`;
            
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        function nextSlide() {
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            progressTime = 0;
            updateCarousel();
        }

        function prevSlide() {
            currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
            progressTime = 0;
            updateCarousel();
        }

        // Arrow Listeners
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        // Swipe Logic
        let startX = 0;
        let isDragging = false;
        
        carousel.addEventListener('touchstart', (e) => {
            isPaused = true;
            startX = e.touches[0].clientX;
            isDragging = true;
        }, {passive: true});
        
        carousel.addEventListener('touchmove', (e) => {
            if(!isDragging) return;
        }, {passive: true});
        
        carousel.addEventListener('touchend', (e) => {
            isPaused = false;
            if(!isDragging) return;
            isDragging = false;
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 40) { // 40px threshold
                if (diff > 0) nextSlide(); // Swipe left -> Next
                else prevSlide(); // Swipe right -> Prev
            }
        });

        // Animation Loop
        function animateCarousel(timestamp) {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const delta = timestamp - lastTimestamp;
            lastTimestamp = timestamp;

            if (!isPaused) {
                progressTime += delta;
                const percentage = (progressTime / slideDuration) * 100;
                progressBar.style.width = \`\${Math.min(percentage, 100)}%\`;

                if (progressTime >= slideDuration) {
                    nextSlide();
                }
            }
            requestAnimationFrame(animateCarousel);
        }

        window.addEventListener('resize', () => {
            let newVisibleCards = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
            if(newVisibleCards !== visibleCards) {
                visibleCards = newVisibleCards;
                maxIndex = totalCards - visibleCards;
                if(currentIndex > maxIndex) currentIndex = maxIndex;
                renderDots();
                updateCarousel();
            }
        });

        carousel.addEventListener('mouseenter', () => isPaused = true);
        carousel.addEventListener('mouseleave', () => isPaused = false);

        // Initialize
        renderDots();
        requestAnimationFrame(animateCarousel);`;

content = content.replace(oldJSBlock, newJSBlock);

// One tiny fix for "800% reliable" mention from user. The user said "800% reliable" but it was 100%. 
// I will ensure it says "100% Reliable" in the HTML.
content = content.replace('800% Reliable', '100% Reliable'); 
// (Just in case they accidentally changed it, but it should be 100%).

fs.writeFileSync('index.html', content);
console.log('Patched fonts, mobile optimisations, arrows, and swipe logic.');

const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Fix Service Cards (Images instead of icons)
// Replace the CSS
const oldServicesCSS = `        /* Services Section */
        .services { background-color: var(--color-white); }
        .services-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
        }
        .service-card {
            background: var(--color-cream);
            padding: 2.5rem 2rem;
            border-radius: 8px;
            transition: transform var(--transition-hover), box-shadow var(--transition-hover);
            border: 1px solid var(--color-pale);
        }
        .service-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 30px rgba(14, 35, 24, 0.08);
            border-color: var(--color-light);
        }
        .service-icon {
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
        }
        .service-icon svg { width: 56px; height: 56px; stroke: #2d6a4f; stroke-width: 2px; }
        
        @media (max-width: 992px) { .services-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .services-grid { grid-template-columns: 1fr; } }`;

const newServicesCSS = `        /* Services Section */
        .services { background-color: var(--color-white); }
        .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        .service-card {
            position: relative;
            overflow: hidden;
            border-radius: 12px;
            transition: box-shadow var(--transition-hover);
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            min-height: 320px;
            display: flex;
        }
        .service-card:hover {
            box-shadow: 0 15px 30px rgba(14, 35, 24, 0.2);
        }
        .service-bg {
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            object-fit: cover; z-index: 0; transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .service-card:hover .service-bg { transform: scale(1.08); }
        .service-overlay {
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(to top, rgba(14,35,24,0.95) 0%, rgba(14,35,24,0.4) 50%, rgba(14,35,24,0.1) 100%);
            z-index: 1; transition: opacity var(--transition-hover);
        }
        .service-content {
            position: relative; z-index: 2; padding: 2.5rem 2rem; color: var(--color-white);
            display: flex; flex-direction: column; justify-content: flex-end; width: 100%;
            transition: transform 0.4s ease;
        }
        .service-card:hover .service-content { transform: translateY(-8px); }
        .service-content h3 { font-size: 1.5rem; margin-bottom: 0.75rem; color: var(--color-gold); }
        .service-content p { font-size: 1rem; margin: 0; color: rgba(255,255,255,0.9); }
        
        @media (max-width: 992px) { .services-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .services-grid { grid-template-columns: 1fr; } }`;
content = content.replace(oldServicesCSS, newServicesCSS);

// Replace the Service Cards HTML
const serviceImages = [
    "https://plus.unsplash.com/premium_photo-1682098326871-95eac6cf4f25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8bGF3biUyMG1vd2luZ3xlbnwwfHx8fDE3NzgzOTA4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1668930508685-af79c83e23af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8Z2FyZGVuJTIwZGVzaWdufGVufDB8fHx8MTc3ODM5MDgwOHww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1663099208446-f3f8315fb612?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8dHJlZSUyMHRyaW1taW5nfGVufDB8fHx8MTc3ODM5MDgwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1661825536186-19606cd9a0f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8aXJyaWdhdGlvbiUyMHN5c3RlbXxlbnwwfHx8fDE3NzgzOTA4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1679063189646-5168047a0956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8Z2FyZGVuJTIwbXVsY2hpbmd8ZW58MHx8fHwxNzc4MzkwODEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1661347864217-c6b83199b603?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8aGVkZ2UlMjB0cmltbWluZ3xlbnwwfHx8fDE3NzgzOTA4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
];

// Regex to replace all 6 service cards
content = content.replace(
    /<!-- Service 1 -->[\s\S]*?<!-- 5. Why Choose Us -->/,
    `<!-- Service 1 -->
                <div class="service-card fade-up">
                    <img src="${serviceImages[0]}" alt="Lawn Mowing" class="service-bg">
                    <div class="service-overlay"></div>
                    <div class="service-content">
                        <h3>Lawn Mowing</h3>
                        <p>Precision mowing, edging, and blowing services that leave your grass perfectly uniform and healthy.</p>
                    </div>
                </div>
                <!-- Service 2 -->
                <div class="service-card fade-up stagger-1">
                    <img src="${serviceImages[1]}" alt="Garden Design" class="service-bg">
                    <div class="service-overlay"></div>
                    <div class="service-content">
                        <h3>Garden Design</h3>
                        <p>Custom Florida-friendly landscape designs incorporating vibrant tropicals and elegant hardscaping.</p>
                    </div>
                </div>
                <!-- Service 3 -->
                <div class="service-card fade-up stagger-2">
                    <img src="${serviceImages[2]}" alt="Tree Trimming" class="service-bg">
                    <div class="service-overlay"></div>
                    <div class="service-content">
                        <h3>Tree Trimming</h3>
                        <p>Expert pruning and shaping to ensure structural integrity and promote healthy growth.</p>
                    </div>
                </div>
                <!-- Service 4 -->
                <div class="service-card fade-up">
                    <img src="${serviceImages[3]}" alt="Irrigation" class="service-bg">
                    <div class="service-overlay"></div>
                    <div class="service-content">
                        <h3>Irrigation</h3>
                        <p>Smart sprinkler system installation and repair to keep your landscape lush while conserving water.</p>
                    </div>
                </div>
                <!-- Service 5 -->
                <div class="service-card fade-up stagger-1">
                    <img src="${serviceImages[4]}" alt="Mulching" class="service-bg">
                    <div class="service-overlay"></div>
                    <div class="service-content">
                        <h3>Mulching</h3>
                        <p>Premium mulch installation to suppress weeds, retain moisture, and provide a clean look.</p>
                    </div>
                </div>
                <!-- Service 6 -->
                <div class="service-card fade-up stagger-2">
                    <img src="${serviceImages[5]}" alt="Hedge Shaping" class="service-bg">
                    <div class="service-overlay"></div>
                    <div class="service-content">
                        <h3>Hedge Shaping</h3>
                        <p>Meticulous trimming of shrubs and hedges to maintain clean lines and enhance curb appeal.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. Why Choose Us -->`
);


// 2. Fix Badges CSS and HTML
const oldBadgesCSS = `        .badge-icon {
            margin: 0 auto 1.5rem;
            display: flex; align-items: center; justify-content: center;
        }
        .badge-icon svg { width: 56px; height: 56px; stroke: #e8b96a; stroke-width: 2px; }`;
const newBadgesCSS = `        .badge-icon {
            margin: 0 auto 1.5rem;
            display: flex; align-items: center; justify-content: center;
            width: 72px; height: 72px; border-radius: 50%;
            background: rgba(201, 150, 58, 0.08);
            border: 1px solid rgba(201, 150, 58, 0.2);
        }
        .badge-icon svg { width: 36px; height: 36px; stroke: var(--color-gold); stroke-width: 1.5px; }`;
content = content.replace(oldBadgesCSS, newBadgesCSS);

// Badge HTML
const newBadgesHTML = `<!-- Badge 1 -->
                <div class="badge-card fade-up">
                    <div class="badge-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
                    </div>
                    <h3>Fully Licensed</h3>
                    <p>Bonded and insured for your complete peace of mind.</p>
                </div>
                <!-- Badge 2 -->
                <div class="badge-card fade-up stagger-1">
                    <div class="badge-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                    </div>
                    <h3>7+ Years Exp.</h3>
                    <p>Deep knowledge of Florida soil, climate, and horticulture.</p>
                </div>
                <!-- Badge 3 -->
                <div class="badge-card fade-up stagger-2">
                    <div class="badge-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                    <h3>100% Reliable</h3>
                    <p>We show up on time, every time. No excuses.</p>
                </div>
                <!-- Badge 4 -->
                <div class="badge-card fade-up stagger-3">
                    <div class="badge-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    </div>
                    <h3>Tampa Local</h3>
                    <p>Locally owned and operated in the heart of Tampa.</p>
                </div>`;
content = content.replace(/<!-- Badge 1 -->[\s\S]*?<\/div>[\s]*<\/div>[\s]*<\/section>/, newBadgesHTML + '\n            </div>\n        </div>\n    </section>');


// 3. Fix Carousel JS
const oldJS = `        // Carousel Logic
        const track = document.getElementById('carousel-track');
        const dots = document.querySelectorAll('.dot');
        const carousel = document.getElementById('reviews-carousel');
        let currentIndex = 0;
        const totalCards = 6;
        let visibleCards = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
        
        window.addEventListener('resize', () => {
            visibleCards = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
            updateCarousel();
        });

        function updateCarousel() {
            const maxIndex = totalCards - visibleCards;
            if (currentIndex > maxIndex) currentIndex = 0;
            
            const cardWidth = 100 / visibleCards;
            track.style.transform = \`translateX(-\${currentIndex * cardWidth}%)\`;
            
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        let carouselInterval = setInterval(() => {
            const maxIndex = totalCards - visibleCards;
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            updateCarousel();
        }, 5000);

        carousel.addEventListener('mouseenter', () => clearInterval(carouselInterval));
        carousel.addEventListener('mouseleave', () => {
            carouselInterval = setInterval(() => {
                const maxIndex = totalCards - visibleCards;
                currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
                updateCarousel();
            }, 5000);
        });

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                const maxIndex = totalCards - visibleCards;
                currentIndex = i > maxIndex ? maxIndex : i;
                updateCarousel();
            });
        });`;

const newJS = `        // Dynamic Carousel Logic
        const track = document.getElementById('carousel-track');
        const dotsContainer = document.getElementById('carousel-dots');
        const carousel = document.getElementById('reviews-carousel');
        const totalCards = 6;
        
        let currentIndex = 0;
        let visibleCards = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
        let maxIndex = totalCards - visibleCards;
        let carouselInterval;

        function renderDots() {
            dotsContainer.innerHTML = '';
            for(let i = 0; i <= maxIndex; i++) {
                const btn = document.createElement('button');
                btn.className = i === currentIndex ? 'dot active' : 'dot';
                btn.addEventListener('click', () => {
                    currentIndex = i;
                    updateCarousel();
                    resetInterval();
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

        function nextSlide() {
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
            updateCarousel();
        }

        function resetInterval() {
            clearInterval(carouselInterval);
            carouselInterval = setInterval(nextSlide, 5000);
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

        carousel.addEventListener('mouseenter', () => clearInterval(carouselInterval));
        carousel.addEventListener('mouseleave', resetInterval);

        // Initialize
        renderDots();
        resetInterval();`;
content = content.replace(oldJS, newJS);

// Remove the hardcoded dots from HTML
const oldDotsHTML = `<div class="carousel-dots" id="carousel-dots">
                    <button class="dot active"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                </div>`;
const newDotsHTML = `<div class="carousel-dots" id="carousel-dots"></div>`;
content = content.replace(oldDotsHTML, newDotsHTML);

fs.writeFileSync('index.html', content);
console.log("Patched successfully!");

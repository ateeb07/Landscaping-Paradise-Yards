const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Update Services CSS
const oldServicesCSS = `        /* Services Section */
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

const newServicesCSS = `        /* Services Section */
        .services { background-color: var(--color-white); }
        .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        .service-card {
            position: relative; overflow: hidden; border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08); height: 380px;
            background: var(--color-darkest); cursor: pointer;
        }
        .service-bg {
            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            object-fit: cover; z-index: 0; transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .service-title-initial {
            position: absolute; bottom: 0; left: 0; width: 100%; padding: 2rem;
            background: linear-gradient(to top, rgba(14,35,24,0.95) 0%, rgba(14,35,24,0.5) 60%, transparent 100%);
            color: var(--color-white); z-index: 1; transition: opacity 0.5s ease, transform 0.5s ease;
            display: flex; align-items: center; justify-content: space-between;
        }
        .service-title-initial h3 { font-size: 1.6rem; margin: 0; color: var(--color-gold); }
        .service-title-initial svg { width: 24px; height: 24px; stroke: var(--color-gold); transition: transform 0.3s; }
        
        .service-details {
            position: absolute; bottom: 0; left: 0; width: 100%;
            background: var(--color-white); padding: 2rem;
            transform: translateY(102%); transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 2; border-top: 4px solid var(--color-gold);
            height: 50%; display: flex; flex-direction: column; justify-content: center;
        }
        .service-details h3 { color: var(--color-darkest); font-size: 1.5rem; margin-bottom: 0.5rem; }
        .service-details p { color: #555; font-size: 1.05rem; margin: 0; line-height: 1.5; }
        
        .service-card:hover .service-bg { transform: translateY(-10px) scale(1.05); opacity: 0.8; }
        .service-card:hover .service-title-initial { opacity: 0; transform: translateY(-20px); }
        .service-card:hover .service-details { transform: translateY(0); }

        @media (max-width: 992px) { .services-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .services-grid { grid-template-columns: 1fr; } }`;
content = content.replace(oldServicesCSS, newServicesCSS);

// Update Services HTML structure
const serviceData = [
    { title: "Lawn Mowing", desc: "Precision mowing, edging, and blowing services that leave your grass perfectly uniform and healthy." },
    { title: "Garden Design", desc: "Custom Florida-friendly landscape designs incorporating vibrant tropicals and elegant hardscaping." },
    { title: "Tree Trimming", desc: "Expert pruning and shaping to ensure structural integrity and promote healthy growth." },
    { title: "Irrigation", desc: "Smart sprinkler system installation and repair to keep your landscape lush while conserving water." },
    { title: "Mulching", desc: "Premium mulch installation to suppress weeds, retain moisture, and provide a clean look." },
    { title: "Hedge Shaping", desc: "Meticulous trimming of shrubs and hedges to maintain clean lines and enhance curb appeal." }
];

let servicesHTML = '';
const oldSvgs = [
    '<svg viewBox="0 0 24 24" fill="none"><path d="M2 12h20M4 20v-5M8 20v-8M12 20v-6M16 20v-7M20 20v-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    // ... we don't even need old svgs, we just replace the whole block
];

let newServicesGrid = `            <div class="services-grid">\n`;
const images = [
    "https://plus.unsplash.com/premium_photo-1682098326871-95eac6cf4f25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8bGF3biUyMG1vd2luZ3xlbnwwfHx8fDE3NzgzOTA4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1668930508685-af79c83e23af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8Z2FyZGVuJTIwZGVzaWdufGVufDB8fHx8MTc3ODM5MDgwOHww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1663099208446-f3f8315fb612?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8dHJlZSUyMHRyaW1taW5nfGVufDB8fHx8MTc3ODM5MDgwOXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1661825536186-19606cd9a0f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8aXJyaWdhdGlvbiUyMHN5c3RlbXxlbnwwfHx8fDE3NzgzOTA4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1679063189646-5168047a0956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8Z2FyZGVuJTIwbXVsY2hpbmd8ZW58MHx8fHwxNzc4MzkwODEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://plus.unsplash.com/premium_photo-1661347864217-c6b83199b603?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8aGVkZ2UlMjB0cmltbWluZ3xlbnwwfHx8fDE3NzgzOTA4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
];

for (let i = 0; i < 6; i++) {
    const stagger = i % 3 === 0 ? '' : (i % 3 === 1 ? ' stagger-1' : ' stagger-2');
    newServicesGrid += `                <!-- Service ${i+1} -->
                <div class="service-card fade-up${stagger}">
                    <img src="${images[i]}" alt="${serviceData[i].title}" class="service-bg">
                    <div class="service-title-initial">
                        <h3>${serviceData[i].title}</h3>
                        <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                    </div>
                    <div class="service-details">
                        <h3>${serviceData[i].title}</h3>
                        <p>${serviceData[i].desc}</p>
                    </div>
                </div>\n`;
}
newServicesGrid += `            </div>`;

content = content.replace(/<div class="services-grid">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/, newServicesGrid + '\n        </div>\n    </section>');


// 2. Update Reviews CSS and JS for premium look and robust auto-scroll
const oldReviewsCSS = `        /* Reviews Carousel */
        .reviews { background-color: var(--color-cream); overflow: hidden; padding-bottom: 6rem; }
        .carousel-container { position: relative; width: 100%; max-width: var(--max-width); margin: 0 auto; overflow: hidden; padding-bottom: 3rem; }
        .carousel-track { display: flex; transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
        .review-card {
            flex: 0 0 33.333%; padding: 0 1rem; box-sizing: border-box;
        }
        .review-card-inner {
            background: var(--color-white); border: 1px solid #d0e4d8; border-radius: 20px; padding: 32px 28px;
            height: 100%; display: flex; flex-direction: column;
        }
        .stars { margin-bottom: 1rem; color: var(--color-gold); font-size: 1.2rem; letter-spacing: 2px; }
        .review-text { font-style: italic; font-size: 1.05rem; margin-bottom: 1.5rem; color: var(--color-dark); flex-grow: 1; }
        .reviewer-info { display: flex; align-items: center; gap: 12px; }
        .reviewer-avatar { width: 42px; height: 42px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.2rem; }
        .reviewer-details h4 { font-size: 1rem; margin: 0; color: var(--color-darkest); font-weight: bold; }
        .reviewer-details span { font-size: 0.8rem; text-transform: uppercase; color: #666; font-variant: small-caps; }
        
        .carousel-dots { display: flex; justify-content: center; gap: 8px; position: absolute; bottom: 0; width: 100%; }
        .dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(0,0,0,0.15); cursor: pointer; transition: background 0.3s; border: none; padding: 0; }
        .dot.active { background: var(--color-gold); }
        
        @media (max-width: 992px) { .review-card { flex: 0 0 50%; } }
        @media (max-width: 640px) { .review-card { flex: 0 0 100%; } }`;

const newReviewsCSS = `        /* Premium Reviews Carousel */
        .reviews { background-color: var(--color-cream); overflow: hidden; padding-bottom: 6rem; position: relative; }
        .carousel-container { position: relative; width: 100%; max-width: var(--max-width); margin: 0 auto; overflow: hidden; padding-bottom: 4rem; }
        .carousel-track { display: flex; transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1); }
        .review-card { flex: 0 0 33.333%; padding: 0 1rem; box-sizing: border-box; }
        
        .review-card-inner {
            background: var(--color-white); border-radius: 16px; padding: 2.5rem 2rem;
            height: 100%; display: flex; flex-direction: column;
            box-shadow: 0 10px 40px rgba(14,35,24,0.06);
            border-top: 4px solid var(--color-gold);
            transition: transform 0.4s ease, box-shadow 0.4s ease;
            position: relative;
        }
        .review-card-inner:hover { transform: translateY(-8px); box-shadow: 0 20px 50px rgba(14,35,24,0.12); }
        
        /* Quote mark decorative */
        .review-card-inner::before {
            content: '"'; position: absolute; top: 1rem; right: 2rem;
            font-size: 6rem; color: rgba(201, 150, 58, 0.1); font-family: var(--font-headline);
            line-height: 1;
        }
        
        .stars { margin-bottom: 1.5rem; color: var(--color-gold); font-size: 1.2rem; letter-spacing: 2px; display: flex; }
        .star { animation: starPulse 2s infinite alternate; }
        .star:nth-child(2) { animation-delay: 0.2s; } .star:nth-child(3) { animation-delay: 0.4s; }
        .star:nth-child(4) { animation-delay: 0.6s; } .star:nth-child(5) { animation-delay: 0.8s; }
        
        @keyframes starPulse { 0% { opacity: 0.7; transform: scale(0.95); } 100% { opacity: 1; transform: scale(1.05); } }
        
        .review-text { font-style: italic; font-size: 1.1rem; line-height: 1.7; margin-bottom: 2rem; color: var(--color-dark); flex-grow: 1; position: relative; z-index: 1; }
        
        .reviewer-info { display: flex; align-items: center; gap: 15px; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 1.5rem; }
        .reviewer-avatar { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.4rem; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        .reviewer-details h4 { font-size: 1.05rem; margin: 0; color: var(--color-darkest); font-weight: bold; }
        .reviewer-details span { font-size: 0.85rem; text-transform: uppercase; color: #777; font-weight: 500; letter-spacing: 0.5px; }
        
        .carousel-controls { position: absolute; bottom: 0; left: 0; width: 100%; display: flex; flex-direction: column; align-items: center; gap: 1rem; }
        
        .carousel-progress { width: 200px; height: 3px; background: rgba(0,0,0,0.05); border-radius: 3px; overflow: hidden; }
        .progress-bar { height: 100%; width: 0%; background: var(--color-gold); transition: width 0.1s linear; }
        
        .carousel-dots { display: flex; justify-content: center; gap: 10px; }
        .dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s ease; border: none; padding: 0; }
        .dot.active { background: var(--color-gold); transform: scale(1.3); }
        .dot:hover { background: var(--color-gold-light); }
        
        @media (max-width: 992px) { .review-card { flex: 0 0 50%; } }
        @media (max-width: 640px) { .review-card { flex: 0 0 100%; } }`;
content = content.replace(oldReviewsCSS, newReviewsCSS);

// Fix Stars HTML in reviews
const oldStars = `<div class="stars">★★★★★</div>`;
const newStars = `<div class="stars"><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span></div>`;
content = content.replace(new RegExp(oldStars.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&'), 'g'), newStars);

// Fix the Carousel dots HTML wrapper
const oldCarouselDotsHTML = `<div class="carousel-dots" id="carousel-dots"></div>`;
const newCarouselDotsHTML = `
                <div class="carousel-controls">
                    <div class="carousel-progress"><div class="progress-bar" id="progress-bar"></div></div>
                    <div class="carousel-dots" id="carousel-dots"></div>
                </div>`;
content = content.replace(oldCarouselDotsHTML, newCarouselDotsHTML);

// Update Carousel JS logic for rock-solid auto-scroll and progress bar
const oldJS = `        // Dynamic Carousel Logic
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

const robustJS = `        // Dynamic Carousel Logic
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
content = content.replace(oldJS, robustJS);

fs.writeFileSync('index.html', content);
console.log('Patched animations and carousel successfully.');

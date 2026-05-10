const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// 1. Replace the forced mobile states with scroll-triggered .mobile-active classes
const oldMobileCSS = `            /* -- NEW FIXES: Force Hover States on Mobile -- */
            /* Services: Always show the white details card on mobile so users don't have to tap */
            .service-card .service-bg { transform: translateY(-10px) scale(1.05) !important; opacity: 0.8 !important; }
            .service-card .service-title-initial { opacity: 0 !important; display: none !important; }
            .service-card .service-details { transform: translateY(0) !important; padding: 1.5rem !important; }
            
            /* Badges & Hero Stats: Make them feel alive without hover */
            .badge-card::before { opacity: 1 !important; }
            .badge-icon { animation: slowPulse 3s infinite alternate; background: linear-gradient(135deg, rgba(201, 150, 58, 0.2), rgba(201, 150, 58, 0.05)) !important; }
            .stat-item { border-top: 1px solid var(--color-gold) !important; background: rgba(255, 255, 255, 0.05) !important; }`;

const newMobileCSS = `            /* -- NEW FIXES: Scroll-Triggered Interactive States on Mobile -- */
            .service-card.mobile-active .service-bg { transform: translateY(-10px) scale(1.05) !important; opacity: 0.8 !important; }
            .service-card.mobile-active .service-title-initial { opacity: 0 !important; transform: translateY(-20px) !important; }
            .service-card.mobile-active .service-details { transform: translateY(0) !important; padding: 1.5rem !important; }
            
            .stat-item.mobile-active { transform: translateY(-5px) !important; background: rgba(255, 255, 255, 0.06) !important; border-top: 1px solid var(--color-gold) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.3) !important; }
            
            .badge-card.mobile-active { transform: translateY(-5px) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.3) !important; border-color: rgba(255,255,255,0.08) !important; background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%) !important; }
            .badge-card.mobile-active::before { opacity: 1 !important; }
            .badge-card.mobile-active .badge-icon { transform: scale(1.1) !important; border-color: var(--color-gold-light) !important; background: linear-gradient(135deg, rgba(201, 150, 58, 0.25), rgba(201, 150, 58, 0.05)) !important; }`;

content = content.replace(oldMobileCSS, newMobileCSS);

// 2. Inject the JS logic right before </script>
const newJSLogic = `
        // --- Mobile Interactive Scroll Observer ---
        // Simulates desktop hover effects as elements scroll into the center of the mobile screen
        if (window.innerWidth <= 768) {
            // For vertical scrolling (Hero Stats, Badges)
            const mobileVerticalObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('mobile-active');
                    } else {
                        entry.target.classList.remove('mobile-active');
                    }
                });
            }, {
                rootMargin: '-30% 0px -30% 0px', // Triggers when middle 40% of screen
                threshold: 0
            });
            document.querySelectorAll('.stat-item, .badge-card').forEach(el => mobileVerticalObserver.observe(el));

            // For horizontal scrolling (Service Cards)
            const servicesGrid = document.querySelector('.services-grid');
            if (servicesGrid) {
                const horizontalObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        // For horizontal slider, we use threshold or intersection ratio
                        if (entry.isIntersecting) {
                            entry.target.classList.add('mobile-active');
                        } else {
                            entry.target.classList.remove('mobile-active');
                        }
                    });
                }, {
                    root: servicesGrid,
                    rootMargin: '0px -30% 0px -30%', // Triggers when card is roughly centered horizontally
                    threshold: 0
                });
                document.querySelectorAll('.service-card').forEach(el => horizontalObserver.observe(el));
            }
        }
`;

content = content.replace('    </script>', newJSLogic + '\n    </script>');

fs.writeFileSync('index.html', content);
console.log('Patched mobile interactive states successfully.');

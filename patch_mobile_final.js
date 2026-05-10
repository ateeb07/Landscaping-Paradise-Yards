const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// 1. Add new mobile behaviors inside the Enhanced Mobile Optimizations block
const oldMobileQuery = `/* Hide Carousel arrows for mobile, let them use the swipe we added! */
            .carousel-arrow { display: none !important; }
            
            section { padding: 4rem 0 !important; }`;

const newMobileQuery = `/* Hide Carousel arrows for mobile, let them use the swipe we added! */
            .carousel-arrow { display: none !important; }
            
            section { padding: 4rem 0 !important; }
            
            /* -- NEW FIXES: Force Hover States on Mobile -- */
            /* Services: Always show the white details card on mobile so users don't have to tap */
            .service-card .service-bg { transform: translateY(-10px) scale(1.05) !important; opacity: 0.8 !important; }
            .service-card .service-title-initial { opacity: 0 !important; display: none !important; }
            .service-card .service-details { transform: translateY(0) !important; padding: 1.5rem !important; }
            
            /* Badges & Hero Stats: Make them feel alive without hover */
            .badge-card::before { opacity: 1 !important; }
            .badge-icon { animation: slowPulse 3s infinite alternate; background: linear-gradient(135deg, rgba(201, 150, 58, 0.2), rgba(201, 150, 58, 0.05)) !important; }
            .stat-item { border-top: 1px solid var(--color-gold) !important; background: rgba(255, 255, 255, 0.05) !important; }
            
            /* Footer Compression */
            .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 1.5rem !important; }
            .footer-col:first-child { grid-column: span 2; margin-bottom: 1rem; }
            .footer-links li { margin-bottom: 0.75rem !important; font-size: 0.95rem; }
            .footer-col h4 { font-size: 1.1rem !important; margin-bottom: 1rem !important; }`;

content = content.replace(oldMobileQuery, newMobileQuery);

// 2. Add the slowPulse animation keyframes outside the media query
const mobileOptimizationsEnd = `        }
        
        /* Carousel Arrows CSS */`;

const newAnimations = `        }

        @keyframes slowPulse {
            0% { box-shadow: inset 0 0 20px rgba(201, 150, 58, 0.1), 0 5px 15px rgba(0,0,0,0.2); transform: scale(1); }
            100% { box-shadow: inset 0 0 20px rgba(201, 150, 58, 0.3), 0 10px 25px rgba(201, 150, 58, 0.2); transform: scale(1.03); }
        }
        
        /* Carousel Arrows CSS */`;

content = content.replace(mobileOptimizationsEnd, newAnimations);

// 3. Just to be safe, find any old footer mobile query and remove it so our new !important one works best
const oldFooterMedia = `@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr; } }`;
content = content.replace(oldFooterMedia, `/* Removed old footer mobile grid, handled in enhanced block */`);

fs.writeFileSync('index.html', content);
console.log('Patched mobile hover states and footer layout successfully.');

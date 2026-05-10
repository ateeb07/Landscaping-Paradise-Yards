const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// The block we added last time:
const oldMobileOptimizations = `        /* Enhanced Mobile Optimizations */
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
        }`;

const newMobileOptimizations = `        /* Enhanced Mobile Optimizations (Length Reduction) */
        @media (max-width: 768px) {
            .hero { padding: 3rem 0 2rem; min-height: auto; }
            
            /* 1. Hero Stats Fix: 2x2 grid instead of 1x4 stack */
            .hero-stats { 
                grid-template-columns: 1fr 1fr !important; 
                gap: 0.75rem !important; 
            }
            .stat-item { 
                padding: 1.25rem 0.5rem !important; 
                border-radius: 16px !important; 
            }
            .stat-num { font-size: 2.2rem !important; margin-bottom: 0.25rem !important; }
            .stat-label { font-size: 0.7rem !important; letter-spacing: 0.5px !important; }

            /* 2. Service Cards Fix: Horizontal Scrolling Carousel */
            .services-grid { 
                display: flex !important; 
                flex-wrap: nowrap !important; 
                overflow-x: auto !important; 
                scroll-snap-type: x mandatory !important; 
                -webkit-overflow-scrolling: touch !important; 
                padding-bottom: 1.5rem !important; 
                gap: 1rem !important;
                scrollbar-width: none; /* Firefox */
                margin: 0 -1rem; /* Full bleed edge-to-edge on mobile */
                padding: 0 1rem 1.5rem 1rem !important;
            }
            .services-grid::-webkit-scrollbar { display: none; /* Chrome/Safari */ }
            .service-card { 
                flex: 0 0 85% !important; 
                scroll-snap-align: center !important; 
                height: 320px !important; 
            }

            /* 3. Why Choose Us Badges Fix: 2x2 grid */
            .badges-grid { 
                grid-template-columns: 1fr 1fr !important; 
                gap: 1rem !important; 
            }
            .badge-card { 
                padding: 1.5rem 1rem !important; 
                border-radius: 16px !important; 
            }
            .badge-icon { 
                width: 50px !important; 
                height: 50px !important; 
                margin-bottom: 1rem !important; 
            }
            .badge-icon svg { width: 24px !important; height: 24px !important; }
            .badge-card h3 { font-size: 1.05rem !important; margin-bottom: 0.5rem !important; }
            .badge-card p { font-size: 0.85rem !important; line-height: 1.3 !important; }

            .contact-info { padding: 2rem; }
            
            /* Hide Carousel arrows for mobile, let them use the swipe we added! */
            .carousel-arrow { display: none !important; }
            
            section { padding: 4rem 0 !important; }
        }`;

content = content.replace(oldMobileOptimizations, newMobileOptimizations);

fs.writeFileSync('index.html', content);
console.log('Patched mobile layout to compress vertical length.');

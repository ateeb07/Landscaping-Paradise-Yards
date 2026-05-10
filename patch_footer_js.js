const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// 1. Remove "Our Services" column from the footer
// The column starts at `<!-- Services -->` or `<div class="footer-col"><h4>Our Services</h4>`
const footerServicesRegex = /<div class="footer-col">\s*<h4>Our Services<\/h4>[\s\S]*?<\/ul>\s*<\/div>/;
content = content.replace(footerServicesRegex, '');

// Also change footer grid layout to 1fr instead of 1fr 1fr if we want, or keep it 1fr 1fr for desktop
const footerGridCSS = `.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 4rem; }`;
const newFooterGridCSS = `.footer-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 4rem; }`;
content = content.replace(footerGridCSS, newFooterGridCSS);

// For mobile footer, we had `.footer-grid { grid-template-columns: 1fr 1fr !important; gap: 1.5rem !important; }`
// Let's change it to a stacked layout, centered, for a super clean look.
const oldMobileFooterCSS = `            /* Footer Compression */
            .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 1.5rem !important; }
            .footer-col:first-child { grid-column: span 2; margin-bottom: 1rem; }
            .footer-links li { margin-bottom: 0.75rem !important; font-size: 0.95rem; }
            .footer-col h4 { font-size: 1.1rem !important; margin-bottom: 1rem !important; }`;

const newMobileFooterCSS = `            /* Footer Compression (Clean & Centered) */
            .footer-grid { grid-template-columns: 1fr !important; gap: 2rem !important; text-align: center !important; }
            .footer-col h3 { justify-content: center !important; }
            .footer-col { margin-bottom: 0 !important; }
            .footer-links { list-style: none; padding: 0; display: flex; flex-direction: column; align-items: center; }
            .footer-links li { margin-bottom: 0.75rem !important; font-size: 1rem; }
            .footer-col h4 { font-size: 1.2rem !important; margin-bottom: 1rem !important; color: var(--color-gold) !important; }`;

content = content.replace(oldMobileFooterCSS, newMobileFooterCSS);


// 2. Fix the "Why Tampa Chooses Us" wrapping and Hero Stats / Badges CSS
// Remove `&nbsp;` from `Why Tampa Chooses&nbsp;Us`
content = content.replace('<h2>Why Tampa Chooses&nbsp;Us</h2>', '<h2>Why Tampa Chooses Us</h2>');

// Add specific typography fix for mobile h2
const h2MobileFix = `
            .section-header h2 { font-size: clamp(1.8rem, 7vw, 2.5rem) !important; }
            /* Hide static hover states on mobile for hero boxes and badges */
`;
content = content.replace('/* -- NEW FIXES: Scroll-Triggered Interactive States on Mobile -- */', h2MobileFix + '/* -- NEW FIXES: Scroll-Triggered Interactive States on Mobile -- */');

// Remove the vertical IntersectionObserver and its CSS completely
// The CSS:
const verticalCSSRegex = /            \.stat-item\.mobile-active[\s\S]*?rgba\(201, 150, 58, \n0\.05\)\) !important; }/g;
content = content.replace(verticalCSSRegex, '');
// Wait, my regex might fail because of the exact string format. Let's just string replace the CSS block exactly.

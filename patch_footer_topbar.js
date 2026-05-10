const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// 1. Hide the top-bar on mobile
const topBarMobileRule = `
            /* Hide top-bar on mobile to save vertical space */
            .top-bar { display: none !important; }
`;

// Inject this rule into the Enhanced Mobile Optimizations block
content = content.replace(
    '/* Hide Carousel arrows for mobile, let them use the swipe we added! */',
    topBarMobileRule + '\n            /* Hide Carousel arrows for mobile, let them use the swipe we added! */'
);

// 2. Fix the Footer spacing and typography on mobile
const footerMobileFixes = `
            /* Footer Spacing & Typography Fixes */
            .footer { padding: 3rem 0 6rem !important; } /* Reduced top padding, kept bottom padding for sticky call bar */
            .footer-col h3 { font-size: 2rem !important; margin-bottom: 0.5rem !important; color: var(--color-white) !important; font-family: var(--font-headline) !important; }
            .footer-col p { font-size: 1.05rem !important; line-height: 1.5 !important; margin-bottom: 1.5rem !important; }
            .footer-phone { font-size: 1.8rem !important; display: inline-block !important; margin-bottom: 1rem !important; }
`;

content = content.replace(
    '/* Footer Compression */',
    footerMobileFixes + '\n            /* Footer Compression */'
);

// Wait, the footer already has a global padding on desktop.
// Let's check what it is: `.footer { background-color: var(--color-darkest); padding: 5rem 0 2rem; color: var(--color-pale); }`
// The bottom padding on mobile needs to be large enough to clear the sticky call bar.
// The sticky call bar is height ~60px. So `padding-bottom: 6rem` is safe.
// Also, the global section padding for mobile was forced to `padding: 4rem 0 !important;`
// Let's make sure `.footer` overrides that. `padding: 3rem 0 6rem !important;` will work perfectly.

// Let's fix the footer H3 on desktop too, so it looks like a logo everywhere.
const oldFooterCSS = `.footer { background-color: var(--color-darkest); padding: 5rem 0 2rem; color: var(--color-pale); }`;
const newFooterCSS = `.footer { background-color: var(--color-darkest); padding: 4rem 0 6rem; color: var(--color-pale); }
        .footer-col h3 { font-size: 2.2rem; margin-bottom: 1rem; color: var(--color-white); font-family: var(--font-headline); display: flex; align-items: center; gap: 10px; }
        .footer-col h3::before { content: ''; display: inline-block; width: 24px; height: 24px; background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23c9963a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-9"/><path d="M12 13c-3-3-6-3-6-8 0-2 2-3 4-3 3 0 5 4 2 11z"/><path d="M12 13c3-3 6-3 6-8 0-2-2-3-4-3-3 0-5 4-2 11z"/></svg>') no-repeat center; }`;

content = content.replace(oldFooterCSS, newFooterCSS);

fs.writeFileSync('index.html', content);
console.log('Patched top bar and footer successfully.');

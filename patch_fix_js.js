const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

const newJSLogic = `
        // --- Mobile Interactive Scroll Observer ---
        // Simulates desktop hover effects as elements scroll into the center of the mobile screen
        const mobileVerticalObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('mobile-active');
                } else {
                    entry.target.classList.remove('mobile-active');
                }
            });
        }, {
            threshold: 0.5 // Triggers when 50% of the element is visible
        });
        document.querySelectorAll('.stat-item, .badge-card').forEach(el => mobileVerticalObserver.observe(el));

        const servicesGrid = document.querySelector('.services-grid');
        if (servicesGrid) {
            const horizontalObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.intersectionRatio > 0.6) {
                        entry.target.classList.add('mobile-active');
                    } else {
                        entry.target.classList.remove('mobile-active');
                    }
                });
            }, {
                root: servicesGrid,
                threshold: [0, 0.6, 1] // Triggers when >60% visible
            });
            document.querySelectorAll('.service-card').forEach(el => horizontalObserver.observe(el));
        }
`;

// Inject before </script> safely using regex
content = content.replace(/<\/script>\s*<\/body>/, newJSLogic + '\n    </script>\n</body>');

// Also, let's fix "Why Tampa Chooses Us" typography
content = content.replace('<h2>Why Tampa Chooses Us</h2>', '<h2>Why Tampa Chooses&nbsp;Us</h2>');

fs.writeFileSync('index.html', content);
console.log('Injected missing JS and fixed typography.');

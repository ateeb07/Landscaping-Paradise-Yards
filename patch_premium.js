const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Premium Buttons and Typography
const oldTypography = `        h1 { font-size: clamp(3rem, 5vw, 4.5rem); margin-bottom: 1rem; color: var(--color-white); }`;
const newTypography = `        h1 { font-size: clamp(3rem, 5vw, 5rem); margin-bottom: 1.2rem; color: var(--color-white); line-height: 1.05; letter-spacing: -1px; }`;
content = content.replace(oldTypography, newTypography);

const oldBtnPrimary = `        .btn-primary {
            background-color: var(--color-gold);
            color: var(--color-white);
            box-shadow: 0 4px 15px rgba(201, 150, 58, 0.3);
        }
        .btn-primary:hover {
            background-color: var(--color-gold-light);
            transform: translateY(-2px);
        }`;
const newBtnPrimary = `        .btn-primary {
            background: linear-gradient(135deg, var(--color-gold), #b3822a);
            color: var(--color-white);
            box-shadow: 0 10px 20px rgba(201, 150, 58, 0.3);
            border: 1px solid rgba(255,255,255,0.2);
            position: relative; overflow: hidden;
        }
        .btn-primary::after {
            content: ''; position: absolute; top: 0; left: -100%; width: 50%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            transform: skewX(-25deg); animation: shine 6s infinite;
        }
        @keyframes shine { 0% { left: -100%; } 20% { left: 200%; } 100% { left: 200%; } }
        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 30px rgba(201, 150, 58, 0.4);
        }`;
content = content.replace(oldBtnPrimary, newBtnPrimary);

// 2. Premium Hero Stats Box
const oldHeroStats = `        .hero-stats {
            background: rgba(250, 248, 243, 0.05);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 3rem;
            border-radius: 16px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        .stat-item { text-align: center; }
        .stat-num { font-family: var(--font-headline); font-size: 4rem; color: var(--color-gold); font-weight: 700; line-height: 1; }
        .stat-label { color: var(--color-pale); font-size: 1rem; font-weight: 400; margin-top: 0.5rem; text-transform: uppercase; letter-spacing: 1px;}`;

const newHeroStats = `        .hero-stats {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            perspective: 1000px;
        }
        .stat-item {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-top: 1px solid rgba(255, 255, 255, 0.2);
            padding: 2.5rem 1.5rem;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 30px 60px rgba(0,0,0,0.2);
            transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), background 0.5s ease;
        }
        .stat-item:hover {
            transform: translateY(-8px) rotateX(5deg);
            background: rgba(255, 255, 255, 0.06);
            border-top: 1px solid var(--color-gold);
            box-shadow: 0 40px 80px rgba(0,0,0,0.4), 0 0 40px rgba(201,150,58,0.1);
        }
        .stat-num {
            font-family: var(--font-headline); font-size: 3.5rem;
            background: linear-gradient(135deg, var(--color-gold-light), var(--color-gold));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            font-weight: 700; line-height: 1; margin-bottom: 0.75rem;
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
        }
        .stat-label { color: rgba(255,255,255,0.8); font-size: 0.9rem; font-weight: 500; text-transform: uppercase; letter-spacing: 1.5px;}`;
content = content.replace(oldHeroStats, newHeroStats);

// Remove the max-width adjustment for hero-stats grid if we want the gap to be preserved
const oldMediaHero = `@media (max-width: 992px) {
            .hero .container { grid-template-columns: 1fr; text-align: center; }
            .hero-desc { max-width: 100%; margin: 0 auto 2rem; }
            .hero-btns { justify-content: center; }
            .hero-stats { flex-direction: row; justify-content: space-around; padding: 2rem; flex-wrap: wrap; }
        }`;
const newMediaHero = `@media (max-width: 992px) {
            .hero .container { grid-template-columns: 1fr; text-align: center; }
            .hero-desc { max-width: 100%; margin: 0 auto 2rem; }
            .hero-btns { justify-content: center; }
            .hero-stats { grid-template-columns: 1fr 1fr; gap: 1rem; }
        }`;
content = content.replace(oldMediaHero, newMediaHero);

// 3. Premium Badges
const oldBadges = `        .badges-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 2rem;
            text-align: center;
        }
        .badge-card { padding: 2rem; background: rgba(255, 255, 255, 0.03); border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.05); transition: transform 0.3s ease; text-align: center; min-width: 240px; }
        .badge-card:hover { transform: translateY(-5px); }
        .badge-icon {
            margin: 0 auto 1.5rem;
            display: flex; align-items: center; justify-content: center;
            width: 72px; height: 72px; border-radius: 50%;
            background: rgba(201, 150, 58, 0.08);
            border: 1px solid rgba(201, 150, 58, 0.2);
        }
        .badge-icon svg { width: 36px; height: 36px; stroke: var(--color-gold); stroke-width: 1.5px; }
        .badge-card h3 { color: var(--color-gold-pale); font-size: 1.15rem; line-height: 1.2; white-space: nowrap; margin-bottom: 0.5rem; }
        .badge-card p { font-size: 0.95rem; margin: 0; }`;

const newBadges = `        .badges-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 2rem;
            text-align: center;
        }
        .badge-card {
            padding: 3rem 2rem;
            background: linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%);
            border-radius: 24px;
            border: 1px solid rgba(255,255,255,0.03);
            border-top: 1px solid rgba(255,255,255,0.1);
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        .badge-card::before {
            content: ''; position: absolute; top: 0; left: 50%; transform: translateX(-50%);
            width: 50%; height: 2px; background: linear-gradient(90deg, transparent, var(--color-gold), transparent);
            opacity: 0; transition: opacity 0.5s ease;
        }
        .badge-card:hover {
            transform: translateY(-10px);
            background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%);
            box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 30px rgba(201,150,58,0.05);
            border-color: rgba(255,255,255,0.08);
        }
        .badge-card:hover::before { opacity: 1; }
        .badge-icon {
            margin: 0 auto 2rem;
            display: flex; align-items: center; justify-content: center;
            width: 80px; height: 80px; border-radius: 50%;
            background: linear-gradient(135deg, rgba(201, 150, 58, 0.15), rgba(201, 150, 58, 0.05));
            border: 1px solid rgba(201, 150, 58, 0.3);
            box-shadow: inset 0 0 20px rgba(201, 150, 58, 0.1), 0 10px 20px rgba(0,0,0,0.2);
            transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .badge-card:hover .badge-icon {
            transform: scale(1.1) rotate(5deg);
            border-color: var(--color-gold-light);
            background: linear-gradient(135deg, rgba(201, 150, 58, 0.25), rgba(201, 150, 58, 0.05));
        }
        .badge-icon svg { width: 36px; height: 36px; stroke: var(--color-gold); stroke-width: 1.5px; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5)); }
        .badge-card h3 { color: var(--color-gold-pale); font-size: 1.25rem; line-height: 1.3; margin-bottom: 0.75rem; font-weight: 600; }
        .badge-card p { font-size: 0.95rem; margin: 0; color: rgba(255,255,255,0.7); line-height: 1.6; }`;
content = content.replace(oldBadges, newBadges);


fs.writeFileSync('index.html', content);
console.log("Patched premium design successfully.");

import re

with open("index.html", "r", encoding="utf-8") as f:
    content = f.read()

# FIX 1: FORM BUG
content = content.replace(
    '<div id="form-success" class="form-feedback success">',
    '<div id="form-success" class="form-feedback">'
)

# FIX 2: HERO STATS CARD HTML
old_stats = """            <div class="hero-stats fade-up stagger-2">
                <div class="stat-item">
                    <div class="stat-num counter" data-target="7">0</div>
                    <div class="stat-label">Years<br>Experience</div>
                </div>
                <div class="stat-item">
                    <div class="stat-num counter" data-target="500">0</div>
                    <div class="stat-label">Happy<br>Clients</div>
                </div>
            </div>"""
new_stats = """            <div class="hero-stats fade-up stagger-2">
                <div class="stat-item">
                    <div class="stat-num counter" data-target="7">0</div>
                    <div class="stat-label">YEARS EXPERIENCE</div>
                </div>
                <div class="stat-item">
                    <div class="stat-num counter" data-target="500">0</div>
                    <div class="stat-label">HAPPY CLIENTS</div>
                </div>
                <div class="stat-item">
                    <div class="stat-num">5★</div>
                    <div class="stat-label">GOOGLE RATING</div>
                </div>
                <div class="stat-item">
                    <div class="stat-num counter" data-target="100">0</div>
                    <div class="stat-label">SATISFACTION</div>
                </div>
            </div>"""
content = content.replace(old_stats, new_stats)

# FIX 2: HERO STATS CSS
old_stats_css = """        .hero-stats {
            background: rgba(250, 248, 243, 0.05);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 3rem;
            border-radius: 16px;
            display: flex;
            flex-direction: column;
            gap: 2rem;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }"""
new_stats_css = """        .hero-stats {
            background: rgba(250, 248, 243, 0.05);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 3rem;
            border-radius: 16px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }"""
content = content.replace(old_stats_css, new_stats_css)

# FIX 7: HERO CTAs
old_ctas = """                <div class="hero-btns">
                    <a href="#contact" class="btn btn-primary">Schedule Consultation</a>
                    <a href="#services" class="btn btn-outline">Explore Services</a>
                </div>"""
new_ctas = """                <div class="hero-btns">
                    <a href="#contact" class="btn btn-primary">Get a Free Quote</a>
                    <a href="tel:+18132639589" class="btn btn-outline">Call (813) 263-9589</a>
                </div>"""
content = content.replace(old_ctas, new_ctas)

# FIX 3: SERVICES ICONS CSS
old_service_css = """        .service-icon {
            width: 48px;
            height: 48px;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--color-pale);
            border-radius: 50%;
        }
        .service-icon svg { width: 24px; height: 24px; stroke: var(--color-mid); stroke-width: 1.5px; }"""
new_service_css = """        .service-icon {
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
        }
        .service-icon svg { width: 56px; height: 56px; stroke: #2d6a4f; stroke-width: 2px; }"""
content = content.replace(old_service_css, new_service_css)

# FIX 3: SERVICES ICONS HTML
service_svgs = [
    # Mowing
    '<svg viewBox="0 0 24 24" fill="none"><path d="M3 17h18M5 13h14M7 9h10M9 5h6M3 21h18" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Design
    '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 2v20M2 12h20M12 2a10 10 0 0 1 10 10M12 2a10 10 0 0 0-10 10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Trimming
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 22v-8M12 14C8 14 5 10 5 6c0 0 7-2 7 8M12 14c4 0 7-4 7-8 0 0-7-2-7 8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Irrigation
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 22a8 8 0 0 0 8-8c0-4-8-12-8-12S4 10 4 14a8 8 0 0 0 8 8z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Mulching
    '<svg viewBox="0 0 24 24" fill="none"><path d="M4 14h16M4 18h16M7 10h10M9 6h6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Hedge
    '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="14" rx="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8V2M8 2h8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
]

new_service_svgs = [
    # Lawn Mowing: Horizontal grass blades with a cut line
    '<svg viewBox="0 0 24 24" fill="none"><path d="M2 12h20M4 20v-5M8 20v-8M12 20v-6M16 20v-7M20 20v-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Garden Design: Planter box with flowers/stems
    '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="16" width="16" height="6" rx="1"/><path d="M8 16V8M12 16V6M16 16V10M8 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Tree Trimming: Tree with pruning shear marks
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 22v-8M8 14c-4 0-4-4-4-4s3-2 3 0c0 2 1 2 5 2m4 0c4 0 4-4 4-4s-3-2-3 0c0 2-1 2-5 2M16 4l-8 8M16 12L8 4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Irrigation: Water droplet with concentric arcs
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M12 2v2M19.07 4.93l-1.41 1.41M22 12h-2M19.07 19.07l-1.41-1.41M12 22v-2M4.93 19.07l1.41-1.41M2 12h2M4.93 4.93l1.41 1.41" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Mulching: Layered horizontal lines
    '<svg viewBox="0 0 24 24" fill="none"><path d="M2 20h20M4 16h16M6 12h12M8 8h8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Hedge Shaping: Geometric hedge with trim lines
    '<svg viewBox="0 0 24 24" fill="none"><path d="M4 22V8h16v14M2 14h20M2 18h20M8 2l-2 6M16 2l2 6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
]

for old_s, new_s in zip(service_svgs, new_service_svgs):
    content = content.replace(old_s, new_s)

# FIX 4: TRUST BADGE ICONS CSS
old_badge_css = """        .badge-icon {
            width: 80px; height: 80px; margin: 0 auto 1.5rem;
            display: flex; align-items: center; justify-content: center;
            border-radius: 50%; background: rgba(201, 150, 58, 0.1);
        }
        .badge-icon svg { width: 40px; height: 40px; stroke: var(--color-gold); stroke-width: 1.5px; }"""
new_badge_css = """        .badge-icon {
            margin: 0 auto 1.5rem;
            display: flex; align-items: center; justify-content: center;
        }
        .badge-icon svg { width: 56px; height: 56px; stroke: #e8b96a; stroke-width: 2px; }"""
content = content.replace(old_badge_css, new_badge_css)

# FIX 4: TRUST BADGE ICONS HTML
badge_svgs = [
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="7" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke-linecap="round" stroke-linejoin="round"/><polyline points="22 4 12 14.01 9 11.01" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="10" r="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
]
new_badge_svgs = [
    # Shield with checkmark
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Star badge with 7+
    '<svg viewBox="0 0 24 24" fill="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="16" font-size="8" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="currentColor" stroke="none">7+</text></svg>',
    # Thumbs up or handshake
    '<svg viewBox="0 0 24 24" fill="none"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    # Local house with palm tree
    '<svg viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 22V12h6v10" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 10v4M21 12c-1-1-2-1-3 0s-2 1-3 0" stroke-linecap="round" stroke-linejoin="round"/></svg>'
]
for old_s, new_s in zip(badge_svgs, new_badge_svgs):
    content = content.replace(old_s, new_s)

# FIX 5: TRUST BADGE TEXT ALIGNMENT
old_badge_text_css = """        .badge-card { padding: 2rem; background: rgba(255, 255, 255, 0.03); border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.05); transition: transform 0.3s ease;}
        .badge-card:hover { transform: translateY(-5px); }
        .badge-icon {
            margin: 0 auto 1.5rem;
            display: flex; align-items: center; justify-content: center;
        }
        .badge-icon svg { width: 56px; height: 56px; stroke: #e8b96a; stroke-width: 2px; }
        .badge-card h3 { color: var(--color-gold-pale); font-size: 1.25rem; margin-bottom: 0.5rem; }"""

new_badge_text_css = """        .badge-card { padding: 2rem; background: rgba(255, 255, 255, 0.03); border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.05); transition: transform 0.3s ease; text-align: center; min-width: 240px; }
        .badge-card:hover { transform: translateY(-5px); }
        .badge-icon {
            margin: 0 auto 1.5rem;
            display: flex; align-items: center; justify-content: center;
        }
        .badge-icon svg { width: 56px; height: 56px; stroke: #e8b96a; stroke-width: 2px; }
        .badge-card h3 { color: var(--color-gold-pale); font-size: 1.15rem; line-height: 1.2; white-space: nowrap; margin-bottom: 0.5rem; }"""
content = content.replace(old_badge_text_css, new_badge_text_css)

# FIX 8 & 9: FOOTER & MOBILE STICKY BAR CSS
old_footer_css = """        /* Footer */
        .footer { background-color: var(--color-darkest); color: var(--color-pale); padding: 4rem 0 2rem; border-top: 1px solid rgba(255,255,255,0.05); }
        .footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem; }
        .footer-logo { font-family: var(--font-headline); font-size: 1.75rem; color: var(--color-white); margin-bottom: 1rem; display: block; font-weight: 700; }
        .footer-col h4 { font-family: var(--font-body); font-size: 1.2rem; color: var(--color-gold); margin-bottom: 1.5rem; }
        .footer-links li { margin-bottom: 0.75rem; }
        .footer-links a { transition: color 0.3s; }
        .footer-links a:hover { color: var(--color-white); padding-left: 5px; }
        .footer-bottom { text-align: center; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); font-size: 0.9rem; }

        @media (max-width: 768px) { 
            .footer-grid { grid-template-columns: 1fr; gap: 2rem; } 
            .footer { padding-bottom: 80px; /* Space for mobile bar */ }
        }

        /* Sticky Bottom Call Bar (Mobile Only) */
        .mobile-call-bar {
            display: none;
            position: fixed;
            bottom: 0; left: 0; width: 100%;
            background-color: var(--color-darkest);
            padding: 0.75rem 1rem;
            z-index: 1000;
            box-shadow: 0 -4px 10px rgba(0,0,0,0.2);
        }
        .mobile-call-btn {
            display: flex; align-items: center; justify-content: center; gap: 0.5rem;
            background-color: var(--color-gold); color: var(--color-white);
            padding: 0.8rem; border-radius: 4px; font-weight: 600; width: 100%;
        }
        .mobile-call-btn svg { width: 20px; height: 20px; stroke: var(--color-white); stroke-width: 1.5px; }
        
        @media (max-width: 768px) { .mobile-call-bar { display: block; } }"""

new_footer_css = """        /* Footer */
        .footer { background-color: #0e2318; color: var(--color-pale); padding: 4rem 0 2rem; border-top: 1px solid rgba(255,255,255,0.05); }
        .footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem; }
        .footer-logo { font-family: var(--font-headline); font-size: 1.75rem; color: var(--color-white); margin-bottom: 1rem; display: block; font-weight: 700; }
        .footer-col h4 { font-family: var(--font-body); font-size: 1.2rem; color: var(--color-gold); margin-bottom: 1.5rem; }
        .footer-links li { margin-bottom: 0.75rem; }
        .footer-links a { transition: color 0.3s; }
        .footer-links a:hover { color: var(--color-white); padding-left: 5px; }
        .footer-bottom { text-align: center; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); font-size: 0.9rem; color: var(--color-pale); }

        @media (max-width: 768px) { 
            .footer-grid { grid-template-columns: 1fr; gap: 2rem; } 
            .footer { padding-bottom: 80px; }
        }

        /* Sticky Bottom Call Bar (Mobile Only) */
        .mobile-call-bar {
            display: none;
            position: fixed;
            bottom: 0; left: 0; width: 100%;
            background-color: #2d6a4f;
            padding: 14px;
            z-index: 999;
            box-shadow: 0 -4px 10px rgba(0,0,0,0.2);
        }
        .mobile-call-btn {
            display: flex; align-items: center; justify-content: center; gap: 8px;
            color: white; font-weight: 700; width: 100%;
        }
        .mobile-call-btn svg { width: 20px; height: 20px; stroke: white; stroke-width: 2px; }
        
        @media (max-width: 640px) { .mobile-call-bar { display: block; } }"""
content = content.replace(old_footer_css, new_footer_css)

old_footer_html = """    <!-- 8. Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <a href="#" class="footer-logo">Paradise Yards</a>
                    <p style="margin-bottom: 1.5rem; max-width: 300px;">Where Florida's Beauty Comes to Life. Premium landscape design and maintenance services serving the greater Tampa area.</p>
                </div>
                <div class="footer-col">
                    <h4>Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="#services">Our Services</a></li>
                        <li><a href="#why-us">Why Choose Us</a></li>
                        <li><a href="#reviews">Testimonials</a></li>
                        <li><a href="#contact">Contact Us</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Contact</h4>
                    <ul class="footer-links">
                        <li><a href="tel:+18132639589">(813) 263-9589</a></li>
                        <li><a href="mailto:paradiseyardsdesignllc@gmail.com">paradiseyardsdesignllc@gmail.com</a></li>
                        <li>Tampa, FL</li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; <span id="year"></span> Paradise Yards & Design LLC. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- Mobile Sticky Call Bar -->
    <div class="mobile-call-bar">
        <a href="tel:+18132639589" class="mobile-call-btn">
            <svg viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Call Now: (813) 263-9589
        </a>
    </div>"""

new_footer_html = """    <!-- 8. Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <a href="#" class="footer-logo">Paradise Yards</a>
                    <p style="margin-bottom: 1.5rem; max-width: 300px;">Where Florida's Beauty Comes to Life. Premium landscape design and maintenance services serving the greater Tampa area.</p>
                    <a href="tel:+18132639589" style="font-size: 1.5rem; color: var(--color-gold); font-weight: 700;">(813) 263-9589</a>
                </div>
                <div class="footer-col">
                    <h4>Our Services</h4>
                    <ul class="footer-links">
                        <li><a href="#services">Lawn Mowing</a></li>
                        <li><a href="#services">Garden Design</a></li>
                        <li><a href="#services">Tree Trimming</a></li>
                        <li><a href="#services">Irrigation</a></li>
                        <li><a href="#services">Mulching</a></li>
                        <li><a href="#services">Hedge Shaping</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Contact Info</h4>
                    <ul class="footer-links">
                        <li><a href="mailto:paradiseyardsdesignllc@gmail.com">paradiseyardsdesignllc@gmail.com</a></li>
                        <li>Tampa, FL & Surrounding Areas</li>
                        <li>Mon - Sat: 7:00 AM - 6:00 PM</li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; <span id="year"></span> Paradise Yards & Design LLC &middot; Tampa, FL &middot; Licensed & Insured</p>
            </div>
        </div>
    </footer>

    <!-- Mobile Sticky Call Bar -->
    <div class="mobile-call-bar">
        <a href="tel:+18132639589" class="mobile-call-btn">
            <svg viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Call Now: (813) 263-9589
        </a>
    </div>"""
content = content.replace(old_footer_html, new_footer_html)

# FIX 6: REVIEWS CAROUSEL CSS
old_reviews_css = """        /* Reviews */
        .reviews { background-color: var(--color-cream); }
        .reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        .review-card {
            background: var(--color-white);
            padding: 2.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.03);
            border-top: 4px solid var(--color-gold);
            transition: transform var(--transition-hover);
        }
        .review-card:hover { transform: translateY(-8px); }
        .stars { display: flex; gap: 4px; margin-bottom: 1rem; }
        .stars svg { width: 18px; height: 18px; fill: none; stroke: var(--color-gold); stroke-width: 1.5px; }
        .stars svg.filled { fill: var(--color-gold); }
        .review-text { font-style: italic; font-size: 1.05rem; margin-bottom: 1.5rem; color: var(--color-dark); }
        .review-author { font-weight: 600; color: var(--color-darkest); font-size: 1.1rem; }
        .review-location { font-size: 0.85rem; color: #666; font-weight: 400; text-transform: uppercase; letter-spacing: 1px;}

        @media (max-width: 992px) { .reviews-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .reviews-grid { grid-template-columns: 1fr; } }"""

new_reviews_css = """        /* Reviews Carousel */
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
        @media (max-width: 640px) { .review-card { flex: 0 0 100%; } }"""
content = content.replace(old_reviews_css, new_reviews_css)

old_reviews_html = """            <div class="reviews-grid">
                <!-- Review 1 -->
                <div class="review-card fade-up">
                    <div class="stars">
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="review-text">"Paradise Yards completely transformed our front lawn. Their garden design team knew exactly which tropical plants would thrive in the Tampa heat. It looks like a luxury resort now!"</p>
                    <p class="review-author">Sarah M.</p>
                    <p class="review-location">South Tampa</p>
                </div>
                <!-- Review 2 -->
                <div class="review-card fade-up stagger-1">
                    <div class="stars">
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="review-text">"Had an emergency with a broken irrigation pipe flooding my yard. They answered the phone immediately, came out the same day, and fixed the system. Unbelievable customer service."</p>
                    <p class="review-author">David T.</p>
                    <p class="review-location">Carrollwood</p>
                </div>
                <!-- Review 3 -->
                <div class="review-card fade-up stagger-2">
                    <div class="stars">
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                    <p class="review-text">"I've been using them for weekly lawn mowing and hedge shaping for two years. The crew is always respectful, detail-oriented, and they never leave grass clippings on the driveway."</p>
                    <p class="review-author">Elena R.</p>
                    <p class="review-location">New Tampa</p>
                </div>
            </div>"""

new_reviews_html = """            <div class="carousel-container fade-up" id="reviews-carousel">
                <div class="carousel-track" id="carousel-track">
                    <!-- Review 1 -->
                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="stars">★★★★★</div>
                            <p class="review-text">"Incredible work and staff! Prince and his team go above and beyond to ensure 100% satisfaction. They completely transformed our backyard into a beautiful oasis!"</p>
                            <div class="reviewer-info">
                                <div class="reviewer-avatar" style="background-color: #2d6a4f;">J</div>
                                <div class="reviewer-details">
                                    <h4>Jessica P.</h4>
                                    <span>South Tampa</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Review 2 -->
                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="stars">★★★★★</div>
                            <p class="review-text">"Removal, irrigation, fruit trees, sod and exotic plants. Paradise Yard & Design does it all. Prince showed up with his crew in just a few hours and completed the project within the week."</p>
                            <div class="reviewer-info">
                                <div class="reviewer-avatar" style="background-color: #c9963a;">H</div>
                                <div class="reviewer-details">
                                    <h4>Harrison</h4>
                                    <span>Tampa</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Review 3 -->
                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="stars">★★★★★</div>
                            <p class="review-text">"From initial contact, Prince was very professional. I requested an estimate on their business website, and he came right out to my home the same day to provide an accurate quote."</p>
                            <div class="reviewer-info">
                                <div class="reviewer-avatar" style="background-color: #2d7a9a;">M</div>
                                <div class="reviewer-details">
                                    <h4>Mary M.</h4>
                                    <span>Tampa</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Review 4 -->
                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="stars">★★★★★</div>
                            <p class="review-text">"I messaged them this morning for a quote, they worked with my budget and had someone come start the work not even 2 hours later. The work is top notch and beyond what I had hoped for."</p>
                            <div class="reviewer-info">
                                <div class="reviewer-avatar" style="background-color: #2d6a4f;">S</div>
                                <div class="reviewer-details">
                                    <h4>Shannon R.</h4>
                                    <span>Tampa</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Review 5 -->
                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="stars">★★★★★</div>
                            <p class="review-text">"Prince had great ideas about what might work well on layout, borders, plants, sprinklers, etc. &mdash; then followed through with timely installation. We were so pleased with the results."</p>
                            <div class="reviewer-info">
                                <div class="reviewer-avatar" style="background-color: #c9963a;">T</div>
                                <div class="reviewer-details">
                                    <h4>Thomas J.</h4>
                                    <span>Tampa</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Review 6 -->
                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="stars">★★★★★</div>
                            <p class="review-text">"Prince and team did a demo, irrigation, resod, paver, putting green and plant bed job for me. Beautiful results and incredible attention to detail. I recommend them to anyone."</p>
                            <div class="reviewer-info">
                                <div class="reviewer-avatar" style="background-color: #2d7a9a;">Z</div>
                                <div class="reviewer-details">
                                    <h4>Zachary B.</h4>
                                    <span>Tampa</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="carousel-dots" id="carousel-dots">
                    <button class="dot active"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                    <button class="dot"></button>
                </div>
            </div>"""
content = content.replace(old_reviews_html, new_reviews_html)

# FIX 6: REVIEWS CAROUSEL JS
new_js = """
        // Carousel Logic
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
            track.style.transform = `translateX(-${currentIndex * cardWidth}%)`;
            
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
        });
        
        // Form validation fix:
        const targetTarget = 100; // Counter logic update for satisfaction
"""

content = content.replace("        // Client-side Form Validation & Feedback", new_js + "\n        // Client-side Form Validation & Feedback")

# Fix hero stat counter for 100%
content = content.replace(
    "counter.innerText = Math.ceil(current) + (target > 100 ? '+' : '');",
    "counter.innerText = Math.ceil(current) + (target > 100 ? '+' : (target === 100 ? '%' : ''));"
)
content = content.replace(
    "counter.innerText = target + (target > 100 ? '+' : '');",
    "counter.innerText = target + (target > 100 ? '+' : (target === 100 ? '%' : ''));"
)

with open("index.html", "w", encoding="utf-8") as f:
    f.write(content)

// script.js - Fitur interaktif canggih untuk portofolio Nashwa Aulia

        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        const modeIcon = document.getElementById('modeIcon');
        const modeText = document.getElementById('modeText');

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            body.classList.add('dark-mode');
            modeIcon.textContent = '🌙';
            modeText.textContent = 'Malam';
        } else {
            modeIcon.textContent = '☀️';
            modeText.textContent = 'Siang';
        }

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                modeIcon.textContent = '🌙';
                modeText.textContent = 'Malam';
                localStorage.setItem('theme', 'dark');
            } else {
                modeIcon.textContent = '☀️';
                modeText.textContent = 'Siang';
                localStorage.setItem('theme', 'light');
            }
        });

// ==================== KONFIGURASI AWAL ====================
(function() {
    'use strict';
    
    // Cek apakah semua elemen sudah dimuat
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }
})();



// ==================== INISIALISASI APLIKASI ====================
function initApp() {
    console.log('🚀 Portofolio Nashwa Aulia - Mode Interaktif Diaktifkan');
    
    // Inisialisasi semua fitur
    initThemeToggle();
    initSmoothScroll();
    initNavigationActive();
    initTypingEffect();
    initScrollReveal();
    initProgressBars();
    initTooltips();
    initBackToTop();
    initLoadingAnimation();
    initFormValidation();
    initImageGallery();
    initSkillFilter();
    initCounterAnimation();
    initParallaxEffect();
    initAudioPlayer();
    initWeatherWidget();
    initTimeDisplay();
    initVisitCounter();
    initRandomQuote();
    initParticleBackground();
    initScrollProgress();
    initMobileMenu();
    initPrintResume();
    initShareButtons();
}

// ==================== 1. THEME TOGGLE (Siang/Malam) ====================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const modeIcon = document.getElementById('modeIcon');
    const modeText = document.getElementById('modeText');
    const body = document.body;
    
    // Cek preferensi sistem
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        body.classList.add('dark-mode');
        modeIcon.textContent = '🌙';
        modeText.textContent = 'Malam';
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            modeIcon.textContent = '🌙';
            modeText.textContent = 'Malam';
            localStorage.setItem('theme', 'dark');
            showNotification('🌙 Mode malam diaktifkan', 'info');
        } else {
            modeIcon.textContent = '☀️';
            modeText.textContent = 'Siang';
            localStorage.setItem('theme', 'light');
            showNotification('☀️ Mode siang diaktifkan', 'info');
        }
    });
}

// ==================== 2. SMOOTH SCROLL ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (!target) return;
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update URL tanpa reload
            history.pushState(null, null, href);
        });
    });
}

// ==================== 3. NAVIGASI ACTIVE STATE ====================
function initNavigationActive() {
    const sections = document.querySelectorAll('section, div[id]');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    if (!sections.length || !navLinks.length) return;
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').replace('#', '');
            if (href === current) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== 4. TYPING EFFECT ====================
function initTypingEffect() {
    const tagline = document.querySelector('.tagline');
    if (!tagline) return;
    
    const originalText = tagline.textContent;
    tagline.setAttribute('data-text', originalText);
    
    // Buat elemen kursor
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.innerHTML = '|';
    cursor.style.cssText = 'animation: blink 1s infinite; margin-left: 5px;';
    
    tagline.innerHTML = '';
    tagline.appendChild(cursor);
    
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < originalText.length) {
            tagline.innerHTML = originalText.substring(0, i + 1);
            tagline.appendChild(cursor);
            i++;
        } else {
            clearInterval(typeInterval);
        }
    }, 100);
}

// ==================== 5. SCROLL REVEAL ANIMATION ====================
function initScrollReveal() {
    const elements = document.querySelectorAll('.section-title, .card, .exp-item, .biodata-item, .achievement-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Animasi tambahan untuk card
                if (entry.target.classList.contains('card')) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // Tambahkan style untuk revealed
    const style = document.createElement('style');
    style.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        .card, .exp-item, .biodata-item {
            transform: translateY(30px);
        }
        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ==================== 6. PROGRESS BARS ANIMATED ====================
function initProgressBars() {
    // Buat progress bars untuk skill (jika belum ada)
    const skillCards = document.querySelectorAll('.card .skill-tag');
    
    skillCards.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// ==================== 7. TOOLTIPS INTERAKTIF ====================
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', showTooltip);
        el.addEventListener('mouseleave', hideTooltip);
    });
    
    function showTooltip(e) {
        const tooltip = document.createElement('div');
        tooltip.className = 'custom-tooltip';
        tooltip.textContent = e.target.getAttribute('data-tooltip');
        tooltip.style.cssText = `
            position: absolute;
            background: var(--accent-1);
            color: white;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
            z-index: 1000;
            pointer-events: none;
            transition: all 0.3s;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = e.target.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        
        e.target._tooltip = tooltip;
    }
    
    function hideTooltip(e) {
        if (e.target._tooltip) {
            e.target._tooltip.remove();
            e.target._tooltip = null;
        }
    }
}

// ==================== 8. BACK TO TOP BUTTON ====================
function initBackToTop() {
    const btn = document.createElement('div');
    btn.className = 'back-to-top';
    btn.innerHTML = '↑';
    btn.setAttribute('aria-label', 'Kembali ke atas');
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--accent-1);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s;
        z-index: 99;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(btn);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        } else {
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(20px)';
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    btn.addEventListener('mouseenter', () => {
        btn.style.background = 'var(--accent-2)';
        btn.style.transform = 'scale(1.1)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.background = 'var(--accent-1)';
        btn.style.transform = 'scale(1)';
    });
}

// ==================== 9. LOADING ANIMATION ====================
function initLoadingAnimation() {
    // Tambahkan loader saat pertama kali load
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="spinner"></div>
            <p>Memuat portofolio...</p>
        </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .page-loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            transition: opacity 0.5s;
        }
        .spinner {
            width: 50px;
            height: 50px;
            border: 5px solid var(--accent-soft);
            border-top-color: var(--accent-1);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 20px;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        .page-loader.fade-out {
            opacity: 0;
            pointer-events: none;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(loader);
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => loader.remove(), 500);
        }, 800);
    });
}

// ==================== 10. FORM VALIDATION ====================
function initFormValidation() {
    const kontakSection = document.getElementById('kontak');
    if (!kontakSection) return;
    
    // Buat form kontak sederhana
    const form = document.createElement('form');
    form.className = 'contact-form';
    form.innerHTML = `
        <h3 style="margin: 2rem 0 1rem; color: var(--accent-1);">Kirim Pesan Langsung</h3>
        <div style="display: grid; gap: 1rem; max-width: 500px; margin: 0 auto;">
            <input type="text" placeholder="Nama Anda" required 
                style="padding: 0.8rem; border-radius: 50px; border: 1px solid var(--accent-soft); background: var(--bg-card); color: var(--text-primary);">
            <input type="email" placeholder="Email Anda" required
                style="padding: 0.8rem; border-radius: 50px; border: 1px solid var(--accent-soft); background: var(--bg-card); color: var(--text-primary);">
            <textarea placeholder="Pesan Anda" rows="3" required
                style="padding: 0.8rem; border-radius: 20px; border: 1px solid var(--accent-soft); background: var(--bg-card); color: var(--text-primary);"></textarea>
            <button type="submit" 
                style="background: var(--button-primary); color: white; padding: 0.8rem; border: none; border-radius: 50px; cursor: pointer; font-weight: 600;">
                Kirim Pesan
            </button>
        </div>
    `;
    
    kontakSection.appendChild(form);
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.border = '2px solid red';
            } else {
                input.style.border = '1px solid var(--accent-soft)';
            }
        });
        
        if (isValid) {
            showNotification('✅ Pesan berhasil dikirim! (Demo)', 'success');
            form.reset();
        } else {
            showNotification('❌ Mohon isi semua field', 'error');
        }
    });
}

// ==================== 11. IMAGE GALLERY ====================
function initImageGallery() {
    const heroImage = document.querySelector('.hero-image img');
    if (!heroImage) return;
    
    heroImage.addEventListener('click', () => {
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <img src="${heroImage.src}" alt="Foto Nashwa Aulia">
                <p class="modal-caption">Nashwa Aulia - Web Developer & Data Enthusiast</p>
            </div>
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .image-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s;
            }
            .modal-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
            }
            .modal-content img {
                width: 100%;
                height: auto;
                border-radius: 20px;
                border: 5px solid white;
            }
            .close-modal {
                position: absolute;
                top: -40px;
                right: 0;
                color: white;
                font-size: 40px;
                cursor: pointer;
            }
            .modal-caption {
                color: white;
                text-align: center;
                margin-top: 10px;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(modal);
        
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => modal.remove());
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    });
}

// ==================== 12. SKILL FILTER ====================
function initSkillFilter() {
    const skillSection = document.getElementById('skill');
    if (!skillSection) return;
    
    const filterContainer = document.createElement('div');
    filterContainer.className = 'skill-filter';
    filterContainer.style.cssText = `
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin-bottom: 1.5rem;
    `;
    
    const filters = ['Semua', 'Frontend', 'Backend', 'Desain', 'Soft skill'];
    
    filters.forEach(filter => {
        const btn = document.createElement('button');
        btn.textContent = filter;
        btn.className = 'filter-btn';
        btn.style.cssText = `
            padding: 0.5rem 1.2rem;
            border-radius: 50px;
            border: 1px solid var(--accent-soft);
            background: var(--bg-card);
            color: var(--text-primary);
            cursor: pointer;
            transition: all 0.3s;
            font-size: 0.9rem;
        `;
        
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.style.background = 'var(--bg-card)';
                b.style.color = 'var(--text-primary)';
            });
            
            btn.style.background = 'var(--accent-1)';
            btn.style.color = 'white';
            
            filterSkills(filter);
        });
        
        filterContainer.appendChild(btn);
    });
    
    skillSection.insertBefore(filterContainer, skillSection.querySelector('.card-grid'));
    
    function filterSkills(category) {
        const cards = document.querySelectorAll('.card-grid .card');
        
        cards.forEach(card => {
            const badge = card.querySelector('.badge').textContent;
            
            if (category === 'Semua' || badge.includes(category)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// ==================== 13. COUNTER ANIMATION ====================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.biodata-item .value');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.textContent);
        if (isNaN(target)) return;
        
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (counter.innerHTML.includes('/')) {
                    // Handle format dengan slash
                    const parts = counter.innerHTML.split('/');
                    parts[0] = Math.min(Math.ceil(current), target).toString();
                    counter.innerHTML = parts.join('/');
                } else if (counter.innerHTML.includes('SKS')) {
                    const match = counter.innerHTML.match(/(\d+)/);
                    if (match) {
                        const newVal = Math.min(Math.ceil(current), target);
                        counter.innerHTML = counter.innerHTML.replace(match[0], newVal);
                    }
                } else {
                    counter.innerHTML = Math.min(Math.ceil(current), target).toString();
                }
                setTimeout(updateCounter, 20);
            }
        };
        
        // Intersection observer untuk mulai animasi
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// ==================== 14. PARALLAX EFFECT ====================
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Efek parallax untuk hero section
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrollY * 0.02}px)`;
        }
        
        // Efek untuk foto
        const heroImage = document.querySelector('.hero-image img');
        if (heroImage) {
            heroImage.style.transform = `translateY(${scrollY * -0.02}px)`;
        }
    });
}

// ==================== 15. AUDIO PLAYER MINIMAL ====================
function initAudioPlayer() {
    // Buat tombol musik ambient
    const musicBtn = document.createElement('div');
    musicBtn.className = 'music-player';
    musicBtn.innerHTML = '🎵';
    musicBtn.setAttribute('aria-label', 'Putar musik ambient');
    musicBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--accent-2);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 98;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        font-size: 1.5rem;
        transition: all 0.3s;
    `;
    
    document.body.appendChild(musicBtn);
    
    let isPlaying = false;
    let audio = null;
    
    musicBtn.addEventListener('click', () => {
        if (!audio) {
            // Buat audio context sederhana (hanya simulasi)
            audio = new Audio();
            audio.src = 'data:audio/wav;base64,UklGRlwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'; // silent audio
            audio.loop = true;
            audio.volume = 0.3;
        }
        
        if (isPlaying) {
            audio.pause();
            musicBtn.style.background = 'var(--accent-2)';
            musicBtn.innerHTML = '🎵';
            showNotification('⏸️ Musik dijeda', 'info');
        } else {
            audio.play().catch(() => {
                // Fallback jika tidak bisa play
                showNotification('🎵 Mode musik (simulasi)', 'info');
            });
            musicBtn.style.background = 'var(--accent-1)';
            musicBtn.innerHTML = '⏸️';
            showNotification('🎵 Musik ambient (demo)', 'success');
        }
        
        isPlaying = !isPlaying;
    });
}

// ==================== 16. WEATHER WIDGET ====================
function initWeatherWidget() {
    const weatherWidget = document.createElement('div');
    weatherWidget.className = 'weather-widget';
    weatherWidget.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--bg-card);
        padding: 0.8rem 1.2rem;
        border-radius: 50px;
        border: 1px solid var(--accent-soft);
        box-shadow: 0 4px 15px var(--shadow);
        z-index: 90;
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        backdrop-filter: blur(5px);
    `;
    
    // Simulasi cuaca (API sebenarnya memerlukan key)
    const cities = ['Pekanbaru', 'Jakarta', 'Bandung', 'Surabaya'];
    const conditions = ['☀️ Cerah', '⛅ Berawan', '🌧️ Hujan', '⛈️ Badai'];
    const temps = ['28°C', '30°C', '26°C', '32°C'];
    
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    const randomTemp = temps[Math.floor(Math.random() * temps.length)];
    
    weatherWidget.innerHTML = `
        <span>📍 ${randomCity}</span>
        <span>${randomCondition}</span>
        <span>🌡️ ${randomTemp}</span>
    `;
    
    document.body.appendChild(weatherWidget);
    
    // Update setiap 30 detik (simulasi)
    setInterval(() => {
        const newCondition = conditions[Math.floor(Math.random() * conditions.length)];
        const newTemp = temps[Math.floor(Math.random() * temps.length)];
        weatherWidget.innerHTML = `
            <span>📍 Pekanbaru</span>
            <span>${newCondition}</span>
            <span>🌡️ ${newTemp}</span>
        `;
    }, 30000);
}

// ==================== 17. TIME DISPLAY ====================
function initTimeDisplay() {
    const timeDisplay = document.createElement('div');
    timeDisplay.className = 'time-display';
    timeDisplay.style.cssText = `
        position: fixed;
        top: 100px;
        left: 20px;
        background: var(--bg-card);
        padding: 0.8rem 1.2rem;
        border-radius: 50px;
        border: 1px solid var(--accent-soft);
        box-shadow: 0 4px 15px var(--shadow);
        z-index: 90;
        font-size: 0.9rem;
        backdrop-filter: blur(5px);
    `;
    
    document.body.appendChild(timeDisplay);
    
    function updateTime() {
        const now = new Date();
        const options = { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        timeDisplay.innerHTML = `🕒 ${now.toLocaleDateString('id-ID', options)}`;
    }
    
    updateTime();
    setInterval(updateTime, 1000);
}

// ==================== 18. VISIT COUNTER ====================
function initVisitCounter() {
    let visits = localStorage.getItem('visitCount') || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem('visitCount', visits);
    
    const counterDisplay = document.createElement('div');
    counterDisplay.style.cssText = `
        position: fixed;
        bottom: 90px;
        left: 20px;
        background: var(--bg-card);
        padding: 0.5rem 1rem;
        border-radius: 50px;
        border: 1px solid var(--accent-soft);
        z-index: 90;
        font-size: 0.8rem;
    `;
    counterDisplay.innerHTML = `👁️ Dilihat ${visits} kali`;
    
    document.body.appendChild(counterDisplay);
}

// ==================== 19. RANDOM QUOTE ====================
function initRandomQuote() {
    const quotes = [
        "Code is like humor. When you have to explain it, it's bad.",
        "Semua orang adalah programmer sampai mereka mencoba debugging.",
        "AI is the new electricity.",
        "Data is the new oil.",
        "Belajar coding itu seperti belajar bahasa baru, tapi lebih logis.",
        "Frontend itu seni, backend itu sains.",
        "JavaScript: the language that everyone loves to hate.",
        "Satu-satunya cara untuk melakukan pekerjaan hebat adalah dengan mencintai apa yang Anda lakukan."
    ];
    
    const quoteDisplay = document.createElement('div');
    quoteDisplay.className = 'quote-widget';
    quoteDisplay.style.cssText = `
        position: fixed;
        bottom: 150px;
        left: 20px;
        background: var(--bg-card);
        padding: 0.8rem 1.5rem;
        border-radius: 50px;
        border: 1px solid var(--accent-soft);
        z-index: 89;
        font-size: 0.9rem;
        max-width: 300px;
        text-align: center;
        box-shadow: 0 4px 15px var(--shadow);
    `;
    
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteDisplay.innerHTML = `💬 "${randomQuote}"`;
    
    document.body.appendChild(quoteDisplay);
    
    // Ganti quote setiap 30 detik
    setInterval(() => {
        const newQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteDisplay.innerHTML = `💬 "${newQuote}"`;
    }, 30000);
}

// ==================== 20. PARTICLE BACKGROUND ====================
function initParticleBackground() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        opacity: 0.3;
    `;
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    // Buat partikel
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            dx: (Math.random() - 0.5) * 0.5,
            dy: (Math.random() - 0.5) * 0.5
        });
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            
            // Warna berdasarkan tema
            const isDark = document.body.classList.contains('dark-mode');
            ctx.fillStyle = isDark ? 'rgba(100, 200, 255, 0.3)' : 'rgba(45, 106, 107, 0.2)';
            ctx.fill();
            
            p.x += p.dx;
            p.y += p.dy;
            
            // Wrap around
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}

// ==================== 21. SCROLL PROGRESS BAR ====================
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--accent-1), var(--accent-2));
        z-index: 101;
        transition: width 0.1s;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ==================== 22. MOBILE MENU ====================
function initMobileMenu() {
    if (window.innerWidth > 768) return;
    
    const header = document.querySelector('header');
    const nav = document.querySelector('nav ul');
    
    if (!header || !nav) return;
    
    const menuBtn = document.createElement('div');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '☰';
    menuBtn.style.cssText = `
        font-size: 2rem;
        cursor: pointer;
        color: var(--text-primary);
        display: none;
    `;
    
    if (window.innerWidth <= 768) {
        menuBtn.style.display = 'block';
        nav.style.display = 'none';
    }
    
    header.insertBefore(menuBtn, header.querySelector('nav'));
    
    menuBtn.addEventListener('click', () => {
        if (nav.style.display === 'none') {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'column';
            nav.style.width = '100%';
            nav.style.marginTop = '1rem';
            menuBtn.innerHTML = '✕';
        } else {
            nav.style.display = 'none';
            menuBtn.innerHTML = '☰';
        }
    });
    
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            menuBtn.style.display = 'block';
            nav.style.display = 'none';
            menuBtn.innerHTML = '☰';
        } else {
            menuBtn.style.display = 'none';
            nav.style.display = 'flex';
            nav.style.flexDirection = 'row';
        }
    });
}

// ==================== 23. PRINT RESUME ====================
function initPrintResume() {
    const downloadBtn = document.querySelector('a[href="#"]:has(.fa-file-pdf)');
    if (!downloadBtn) return;
    
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Simulasi download PDF
        showNotification('📄 Menyiapkan CV untuk diunduh...', 'info');
        
        setTimeout(() => {
            // Buat blob sederhana
            const content = `
                NAMA: Nashwa Aulia
                IPK: 3.92
                SKILL: HTML, CSS, JavaScript, PHP, Laravel, Python
                PENGALAMAN: Magang PT Digital Kreatif, Asisten Dosen
            `;
            
            const blob = new Blob([content], { type: 'text/plain' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'CV_Nashwa_Aulia.txt';
            a.click();
            
            showNotification('✅ CV berhasil diunduh (demo)', 'success');
        }, 1500);
    });
}

// ==================== 24. SHARE BUTTONS ====================
function initShareButtons() {
    const shareBtn = document.createElement('div');
    shareBtn.className = 'share-button';
    shareBtn.innerHTML = '📤';
    shareBtn.setAttribute('aria-label', 'Bagikan portofolio');
    shareBtn.style.cssText = `
        position: fixed;
        bottom: 150px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--accent-soft);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 97;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        font-size: 1.5rem;
        transition: all 0.3s;
    `;
    
    document.body.appendChild(shareBtn);
    
    shareBtn.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: 'Portofolio Nashwa Aulia',
                text: 'Lihat portofolio keren ini!',
                url: window.location.href
            }).catch(() => {
                showNotification('📋 Link disalin ke clipboard!', 'info');
                copyToClipboard(window.location.href);
            });
        } else {
            showNotification('📋 Link disalin ke clipboard!', 'info');
            copyToClipboard(window.location.href);
        }
    });
    
    function copyToClip
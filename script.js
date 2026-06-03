/* =================================================================
   SCRIPT.JS — Akshi's Birthday Website
   All editable configurations are at the top of this file.
   ================================================================= */


/* =================================================================
   📌 EDITABLE CONFIGURATION
   Change these values to personalize your website.
   ================================================================= */

/**
 * 📅 RELATIONSHIP START DATE
 * Change this to your actual date.
 * Format: new Date(YEAR, MONTH-1, DAY, HOUR, MINUTE)
 * Note: Month is 0-indexed (0=Jan, 9=Oct, 11=Dec)
 */
const TOGETHER_DATE = new Date(2025, 9, 5, 1, 20); // October 5, 2025 at 1:20 AM


/**
 * 💌 LOVE LETTER TEXT
 * Replace this entire string with your personal message.
 * Use \n for line breaks. The typewriter will animate it.
 */
const LOVE_LETTER_TEXT = `✏️ EDIT: Start typing your love letter here.\n\nReplace this entire text with your own\npersonal message for Akshi.\n\nUse backslash-n (\\n) to create line breaks.\n\nWrite as much as you want —\nthe typewriter will animate every word.\n\nThis is just placeholder text so you can see\nhow the animation looks. Delete all of this\nand pour your heart out.`;


/* =================================================================
   🎉 LANDING PAGE — Canvas Hearts & Sparkles
   ================================================================= */
(function initLandingCanvas() {
    const canvas = document.getElementById('landingCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = [];
    const PARTICLE_COUNT = 50;
    const symbols = ['♥', '♡', '❤', '✦', '✧', '⋅', '∗'];

    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height; // start randomly on first load
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 20;
            this.size = Math.random() * 16 + 8;
            this.speedY = -(Math.random() * 1.2 + 0.4);
            this.speedX = (Math.random() - 0.5) * 0.6;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
            this.rotation = Math.random() * Math.PI * 2;
            this.rotSpeed = (Math.random() - 0.5) * 0.02;
            // Pink to lavender hue range
            const hue = 320 + Math.random() * 60;
            const sat = 60 + Math.random() * 40;
            const lit = 65 + Math.random() * 20;
            this.color = `hsla(${hue}, ${sat}%, ${lit}%, ${this.opacity})`;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotSpeed;
            if (this.y < -30) this.reset();
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.font = `${this.size}px serif`;
            ctx.fillStyle = this.color;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.symbol, 0, 0);
            ctx.restore();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
})();


/* =================================================================
   🎁 OPEN SURPRISE — Reveal main website
   ================================================================= */
function openSurprise() {
    const overlay = document.getElementById('landingOverlay');
    const main = document.getElementById('mainWebsite');

    overlay.classList.add('hidden');

    setTimeout(() => {
        main.classList.add('visible');
        window.scrollTo({ top: 0, behavior: 'instant' });
        // Trigger birthday confetti after reveal
        setTimeout(launchConfetti, 600);
        setTimeout(launchBalloons, 300);
    }, 400);

    // Remove overlay from DOM after animation
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 1200);
}


/* =================================================================
   📱 NAVIGATION
   ================================================================= */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // navbar height
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});


/* =================================================================
   ✨ SPARKLE CURSOR TRAIL
   ================================================================= */
(function initSparkleTrail() {
    const container = document.getElementById('sparkleTrail');
    if (!container) return;
    let lastTime = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < 50) return; // throttle
        lastTime = now;

        const dot = document.createElement('div');
        dot.className = 'sparkle-dot';
        const colors = ['#FF69B4', '#DDA0DD', '#FFB6C1', '#FFD1DC', '#C084FC', '#FFD700'];
        dot.style.background = colors[Math.floor(Math.random() * colors.length)];
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        dot.style.width = (Math.random() * 5 + 3) + 'px';
        dot.style.height = dot.style.width;
        container.appendChild(dot);

        setTimeout(() => dot.remove(), 800);
    });
})();


/* =================================================================
   📷 PHOTO GALLERY — Lazy loading, Lightbox, Navigation
   ================================================================= */

// Lazy load images using IntersectionObserver
function initLazyImages() {
    const lazyImages = document.querySelectorAll('.lazy-img');
    const imgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.remove('lazy-img');
                imgObserver.unobserve(img);
            }
        });
    }, { rootMargin: '100px' });

    lazyImages.forEach(img => imgObserver.observe(img));
}
initLazyImages();

// Gallery floating hearts decoration
(function initGalleryHearts() {
    const container = document.getElementById('galleryHearts');
    if (!container) return;
    for (let i = 0; i < 18; i++) {
        const h = document.createElement('span');
        h.className = 'gallery-fh';
        h.textContent = '♥';
        h.style.left = Math.random() * 100 + '%';
        h.style.top = Math.random() * 100 + '%';
        h.style.animationDelay = (Math.random() * 7) + 's';
        h.style.animationDuration = (Math.random() * 5 + 5) + 's';
        h.style.fontSize = (Math.random() * 1.2 + 0.7) + 'rem';
        container.appendChild(h);
    }
})();

// Polaroid scroll animation
const polaroidObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.polaroid').forEach(p => polaroidObserver.observe(p));


// --- LIGHTBOX ---
let currentLightboxIndex = 0;
const allPolaroids = document.querySelectorAll('.polaroid');

function openLightbox(el) {
    const imgs = Array.from(allPolaroids);
    currentLightboxIndex = imgs.indexOf(el);
    updateLightbox();
    const lb = document.getElementById('lightbox');
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateLightbox() {
    const p = allPolaroids[currentLightboxIndex];
    const img = p.querySelector('img');
    const caption = p.querySelector('.polaroid-caption');
    document.getElementById('lightboxImg').src = img.src;
    document.getElementById('lightboxCaption').textContent = caption.textContent;
    document.getElementById('lightboxCounter').textContent =
        `${currentLightboxIndex + 1} / ${allPolaroids.length}`;
}

function navigateLightbox(dir, event) {
    if (event) event.stopPropagation();
    currentLightboxIndex = (currentLightboxIndex + dir + allPolaroids.length) % allPolaroids.length;
    updateLightbox();
}

function closeLightbox(event) {
    if (event && event.target !== document.getElementById('lightbox') &&
        !event.target.classList.contains('lightbox-close')) return;
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});


/* =================================================================
   🎵 MUSIC PLAYER
   ================================================================= */
const bgAudio = document.getElementById('bgAudio');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const musicDisc = document.getElementById('musicDisc');
const progressFill = document.getElementById('progressFill');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const volumeSlider = document.getElementById('volumeSlider');
const muteBtn = document.getElementById('muteBtn');
const muteIcon = document.getElementById('muteIcon');

let isPlaying = false;
let isMuted = false;
let previousVolume = 70;

bgAudio.volume = volumeSlider.value / 100;

function toggleMusic() {
    if (isPlaying) {
        bgAudio.pause();
        playIcon.setAttribute('icon', 'solar:play-bold');
        musicDisc.classList.remove('spinning');
    } else {
        bgAudio.play().catch(() => {
            // Audio file not found — show subtle hint in console
            console.info(
                '%c🎵 Music: Place your MP3 file as "your-song.mp3" next to index.html and update the <source> src in the HTML.',
                'color: #FF69B4; font-size: 13px;'
            );
        });
        playIcon.setAttribute('icon', 'solar:pause-bold');
        musicDisc.classList.add('spinning');
    }
    isPlaying = !isPlaying;
}

function restartSong() {
    bgAudio.currentTime = 0;
    if (!isPlaying) toggleMusic();
}

function setVolume(val) {
    bgAudio.volume = val / 100;
    if (val == 0) {
        muteIcon.setAttribute('icon', 'solar:volume-cross-linear');
        isMuted = true;
    } else {
        muteIcon.setAttribute('icon', 'solar:volume-loud-linear');
        isMuted = false;
    }
}

function toggleMute() {
    if (isMuted) {
        volumeSlider.value = previousVolume;
        bgAudio.volume = previousVolume / 100;
        muteIcon.setAttribute('icon', 'solar:volume-loud-linear');
        isMuted = false;
    } else {
        previousVolume = volumeSlider.value;
        volumeSlider.value = 0;
        bgAudio.volume = 0;
        muteIcon.setAttribute('icon', 'solar:volume-cross-linear');
        isMuted = true;
    }
}

// Update progress bar
bgAudio.addEventListener('timeupdate', () => {
    if (bgAudio.duration) {
        const pct = (bgAudio.currentTime / bgAudio.duration) * 100;
        progressFill.style.width = pct + '%';
        currentTimeEl.textContent = formatTime(bgAudio.currentTime);
    }
});

bgAudio.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(bgAudio.duration);
});

bgAudio.addEventListener('ended', () => {
    bgAudio.currentTime = 0;
    bgAudio.play();
});

// Click on progress bar to seek
progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    if (bgAudio.duration) {
        bgAudio.currentTime = pct * bgAudio.duration;
    }
});

function formatTime(sec) {
    if (isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
}


/* =================================================================
   ⏱️ RELATIONSHIP COUNTER
   ================================================================= */
function updateCounter() {
    const now = new Date();
    const start = TOGETHER_DATE;

    // If date is in the future, show countdown-style (all zeros with note)
    if (now < start) {
        document.getElementById('cYears').textContent = '0';
        document.getElementById('cMonths').textContent = '0';
        document.getElementById('cDays').textContent = '0';
        document.getElementById('cHours').textContent = '00';
        document.getElementById('cMinutes').textContent = '00';
        document.getElementById('cSeconds').textContent = '00';
        return;
    }

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    let hours = now.getHours() - start.getHours();
    let minutes = now.getMinutes() - start.getMinutes();
    let seconds = now.getSeconds() - start.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }
    if (months < 0) { months += 12; years--; }

    document.getElementById('cYears').textContent = years;
    document.getElementById('cMonths').textContent = months;
    document.getElementById('cDays').textContent = days;
    document.getElementById('cHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cMinutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cSeconds').textContent = String(seconds).padStart(2, '0');
}

updateCounter();
setInterval(updateCounter, 1000);


/* =================================================================
   📖 TIMELINE — Scroll animation
   ================================================================= */
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.timeline-item').forEach(item => {
    timelineObserver.observe(item);
});


/* =================================================================
   💌 LOVE LETTER — Typewriter Animation
   ================================================================= */
let letterStarted = false;
let letterIndex = 0;
const letterBody = document.getElementById('letterBody');
const letterSignature = document.getElementById('letterSignature');

function typeLetter() {
    if (letterIndex < LOVE_LETTER_TEXT.length) {
        const char = LOVE_LETTER_TEXT[letterIndex];

        // Remove old cursor
        const oldCursor = letterBody.querySelector('.typewriter-cursor');
        if (oldCursor) oldCursor.remove();

        if (char === '\n') {
            letterBody.innerHTML += '<br>';
        } else {
            letterBody.innerHTML += char;
        }

        // Re-add cursor
        letterBody.innerHTML += '<span class="typewriter-cursor"></span>';
        letterIndex++;

        // Variable speed for natural feel
        let speed = 32;
        if (char === '.' || char === '!' || char === '?') speed = 90;
        else if (char === ',') speed = 65;
        else if (char === '\n') speed = 180;
        else if (char === ' ') speed = 20;

        setTimeout(typeLetter, speed);
    } else {
        // Remove cursor and show signature
        const cursor = letterBody.querySelector('.typewriter-cursor');
        if (cursor) cursor.remove();
        letterSignature.classList.add('visible');
    }
}

// Start typewriter when letter section scrolls into view
const letterObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !letterStarted) {
        letterStarted = true;
        setTimeout(typeLetter, 400);
    }
}, { threshold: 0.25 });

letterObserver.observe(document.getElementById('letter'));


/* =================================================================
   💗 REASONS CARDS — Scroll animation
   ================================================================= */
const reasonObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 120);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reason-card').forEach(card => {
    reasonObserver.observe(card);
});


/* =================================================================
   🎈 BIRTHDAY SECTION — Balloons
   ================================================================= */
function launchBalloons() {
    const container = document.getElementById('balloonContainer');
    if (!container) return;
    const balloons = ['🎈', '🎀', '🌟', '💐', '🩷', '🩵', '💜', '🤍', '💖', '🫧'];
    for (let i = 0; i < 24; i++) {
        const b = document.createElement('span');
        b.className = 'balloon';
        b.textContent = balloons[Math.floor(Math.random() * balloons.length)];
        b.style.left = Math.random() * 100 + '%';
        b.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
        b.style.animationDuration = (Math.random() * 8 + 8) + 's';
        b.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(b);
    }
}


/* =================================================================
   🎊 BIRTHDAY SECTION — Confetti
   ================================================================= */
function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;

    const colors = [
        '#FF69B4', '#FFD700', '#DDA0DD', '#FFB6C1',
        '#E6E6FA', '#FF1493', '#FFA07A', '#87CEEB',
        '#C084FC', '#FBBF24', '#FB7185', '#A78BFA'
    ];

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 8 + 5;
        const shape = Math.random();

        piece.style.left = Math.random() * 100 + '%';
        piece.style.width = size + 'px';
        piece.style.height = (shape > 0.7 ? size * 2.5 : size) + 'px';
        piece.style.background = color;
        piece.style.borderRadius = shape > 0.5 ? '50%' : '2px';
        piece.style.animationDuration = (Math.random() * 3 + 3) + 's';
        piece.style.animationDelay = (Math.random() * 2.5) + 's';
        piece.style.opacity = Math.random() * 0.5 + 0.5;

        container.appendChild(piece);
        setTimeout(() => piece.remove(), 7000);
    }
}


/* =================================================================
   🔔 BONUS: Re-trigger confetti when birthday section is scrolled to
   ================================================================= */
let confettiTriggered = false;
const birthdayObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !confettiTriggered) {
        confettiTriggered = true;
        launchConfetti();
    }
}, { threshold: 0.3 });

const birthdaySection = document.getElementById('birthday');
if (birthdaySection) birthdayObserver.observe(birthdaySection);
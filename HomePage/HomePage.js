// background
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;
const particles = [];

for (let i = 0; i < 120; i++) {
    particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 0.2,
        dy: (Math.random() - 0.5) * 0.2
    });
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let p of particles) {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x > width) p.x = 0;
        if (p.x < 0) p.x = width;
        if (p.y > height) p.y = 0;
        if (p.y < 0) p.y = height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.fill();
    }
    requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});


// Scroll Animation for Features Section
const cards = document.querySelectorAll('#about-text, .features-card, .features-card-bottom,  .about-title, .features-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

//go to card
const headerLinks = document.querySelectorAll('.header-btn, .features-card, .about-title, .section-hero, .section-download');

headerLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();

        const targetId = link.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

document.addEventListener('DOMContentLoaded', function () {

    const navLinks = document.querySelectorAll('.main-nav a[href^="#"], .glass-header a.header-btn[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const downloadBtn = document.querySelector('.card-btn[href^="#"]');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }


    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            distance: '50px',
            duration: 1000,
            easing: 'ease-out',
            reset: false
        });

        sr.reveal('.features-card', {
            origin: 'bottom',
            interval: 200
        });

        sr.reveal('#about-text', {
            origin: 'top',
            delay: 200
        });

        sr.reveal('.card h1, .card p, .card-img, .card-btn', {
            origin: 'top',
            interval: 100
        });
    } else {
        console.error("ScrollReveal library not loaded.");
    }

    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    function animate() {
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

});

//open hamburger
const hamburger = document.querySelector('.hamburger-menu');
const nav = document.querySelector('.main-nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('show-nav');
});

//HideOrShow
const hero = document.getElementById("section-hero");
const heroBtn = document.getElementById("header-btn-hero");

const features = document.getElementById("section-features");
const featuresBtn = document.getElementById("header-btn-features");

const about = document.getElementById("section-about");
const aboutBtn = document.getElementById("header-btn-about");

const download = document.getElementById("section-download");
const downloadBtn = document.getElementById("header-btn-download");



featuresBtn.addEventListener("click", () => {
    if (features.style.display === "none") {
        features.style.display = "flex"
        about.style.display = "none";
        download.style.display = "none";
    } else {
        features.style.display = "flex"
        about.style.display = "none";
        download.style.display = "none";
    }
});

aboutBtn.addEventListener("click", () => {
    if (about.style.display === "none") {
        about.style.display = "flex";
        about.style.opacity = 1;
        features.style.display = "none";
        download.style.display = "none";
    } else {
        about.style.display = "flex";
        about.style.opacity = 1;
        features.style.display = "none";
        download.style.display = "none";
    }
});

downloadBtn.addEventListener("click", () => {
    if (download.style.display === "none") {
        download.style.display = "flex"
        about.style.display = "none";
        features.style.display = "none";
    } else {
        download.style.display = "flex"
        about.style.display = "none";
        features.style.display = "none";
    }
});

function goDownload() {
    if (download.style.display === "none") {
        download.style.display = "flex"
        about.style.display = "none";
        features.style.display = "none";
    } else {
        download.style.display = "flex"
        about.style.display = "none";
        features.style.display = "none";
    }
}
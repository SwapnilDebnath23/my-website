// ── Smooth scroll (Lenis) ──
const lenis = new Lenis({
    autoRaf: true,
    duration: 1.4,
    easing: (t) => 1 - Math.pow(1 - t, 3)
});

// ── Typing effect ──
const roles = [
    "Swapnil Debnath",
    "Passionate Learner",
    "UI/UX Designer",
    "Web Developer",
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const textElement = document.querySelector(".typing-text");
const cursorCircle = document.querySelector('.cursor-circle');

function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
        textElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }
    setTimeout(typeEffect, speed);
}

document.addEventListener('DOMContentLoaded', () => {
    typeEffect();

    // ── Close mobile nav when a link is clicked ──
    const navCheckbox = document.getElementById('click');
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navCheckbox) navCheckbox.checked = false;
        });
    });

    // ── Scroll reveal ──
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));

    // ── 3D hover tilt for project cards (desktop only) ──
    const cards = document.querySelectorAll('.project-card');
    const isTouchDevice = window.matchMedia('(hover: none)').matches;

    if (!isTouchDevice) {
        cards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const { left, top, width, height } = card.getBoundingClientRect();
                const x = (e.clientX - left) / width - 0.5;
                const y = (e.clientY - top) / height - 0.5;
                card.style.transform = `translateY(-6px) rotateX(${y * 8}deg) rotateY(${-x * 8}deg)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ── Custom cursor (desktop only) ──
    if (cursorCircle && !isTouchDevice) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let circleX = mouseX;
        let circleY = mouseY;
        const ease = 0.18;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorCircle.style.opacity = '1';
        });

        window.addEventListener('mouseleave', () => {
            cursorCircle.style.opacity = '0';
        });

        function animateCursor() {
            circleX += (mouseX - circleX) * ease;
            circleY += (mouseY - circleY) * ease;
            cursorCircle.style.transform = `translate(${circleX - 16}px, ${circleY - 16}px)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    }

    // ── Mini scrollbar progress ──
    const miniScrollbar = document.querySelector('.scrollbar-mini-thumb');
    if (miniScrollbar) {
        const updateMiniScrollbar = () => {
            const scrollTop = window.scrollY || window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? scrollTop / docHeight : 0;
            miniScrollbar.style.width = `${Math.max(0, Math.min(1, progress)) * 100}%`;
        };
        updateMiniScrollbar();
        window.addEventListener('scroll', updateMiniScrollbar, { passive: true });
        window.addEventListener('resize', updateMiniScrollbar, { passive: true });
    }
});

// ── Contact form ──
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('.submit-btn');
    const formData = new FormData(contactForm);

    // Sending state
    btn.textContent = "Sending...";
    btn.disabled = true;

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // Success state
            btn.textContent = "Message Sent! ✓";
            btn.style.background = "linear-gradient(45deg, #2ecc71, #27ae60)";
            contactForm.reset();

            // Reset button back to original after 3 seconds
            setTimeout(() => {
                btn.textContent = "Send Message!";
                btn.style.background = ""; // restore CSS gradient
                btn.disabled = false;
            }, 3000);

        } else {
            throw new Error('Server error');
        }
    } catch (error) {
        // Error state
        btn.textContent = "Oops! Try again.";
        btn.style.background = "linear-gradient(45deg, #e74c3c, #c0392b)";
        btn.disabled = false;

        // Reset error state after 3 seconds
        setTimeout(() => {
            btn.textContent = "Send Message!";
            btn.style.background = "";
        }, 3000);
    }
});
// Captain's Choice Sea Ventures — Local UI & Carousel Interactions (Zero external JS)

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Drawer Toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.setAttribute("aria-expanded", "false");

        mobileMenuBtn.addEventListener("click", () => {
            const isHidden = mobileMenu.classList.toggle("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
        });

        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. Full-Bleed Hero Story Carousel
    const carousel = document.getElementById("heroCarousel");
    if (!carousel) return;

    const track = document.getElementById("heroCarouselTrack");
    const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
    const dots = Array.from(carousel.querySelectorAll(".hero-dot"));
    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!track || slides.length === 0) return;

    let currentIndex = 0;
    let autoplayTimer = null;
    let isHovered = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchMoved = false;
    const AUTOPLAY_MS = 5500;

    function goToSlide(index, restartTimer = true) {
        currentIndex = (index + slides.length) % slides.length;
        track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

        slides.forEach((slide, i) => {
            const active = i === currentIndex;
            slide.classList.toggle("is-active", active);
            slide.setAttribute("aria-hidden", String(!active));
        });

        dots.forEach((dot, i) => {
            const active = i === currentIndex;
            dot.classList.toggle("is-active", active);
            dot.setAttribute("aria-selected", String(active));
        });

        if (restartTimer) {
            startAutoplay();
        }
    }

    function stopAutoplay() {
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    }

    function startAutoplay() {
        stopAutoplay();
        if (reduceMotion || isHovered || document.hidden || slides.length <= 1) return;
        autoplayTimer = setInterval(() => {
            goToSlide(currentIndex + 1, false);
        }, AUTOPLAY_MS);
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
    }

    dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => goToSlide(idx));
    });

    // Pause autoplay while hovering on desktop
    carousel.addEventListener("mouseenter", () => {
        isHovered = true;
        stopAutoplay();
    });
    carousel.addEventListener("mouseleave", () => {
        isHovered = false;
        startAutoplay();
    });

    // Keyboard navigation
    carousel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            goToSlide(currentIndex - 1);
        } else if (e.key === "ArrowRight") {
            e.preventDefault();
            goToSlide(currentIndex + 1);
        }
    });

    // Touch swipe support (mobile / tablet)
    carousel.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchMoved = false;
        stopAutoplay();
    }, { passive: true });

    carousel.addEventListener("touchmove", (e) => {
        if (e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
            touchMoved = true;
        }
    }, { passive: true });

    carousel.addEventListener("touchend", (e) => {
        if (touchMoved && e.changedTouches.length === 1) {
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) >= 40) {
                if (dx < 0) {
                    goToSlide(currentIndex + 1, false);
                } else {
                    goToSlide(currentIndex - 1, false);
                }
            }
        }
        startAutoplay();
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });

    // Initialize slide 0 cleanly
    goToSlide(0, true);
});

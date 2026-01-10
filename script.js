// Sayonara In One Frame - Interactive Experience with Enter Screen

document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
    const enterOverlay = document.getElementById('enter-overlay');
    const mainContent = document.getElementById('main-content');
    const mainCard = document.querySelector('.main-card');

    // Enter overlay click - start audio and show content
    const enterSite = () => {
        // Play audio
        if (audio) {
            audio.play().then(() => {
                console.log("Audio playing!");
            }).catch(err => {
                console.log("Audio failed:", err);
            });
        }

        // Fade out overlay
        enterOverlay.style.transition = 'opacity 0.8s ease, visibility 0.8s ease';
        enterOverlay.style.opacity = '0';
        enterOverlay.style.visibility = 'hidden';

        // Show main content with animation
        setTimeout(() => {
            mainContent.style.transition = 'opacity 1s ease, visibility 1s ease';
            mainContent.style.opacity = '1';
            mainContent.style.visibility = 'visible';
            mainContent.classList.add('animate-fade-in');
        }, 300);

        // Remove overlay from DOM after animation
        setTimeout(() => {
            enterOverlay.remove();
        }, 1000);
    };

    // Listen for click/touch on overlay
    if (enterOverlay) {
        enterOverlay.addEventListener('click', enterSite);
        enterOverlay.addEventListener('touchend', (e) => {
            e.preventDefault();
            enterSite();
        });
    }

    // Subtle background parallax movement on mouse move (desktop only)
    const bgContainer = document.querySelector('.blurred-bg');
    if (bgContainer && window.matchMedia('(hover: hover)').matches) {
        let rafId = null;
        document.addEventListener('mousemove', (e) => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                const moveX = (e.clientX - window.innerWidth / 2) * 0.008;
                const moveY = (e.clientY - window.innerHeight / 2) * 0.008;
                bgContainer.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    // Handle orientation change for mobile
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            window.scrollTo(0, 0);
        }, 100);
    });
});

// Sayonara In One Frame - Interactive Experience

document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
    const toggleBtn = document.getElementById('audio-toggle');
    const playingIcon = document.getElementById('music-playing');
    const mutedIcon = document.getElementById('music-muted');
    const mainCard = document.querySelector('.main-card');
    const audioHint = document.querySelector('.audio-hint');

    let isPlaying = false;

    // Audio Toggle Logic
    const updateAudioUI = (playing) => {
        if (playing) {
            playingIcon.classList.remove('hidden');
            mutedIcon.classList.add('hidden');
            if (audioHint) audioHint.classList.add('hidden');
        } else {
            playingIcon.classList.add('hidden');
            mutedIcon.classList.remove('hidden');
        }
    };

    const toggleAudio = () => {
        if (isPlaying) {
            audio.pause();
            isPlaying = false;
        } else {
            audio.play().then(() => {
                isPlaying = true;
            }).catch(err => {
                console.log("Audio playback failed:", err);
            });
        }
        updateAudioUI(isPlaying);
    };

    // Try to autoplay on first user interaction
    const startAudioOnInteraction = () => {
        if (!isPlaying) {
            audio.play().then(() => {
                isPlaying = true;
                updateAudioUI(true);
                // Remove listeners after successful play
                document.removeEventListener('click', startAudioOnInteraction);
                document.removeEventListener('touchstart', startAudioOnInteraction);
            }).catch(err => {
                console.log("Autoplay prevented. Click audio button to play.");
            });
        }
    };

    if (toggleBtn && audio) {
        // Try autoplay immediately on page load
        const tryAutoplay = () => {
            audio.play().then(() => {
                isPlaying = true;
                updateAudioUI(true);
                console.log("Autoplay successful!");
            }).catch(err => {
                console.log("Autoplay blocked by browser. Will play on first interaction.");
                // Add listeners only if autoplay failed
                document.addEventListener('click', startAudioOnInteraction, { once: true });
                document.addEventListener('touchstart', startAudioOnInteraction, { once: true });
            });
        };

        // Try autoplay when page loads
        tryAutoplay();

        // Add click listener to toggle button
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleAudio();
        });

        // Add touch support
        toggleBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleAudio();
        });
    }

    // Initial Card Animation
    if (mainCard) {
        mainCard.style.opacity = '0';
        setTimeout(() => {
            mainCard.style.opacity = '1';
            mainCard.classList.add('animate-fade-in');
        }, 200);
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

    // Preload main image
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.classList.add('loading');
        mainImage.addEventListener('load', () => {
            mainImage.classList.remove('loading');
        });
    }
});

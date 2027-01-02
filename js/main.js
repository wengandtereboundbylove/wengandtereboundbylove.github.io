/* ==========================================
   COUNTDOWN TIMER
========================================== */

const weddingDate = new Date("2027-03-20T10:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = weddingDate - now;
    const countdown = document.querySelector(".countdown");
    const countdownHeading = document.getElementById("countdownHeading");

    if (difference <= 0) {

        if (countdownHeading) {
            countdownHeading.textContent = "CELEBRATING OUR FOREVER";
        }

        if (countdown) {
            countdown.classList.add("countdown-complete");
            countdown.innerHTML = `
                <p class="countdown-celebration" role="status">
                    TODAY'S THE DAY! <span aria-hidden="true">❤️</span>
                </p>
            `;
        }

        return false;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    return true;
}

if (updateCountdown()) {
    const countdownTimer = setInterval(() => {
        if (!updateCountdown()) {
            clearInterval(countdownTimer);
        }
    }, 1000);
}


/* ==========================================
   SMOOTH SCROLLING
========================================== */

document.querySelectorAll('nav a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );

            if (!target) return;

            const offset = 80;

            const position =
                target.offsetTop - offset;

            window.scrollTo({

                top: position,
                behavior: "smooth"

            });

        });

    });


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn =
    document.querySelector(".menu-btn");

const nav =
    document.querySelector(".navbar nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

    });

}


/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
            "linear-gradient(90deg, rgba(58, 38, 57, 0.98), rgba(85, 62, 81, 0.96))";

        navbar.style.boxShadow =
            "0 5px 25px rgba(152,112,112,0.12)";

    } else {

        navbar.style.background =
            "linear-gradient(90deg, rgba(58, 38, 57, 0.96), rgba(85, 62, 81, 0.94))";

        navbar.style.boxShadow = "none";

    }

});


/* ==========================================
   FAQ ACCORDION
========================================== */

document.querySelectorAll(".faq-item")
    .forEach(item => {

        const button =
            item.querySelector(".faq-toggle");

        if (!button) return;

        const answer =
            item.querySelector(".faq-answer");

        button.addEventListener("click", () => {

            button.classList.toggle("active");

            if (answer) {
                answer.classList.toggle("open");
            }

        });

    });


/* ==========================================
   STORY PHOTO LIGHTBOX
========================================== */

const storyPhotoButtons =
    document.querySelectorAll(".story-photo");

const qrCodeButtons =
    document.querySelectorAll(".qr-code-button");

const photoLightbox =
    document.getElementById("photoLightbox");

const photoLightboxImage =
    document.getElementById("photoLightboxImage");

const photoLightboxCaption =
    document.getElementById("photoLightboxCaption");

function closePhotoLightbox() {

    if (!photoLightbox) return;

    photoLightbox.classList.remove("open");
    photoLightbox.setAttribute("aria-hidden", "true");

    if (photoLightboxImage) {
        photoLightboxImage.src = "";
        photoLightboxImage.alt = "";
    }

    document.body.style.overflow = "";
}

function openPhotoLightbox(fullImage, caption) {

    if (!photoLightbox || !photoLightboxImage) return;

    photoLightboxImage.src = fullImage;
    photoLightboxImage.alt = caption;

    if (photoLightboxCaption)
        photoLightboxCaption.textContent = caption;

    photoLightbox.classList.add("open");
    photoLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

}

storyPhotoButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (!photoLightbox || !photoLightboxImage) return;

        const image =
            button.querySelector("img");

        const fullImage =
            button.dataset.full || image?.src || "";

        const caption =
            button.dataset.caption || image?.alt || "";

        openPhotoLightbox(fullImage, caption);

    });

});

/* Venue card scroll-to-map behavior */

document.querySelectorAll(".quick-detail[data-scroll-target]")
    .forEach(card => {

        card.addEventListener("click", event => {

            const targetId = card.dataset.scrollTarget;
            const target = document.querySelector(targetId);

            if (!target) return;

            const offset = 80;
            const position = target.offsetTop - offset;

            window.scrollTo({
                top: position,
                behavior: "smooth"
            });

        });

    });

qrCodeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const fullImage =
            button.dataset.full || "";

        const caption =
            button.dataset.caption || "";

        openPhotoLightbox(fullImage, caption);

    });

});

if (photoLightbox) {

    photoLightbox.addEventListener("click", event => {

        if (
            event.target === photoLightbox ||
            event.target.closest(".photo-lightbox-close")
        ) {
            closePhotoLightbox();
        }

    });

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closePhotoLightbox();
    }

});


/* ==========================================
   MUSIC PLAYER
========================================== */

const musicButton =
    document.getElementById("playBtn");

const musicIcon =
    document.querySelector(".music-btn");

const currentSongTitle =
    document.getElementById("currentSongTitle");

const currentSongArtist =
    document.getElementById("currentSongArtist");

const navCurrentSong =
    document.getElementById("navCurrentSong");

const playlistItems =
    document.querySelectorAll(".playlist-item");

/*
    Replace with your music file later:

    assets/music.mp3
*/

const audio = new Audio(
    "assets/123.mp3"
);

audio.loop = false;
audio.preload = "auto";
audio.volume = 0.8;

let isPlaying = false;
let shouldRetryAutoplay = false;
let skippedMissingTracks = 0;
let shuffledRemaining = [];

function getShuffledNextItem() {

    const playlist = Array.from(playlistItems);
    const activeItem = playlist.find(item => item.classList.contains("active"));

    // Refill only after every other track has had a turn.
    if (!shuffledRemaining.length) {
        shuffledRemaining = playlist.filter(item => item !== activeItem);
        for (let i = shuffledRemaining.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledRemaining[i], shuffledRemaining[j]] = [shuffledRemaining[j], shuffledRemaining[i]];
        }
    }

    return shuffledRemaining.shift() || activeItem;
}

function toggleMusic() {

    if (isPlaying && audio.muted) {

        audio.muted = false;
        updateMusicUi(true);

        return;
    }

    if (!isPlaying) {

        audio.muted = false;
        audio.play()
            .then(() => {
                shouldRetryAutoplay = false;
            })
            .catch(() => {
                updateMusicUi(false);
                shouldRetryAutoplay = true;
            });

        isPlaying = true;

        if (musicButton)
            musicButton.textContent = "Pause";

        if (musicIcon)
            musicIcon.textContent = "🔊";

    } else {

        audio.pause();
        shouldRetryAutoplay = false;

        isPlaying = false;

        if (musicButton)
            musicButton.textContent = "Play";

        if (musicIcon)
            musicIcon.textContent = "🔇";

    }

}

if (musicButton) {

    musicButton.addEventListener(
        "click",
        toggleMusic
    );

}

if (musicIcon) {

    musicIcon.addEventListener(
        "click",
        toggleMusic
    );

}

function updateMusicUi(playing) {

    isPlaying = playing;

    if (musicButton)
        musicButton.textContent = playing ? "Pause" : "Play";

    if (musicIcon)
        musicIcon.textContent = playing ? "\uD83D\uDD0A" : "\uD83D\uDD07";
}

function tryAutoplayMusic() {

    audio.muted = true;

    const playRequest = audio.play();

    if (!playRequest) {

        updateMusicUi(true);
        shouldRetryAutoplay = false;

        return;
    }

    playRequest
        .then(() => {

            updateMusicUi(true);
            shouldRetryAutoplay = false;

        })
        .catch(() => {

            updateMusicUi(false);
            shouldRetryAutoplay = true;

        });
}

function enableAutoplaySound() {

    audio.muted = false;

    if (!isPlaying || shouldRetryAutoplay) {

        const playRequest = audio.play();

        if (playRequest) {

            playRequest
                .then(() => {
                    updateMusicUi(true);
                    shouldRetryAutoplay = false;
                })
                .catch(() => {
                    updateMusicUi(false);
                    shouldRetryAutoplay = true;
                });

        } else {

            updateMusicUi(true);
            shouldRetryAutoplay = false;

        }
    }
}

function selectPlaylistItem(item, shouldPlay) {

    if (!item) return;

    const title = item.dataset.title || "Untitled Song";
    const artist = item.dataset.artist || "";
    const src = item.dataset.src;

    // If the user picks a song manually, don't queue it again in this shuffle round.
    shuffledRemaining = shuffledRemaining.filter(queuedItem => queuedItem !== item);

    playlistItems.forEach(playlistItem => {
        playlistItem.classList.remove("active");
    });

    item.classList.add("active");

    if (currentSongTitle)
        currentSongTitle.textContent = title;

    if (currentSongArtist)
        currentSongArtist.textContent = artist;

    if (navCurrentSong)
        navCurrentSong.textContent = `${title} — ${artist}`;

    if (src && audio.getAttribute("src") !== src) {

        audio.src = src;
        audio.load();

    }

    if (shouldPlay) {

        audio.muted = false;
        const playRequest = audio.play();

        if (playRequest) {

            playRequest
                .then(() => {
                    updateMusicUi(true);
                })
                .catch(() => {
                    updateMusicUi(false);
                });

        } else {

            updateMusicUi(true);

        }
    }
}

playlistItems.forEach(item => {

    item.addEventListener("click", () => {
        selectPlaylistItem(item, true);
    });

});

const activePlaylistItem =
    document.querySelector(".playlist-item.active");

if (activePlaylistItem) {
    selectPlaylistItem(activePlaylistItem, false);
}

audio.addEventListener("ended", () => {
    selectPlaylistItem(getShuffledNextItem(), true);
});

audio.addEventListener("error", () => {

    const playlist = Array.from(playlistItems);

    if (!playlist.length || skippedMissingTracks >= playlist.length) {

        skippedMissingTracks = 0;
        updateMusicUi(false);

        return;
    }

    skippedMissingTracks += 1;

    selectPlaylistItem(getShuffledNextItem(), isPlaying);
});

audio.addEventListener("playing", () => {
    skippedMissingTracks = 0;
});

window.addEventListener(
    "load",
    tryAutoplayMusic
);

[
    "pointerdown",
    "click",
    "touchstart",
    "keydown"
].forEach(eventName => {

    document.addEventListener(
        eventName,
        event => {

            if (
                event.target.closest("#playBtn") ||
                event.target.closest(".music-btn")
            )
                return;

            enableAutoplaySound();

        },
        { once: true, capture: true }
    );

});


/* ==========================================
   FADE-IN ANIMATIONS
========================================== */

const sections =
    document.querySelectorAll(
        "section"
    );

const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );

sections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});


/* ==========================================
   OPTIONAL:
   AUTO-CLOSE MOBILE MENU
========================================== */

document.querySelectorAll(".navbar nav a")
    .forEach(link => {

        link.addEventListener("click", () => {

            if (nav) {

                nav.classList.remove("active");

            }

        });

    });


/* ==========================================
   OPENING INVITATION COVER
========================================== */

const invitationCover = document.getElementById("invitationCover");
const openInvitation = document.getElementById("openInvitation");

function revealInvitation() {

    if (!invitationCover) return;

    invitationCover.classList.add("is-opening");

    window.setTimeout(() => {

        invitationCover.setAttribute("aria-hidden", "true");

    }, 600);

}

if (openInvitation) {

    openInvitation.addEventListener("click", revealInvitation);

}

/* Keep the optional playlist near the end, after the wedding essentials. */
const musicSection = document.getElementById("music");
const rsvpSection = document.getElementById("rsvp");
const siteCredit = document.querySelector(".site-credit");
const floatingRsvpButton = document.querySelector(".floating-rsvp-button");

if (musicSection && rsvpSection && musicSection.parentElement === rsvpSection.parentElement) {
    rsvpSection.parentElement.insertBefore(musicSection, rsvpSection);
}

/* Keep the floating RSVP link from covering the site credit at the bottom. */
if (siteCredit && floatingRsvpButton && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(([entry]) => {
        floatingRsvpButton.classList.toggle("is-footer-visible", entry.isIntersecting);
    });

    footerObserver.observe(siteCredit);
}

/* ==========================================
   DEBUG
========================================== */

console.log(
    "Wedding invitation initialized ❤️"
);

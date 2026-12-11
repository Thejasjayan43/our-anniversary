const MUSIC_PATH = "";

const photos = [
    { src: "", alt: "A favorite photo of us", caption: "Us, being us" },
    { src: "", alt: "A favorite photo of us", caption: "One for the heart" },
    { src: "", alt: "A favorite photo of us", caption: "My happy place" },
    { src: "", alt: "A favorite photo of us", caption: "Always this close" },
    { src: "", alt: "A favorite photo of us", caption: "My favorite memory" }
];

const favoritePhoto = {
    src: "",
    alt: "My favorite picture of you",
    caption: "My favorite girl"
};

const scenes = [...document.querySelectorAll(".scene")];
const progressDots = [...document.querySelectorAll(".progress-dot")];
const music = document.querySelector("#music");
const musicButton = document.querySelector("#music-button");
const musicLabel = document.querySelector("#music-label");
const musicStatus = document.querySelector("#music-status");

function renderPhoto(photo, index, favorite = false) {
    const figure = document.createElement("figure");
    figure.className = `photo-card${favorite ? " favorite-photo" : ""}`;
    if (favorite) figure.id = "favorite-photo";

    if (photo.src) {
        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = photo.alt;
        image.loading = "lazy";
        image.addEventListener("error", () => {
            image.replaceWith(makePlaceholder(favorite ? "Add your favorite photo of her" : `Add couple photo ${index + 1}`));
        }, { once: true });
        figure.append(image);
    } else {
        figure.append(makePlaceholder(favorite ? "Add your favorite photo of her" : `Add couple photo ${index + 1}`));
    }

    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;
    figure.append(caption);
    return figure;
}

function makePlaceholder(text) {
    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    const label = document.createElement("span");
    label.textContent = text;
    placeholder.append(label);
    return placeholder;
}

function showScene(id) {
    const index = scenes.findIndex((scene) => scene.id === id);
    if (index < 0) return;

    scenes.forEach((scene, sceneIndex) => {
        const active = sceneIndex === index;
        scene.hidden = !active;
        scene.classList.toggle("is-active", active);
        scene.setAttribute("aria-hidden", String(!active));
        progressDots[sceneIndex].classList.toggle("is-current", active);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function toggleMusic() {
    if (music.paused) {
        if (!music.src && !MUSIC_PATH) {
            musicStatus.textContent = "Add your licensed Die For You audio file and its path in js/anniversary.js to play the song.";
            return;
        }
        if (!music.src) music.src = MUSIC_PATH;
        try {
            await music.play();
            musicButton.setAttribute("aria-pressed", "true");
            musicButton.setAttribute("aria-label", "Pause background music");
            musicLabel.textContent = "Pause our song";
            musicStatus.textContent = "Die For You · The Weeknd";
        } catch {
            musicStatus.textContent = "Add your licensed Die For You audio file at assets/music/die-for-you.mp3 to play the song.";
        }
        return;
    }

    music.pause();
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Play background music");
    musicLabel.textContent = "Play our song";
    musicStatus.textContent = "";
}

document.querySelector("#couple-photos").append(...photos.map((photo, index) => renderPhoto(photo, index)));
document.querySelector("#favorite-photo").replaceWith(renderPhoto(favoritePhoto, 0, true));

document.querySelector("#enter-button").addEventListener("click", async () => {
    showScene("letter");
    await toggleMusic();
});

document.querySelectorAll("[data-next]").forEach((button) => {
    button.addEventListener("click", () => showScene(button.dataset.next));
});

document.querySelector("#replay-button").addEventListener("click", () => showScene("welcome"));
musicButton.addEventListener("click", toggleMusic);

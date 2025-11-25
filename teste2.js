const track = document.querySelector(".carousel-track");
const slides = Array.from(track.children);

let index = 0;

function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
}
// Carrossel automático
let autoSlide = setInterval(() => {
    index = (index + 1) % slides.length;
    updateCarousel();
}, 3000);

// Pausar ao passar o mouse
track.addEventListener("mouseenter", () => clearInterval(autoSlide));
track.addEventListener("mouseleave", () => {
    autoSlide = setInterval(() => {
        index = (index + 1) % slides.length;
        updateCarousel();
    }, 2500);
});

// Música
const audio = document.getElementById("background-audio");
const playButton = document.getElementById("play-audio-button");

playButton.onclick = () => {
    audio.play();
    playButton.style.display = "none";
};

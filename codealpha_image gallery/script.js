const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-img");
const closeButton = document.querySelector(".close");
const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");
const caption = document.getElementById("lightbox-caption");
const filterButtons = document.querySelectorAll(".filter");
const galleryItems = document.querySelectorAll(".gallery figure");
let visibleImages = [...galleryImages];
let currentIndex = 0;

function openLightbox(image) {
    visibleImages = [...document.querySelectorAll(".gallery figure:not(.hidden) img")];
    currentIndex = Math.max(0, visibleImages.indexOf(image));
    showCurrentImage();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    closeButton.focus();
}

function showCurrentImage() {
    const image = visibleImages[currentIndex];
    if (!image) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    caption.textContent = image.alt;
}

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    caption.textContent = "";
}

function changeImage(direction) {
    if (visibleImages.length === 0) return;
    currentIndex = (currentIndex + direction + visibleImages.length) % visibleImages.length;
    showCurrentImage();
}

galleryImages.forEach((image) => {
    image.addEventListener("click", () => openLightbox(image));
});

closeButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => changeImage(-1));
nextButton.addEventListener("click", () => changeImage(1));

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }
    if (event.key === "ArrowLeft") {
        changeImage(-1);
    }
    if (event.key === "ArrowRight") {
        changeImage(1);
    }
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        galleryItems.forEach((item) => {
            const matches = filter === "all" || item.dataset.category.split(" ").includes(filter);
            item.classList.toggle("hidden", !matches);
        });
    });
});
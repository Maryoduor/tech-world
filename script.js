const slides = document.querySelectorAll(".team-card");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");

let index = 0;

// Update slide & dot
function updateSlider(newIndex) {
    slides[index].classList.remove("active");
    dots[index].classList.remove("active");

    index = newIndex;

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

// Next button
nextBtn.addEventListener("click", () => {
    let newIndex = index + 1;

    if (newIndex >= slides.length) {
        newIndex = 0;
    }

    updateSlider(newIndex);
});

// Make dots clickable
dots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => {
        updateSlider(dotIndex);
    });
});

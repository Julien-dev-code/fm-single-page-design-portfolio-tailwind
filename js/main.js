const track = document.querySelector(".carousel__track");
const prevButton = document.querySelector(".carousel__control--prev");
const nextButton = document.querySelector(".carousel__control--next");

function getScrollStep() {
  const slide = track.querySelector(".carousel__slide");
  const gap = parseFloat(getComputedStyle(track).columnGap);
  return slide.getBoundingClientRect().width + gap;
}

nextButton.addEventListener("click", () => {
  track.scrollBy({
    left: getScrollStep(),
    behavior: "smooth",
  });
});

prevButton.addEventListener("click", () => {
  track.scrollBy({
    left: -getScrollStep(),
    behavior: "smooth",
  });
});
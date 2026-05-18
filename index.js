const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".buttons button");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

/* OPEN LIGHTBOX */

cards.forEach((card, index) => {

  card.addEventListener("click", () => {

    currentIndex = index;

    const image = card.querySelector("img");

    lightbox.style.display = "flex";

    lightboxImage.src = image.src;
  });
});

/* CLOSE LIGHTBOX */

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

/* NEXT IMAGE */

nextBtn.addEventListener("click", () => {

  currentIndex++;

  if (currentIndex >= cards.length) {
    currentIndex = 0;
  }

  updateImage();
});

/* PREVIOUS IMAGE */

prevBtn.addEventListener("click", () => {

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = cards.length - 1;
  }

  updateImage();
});

/* UPDATE IMAGE */

function updateImage() {

  const img = cards[currentIndex].querySelector("img");

  lightboxImage.src = img.src;
}

/* FILTER IMAGES */

buttons.forEach(button => {

  button.addEventListener("click", () => {

    document
      .querySelector(".buttons .active")
      .classList.remove("active");

    button.classList.add("active");

    const filter = button.dataset.filter;

    cards.forEach(card => {

      if (
        filter === "all" ||
        card.classList.contains(filter)
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

/* KEYBOARD SUPPORT */

document.addEventListener("keydown", (e) => {

  if (lightbox.style.display === "flex") {

    if (e.key === "ArrowRight") {
      nextBtn.click();
    }

    if (e.key === "ArrowLeft") {
      prevBtn.click();
    }

    if (e.key === "Escape") {
      closeBtn.click();
    }
  }
});
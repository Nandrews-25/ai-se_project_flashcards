import {
  homeSection,
  deckViewSection,
  aboutSection,
  carouselSection,
  notFoundSection,
  mainContent,
  pageElement,
} from "./index.js";
import { hexToString, removeColorClasses } from "./colors.js";

let deck = null;
let currentIndex = 0;
let showingQuestion = true;

const carouselTitle = document.querySelector(".carousel__title");
const carouselCard = document.querySelector(".carousel__card-text");
const carouselButton = document.querySelector(".carousel__btn_type_flip");
const carouselEl = document.querySelector(".carousel");
const leftBtn = carouselEl.querySelector(".carousel__btn_type_left");
const rightBtn = carouselEl.querySelector(".carousel__btn_type_right");

function disableButton(buttonEl) {
  buttonEl.classList.add("carousel__btn_disabled");
  buttonEl.disabled = true;
}

function enableButton(buttonEl) {
  buttonEl.classList.remove("carousel__btn_disabled");
  buttonEl.removeAttribute("disabled");
}

function updateArrows() {
  if (currentIndex === 0) {
    disableButton(leftBtn);
  } else {
    enableButton(leftBtn);
  }

  if (deck && currentIndex === deck.cards.length - 1) {
    disableButton(rightBtn);
  } else {
    enableButton(rightBtn);
  }
}

function updateDisplay() {
  if (!deck || !deck.cards.length) {
    return;
  }

  const currentCard = deck.cards[currentIndex];
  const cardText = carouselEl.querySelector(
    ".carousel__card.carousel__card-text",
  );

  carouselTitle.textContent =
    `${deck.name} · ${currentIndex + 1}/${deck.cards.length}`;

  if (showingQuestion) {
    cardText.textContent = currentCard.question;
    carouselCard.classList.remove("carousel__card_color_white");
  } else {
    cardText.textContent = currentCard.answer;
    carouselCard.classList.add("carousel__card_color_white");
  }

  updateArrows();
}

carouselButton.addEventListener("click", function () {
  if (!deck) {
    return;
  }

  showingQuestion = !showingQuestion;
  updateDisplay();
});

rightBtn.addEventListener("click", function () {
  if (deck && currentIndex < deck.cards.length - 1) {
    currentIndex++;
    showingQuestion = true;
    updateDisplay();
  }
});

leftBtn.addEventListener("click", function () {
  if (deck && currentIndex > 0) {
    currentIndex--;
    showingQuestion = true;
    updateDisplay();
  }
});

export function renderCarouselView(selectedDeck) {
  if (!selectedDeck || !selectedDeck.cards || selectedDeck.cards.length === 0) {
    return;
  }

  deck = selectedDeck;
  currentIndex = 0;
  showingQuestion = true;

  homeSection.style.display = "none";
  deckViewSection.hidden = true;
  deckViewSection.style.display = "none";
  aboutSection.style.display = "none";
  carouselSection.style.display = "flex";
  notFoundSection.style.display = "none";
  mainContent.classList.add("page__main-content_location_carousel");
  pageElement.classList.add("page_no-mobile-bar");

  const colorName = hexToString(deck.color);

  removeColorClasses(carouselCard);
  carouselCard.classList.add(`carousel__card_color_${colorName}`);

  updateDisplay();
}

import { pageElement } from "./index.js";
import { hexToString } from "./colors.js";

const homeSection = document.querySelector("#home");
const deckViewSection = document.querySelector("#deck-view");
const aboutSection = document.querySelector("#about");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.getElementById("not-found");
const mainContent = document.querySelector(".page__main-content");
const deckViewTitle = deckViewSection.querySelector(".gallery__title");
const deckViewList = deckViewSection.querySelector(".gallery__list");
const newCardListItem = deckViewList.querySelector(".gallery__new-card-item");
const flashcardTemplate = document.querySelector("#flashcard-template");
const practiceButton = deckViewSection.querySelector(".gallery__practice-btn");

function createFlashcardEl(deck, flashcard) {
  const clone = flashcardTemplate.content.cloneNode(true);
  const cardEl = clone.querySelector(".card");
  const titleEl = clone.querySelector(".card__title");
  const flipButton = clone.querySelector(".card__flip-btn");
  const colorName = hexToString(deck.color);

  titleEl.textContent = flashcard.question;
  if (colorName) {
    cardEl.classList.add(`card_color_${colorName}`);
  }

  flipButton.addEventListener("click", function () {
    const isFlipped = flipButton.getAttribute("aria-pressed") === "true";
    titleEl.textContent = isFlipped ? flashcard.question : flashcard.answer;
    flipButton.setAttribute("aria-pressed", String(!isFlipped));
    cardEl.classList.toggle("card_color_white", !isFlipped);
  });

  return clone;
}

export function renderDeckView(deck) {
  homeSection.style.display = "none";
  deckViewSection.hidden = false;
  deckViewSection.style.display = "grid";
  aboutSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";
  mainContent.classList.remove("page__main-content_location_carousel");
  pageElement.classList.remove("page_no-mobile-bar");

  deckViewTitle.textContent = deck.name;
  deckViewList.replaceChildren();
  deck.cards.forEach((flashcard) => {
    deckViewList.append(createFlashcardEl(deck, flashcard));
  });
  deckViewList.append(newCardListItem);

  practiceButton.onclick = function () {
    window.location.hash = `carousel/${deck.id}`;
  };
}

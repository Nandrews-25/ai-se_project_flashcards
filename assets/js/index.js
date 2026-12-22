import { decks, getDeckByID, deleteDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";

const deckList = document.querySelector(
  ".gallery__list.gallery__list__display-contents",
);
const deckTemplate = document.querySelector("#deck__card");

export const homeSection = document.querySelector("#home");
export const deckViewSection = document.querySelector("#deck-view");
export const aboutSection = document.querySelector("#about");
export const carouselSection = document.querySelector("#carousel");
export const notFoundSection = document.getElementById("not-found");
export const mainContent = document.querySelector(".page__main-content");
export const pageElement = document.querySelector(".page");

function createDeckEl(item) {
  const clone = deckTemplate.content.cloneNode(true);
  const nameEl = clone.querySelector(".card__title");
  const countEl = clone.querySelector(".card__count");
  const string = hexToString(item.color);
  const colorName = "card_color_" + string;
  nameEl.textContent = item.name;
  countEl.textContent =
    item.cards.length === 1 ? "1 card" : `${item.cards.length} cards`;
  const deleteBtn = clone.querySelector(".card__delete-btn");
  const cardEl = clone.querySelector(".card");
  cardEl.classList.add(colorName);
  const linkEl = clone.querySelector(".card__link");
  linkEl.href = `#deck-view/${item.id}`;
  deleteBtn.addEventListener("click", function () {
    deleteDeckByID(item.id);
    cardEl.remove();
  });
  return clone;
}

function renderDeckEl(item) {
  const deckEl = createDeckEl(item);
  deckList.append(deckEl);
}
function renderHomeView() {
  homeSection.style.display = "grid";
  deckViewSection.hidden = true;
  deckViewSection.style.display = "none";
  aboutSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";
  mainContent.classList.remove("page__main-content_location_carousel");
  pageElement.classList.remove("page_no-mobile-bar");
}

function renderAboutView() {
  homeSection.style.display = "none";
  deckViewSection.hidden = true;
  deckViewSection.style.display = "none";
  aboutSection.style.display = "block";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";
  mainContent.classList.remove("page__main-content_location_carousel");
  pageElement.classList.remove("page_no-mobile-bar");
}

function renderNotFoundView() {
  homeSection.style.display = "none";
  deckViewSection.hidden = true;
  deckViewSection.style.display = "none";
  aboutSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "block";
  mainContent.classList.remove("page__main-content_location_carousel");
  pageElement.classList.add("page_no-mobile-bar");
}

/**
 * Main router function that handles hash changes.
 * Reads the current hash and renders the appropriate view.
 */
function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "home" || hash === "") {
    renderHomeView();
  } else if (hash === "about") {
    renderAboutView();
  } else if (hash.startsWith("deck-view/")) {
    const deckId = hash.slice("deck-view/".length);
    const deck = getDeckByID(deckId);

    if (!deck) {
      renderNotFoundView();
    } else {
      renderDeckView(deck);
    }
  } else if (hash.startsWith("carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (!deck || !deck.cards || deck.cards.length === 0) {
      renderNotFoundView();
    } else {
      renderCarouselView(deck);
    }
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);

decks.forEach(renderDeckEl);

console.log();

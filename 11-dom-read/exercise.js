// 11-dom-read — your work goes in this file.
// See your own page with:  npm run open 11 exercise
// Check your work with:    npm test 11

export function pageHeading() {
  return document.querySelector("h1").textContent;
}

export function productCount() {
  return document.querySelectorAll(".card").length;
}

export function productNames() {
  const headings = document.querySelectorAll(".card h3");
  return Array.from(headings).map((h3) => h3.textContent);
}

export function priceOf(name) {
  const cards = Array.from(document.querySelectorAll(".card"));
  const card = cards.find((c) => c.querySelector("h3").textContent === name);
  if (!card) {
    return null;
  }
  return card.querySelector(".price").textContent;
}

export function soldOutNames() {
  const headings = document.querySelectorAll(".card.sold-out h3");
  return Array.from(headings).map((h3) => h3.textContent);
}
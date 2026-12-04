import { items } from "./items.js";

// Draws an array of items into #list, replacing whatever was there.
export function renderItems(list) {
  const ul = document.querySelector("#list");
  ul.innerHTML = "";

  for (const item of list) {
    const li = document.createElement("li");
    li.classList.add("row");
    li.textContent = `${item.name} - ${item.price} EGP`;
    ul.append(li);
  }
}

// Only the items over 100 EGP.
export function matching() {
  return items.filter((item) => item.price > 100);
}

// Draws everything now, and the filtered list when #apply is clicked.
export function start() {
  renderItems(items);

  document.querySelector("#apply").addEventListener("click", () => {
    renderItems(matching());
  });
}
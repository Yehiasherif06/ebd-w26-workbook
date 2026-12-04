// 13-forms — your work goes in this file.
// See your own page with:  npm run open 13 exercise
// Check your work with:    npm test 13

// The data lives here. The page is only a picture of this array.
const items = [];

export function readForm() {
  const name = document.querySelector("#name").value.trim();
  const price = Number(document.querySelector("#price").value);
  return { name, price };
}

export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

export function renderList(items) {
  const list = document.querySelector("#list");
  list.innerHTML = "";

  for (const item of items) {
    const card = document.createElement("li");
    card.classList.add("card");

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const priceText = document.createElement("p");
    priceText.classList.add("price");
    priceText.textContent = `${item.price} EGP`;

    card.append(heading, priceText);
    list.append(card);
  }
}

export function wireForm() {
  const form = document.querySelector("#product-form");
  const error = document.querySelector("#error");

  form.addEventListener("submit", (event) => {
    // 1. Stop the page reloading.
    event.preventDefault();

    // 2. Read the form.
    const { name, price } = readForm();

    // 3. No name? Say so and stop.
    if (!name) {
      error.textContent = "Give the product a name.";
      return;
    }

    // 4. No price, or not more than 0? Say so and stop.
    if (!(price > 0)) {
      error.textContent = "Give the product a price.";
      return;
    }

    // 5. All good: clear the error, save, redraw, empty the form.
    error.textContent = "";
    items.push({ name, price });
    renderList(items);
    clearForm();
  });
}
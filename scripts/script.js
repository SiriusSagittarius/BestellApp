let allFoods = [];
let basket = [];

async function loadFoodData() {
  const resp = await fetch("./foodlist.json");
  const data = await resp.json();
  allFoods = data.foodlist;
  renderFoodList(allFoods);
}

function renderFoodList(list) {
  const content = document.getElementById("content");
  content.innerHTML = list
    .map((category, i) => getCategoryTemplate(category, i))
    .join("");
}

function toggleCategory(index) {
  const cat = document.getElementById(`cat-${index}`);
  cat.classList.toggle("open");
}
function updateBasket() {
  renderBasket();
  let totalAmount = basket.reduce((sum, item) => sum + item.amount, 0);

  const mobileCount = document.getElementById("mobile-basket-count");
  const mobileBtn = document.getElementById("mobile-basket-btn"); // Den Button selektieren

  if (mobileCount) mobileCount.innerText = totalAmount;

  // Logik: Anzeigen, wenn Produkte vorhanden sind
  if (mobileBtn) {
    if (basket.length > 0) {
      mobileBtn.style.display = "flex"; // Oder "block", je nach Design
    } else {
      mobileBtn.style.display = "none";
    }
  }
}
function addToBasket(id) {
  // Helferfunktion um das Gericht in der verschachtelten Liste zu finden
  let item = null;
  for (let cat of allFoods) {
    let found = cat.items.find((i) => i.id === id);
    if (found) {
      item = found;
      break;
    }
  }

  let basketItem = basket.find((i) => i.id === id);
  if (basketItem) {
    basketItem.amount++;
  } else {
    basket.push({ ...item, amount: 1 });
  }
  updateBasket();
}

function renderBasket() {
  let basketContainer = document.getElementById("basket-items");
  basketContainer.innerHTML = "";
  basket.forEach((item, index) => {
    basketContainer.innerHTML += getBasketItemTemplate(item, index);
  });
  renderBasketTotals();
}

function changeAmount(index, delta) {
  basket[index].amount += delta;
  if (basket[index].amount <= 0) {
    basket.splice(index, 1);
  }
  updateBasket();
}

function renderBasketTotals() {
  let total = basket.reduce((sum, item) => sum + item.price * item.amount, 0);
  document.getElementById("basket-totals").innerHTML =
    getBasketTotalTemplate(total);
}

function placeOrder() {
  if (basket.length === 0) return;

  const basketItems = document.getElementById("basket-items");
  const basketTotals = document.getElementById("basket-totals");

  basket = [];
  updateBasket();

  basketItems.innerHTML = `
    <div class="order-success">
      <h3>Vielen Dank!</h3>
      <p>Deine Testbestellung wurde erfolgreich simuliert.</p>
    </div>
  `;
  basketTotals.innerHTML = "";
}
function getIcon(category) {
  if (category.includes("Burger")) return "./img/main/burger.png";
  if (category.includes("Pizza")) return "./img/main/pizza.png";
  if (category.includes("Salat")) return "./img/main/salat.png";
  return "";
}
function toggleBasket() {
  document.getElementById("basket").classList.toggle("show");
}
function toggleCategoryView() {
  window.scrollTo({ top: 500, behavior: "smooth" });
}

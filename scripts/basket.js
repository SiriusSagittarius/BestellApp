function toggleBasket() {
  const basketElement = document.getElementById("basket");
  basketElement.classList.toggle("show");

  const body = document.body;
  if (basketElement.classList.contains("show")) {
    body.style.overflow = "hidden";
  } else {
    body.style.overflow = "auto";
  }
}

function addToBasket(id) {
  let item = findFoodById(id);
  let basketItem = basket.find((i) => i.id === id);
  if (basketItem) {
    basketItem.amount++;
  } else {
    basket.push({ ...item, amount: 1 });
  }
  updateBasket();
}

function updateBasket() {
  renderBasket();
  renderBasketTotals();

  const count = basket.reduce((sum, item) => sum + item.amount, 0);
  const mobileCount = document.getElementById("mobile-basket-count");
  if (mobileCount) mobileCount.innerText = count;

  updateMobileButtonVisibility();
}



function renderBasket() {
  const container = document.getElementById("basket-items");
  container.innerHTML = "";
  basket.forEach((item, index) => {
    container.innerHTML += getBasketItemTemplate(item, index);
  });
}

function renderBasketTotals() {
  const total = basket.reduce((s, i) => s + i.price * i.amount, 0);
  const totalsContainer = document.getElementById("basket-totals");
  if (totalsContainer) {
    totalsContainer.innerHTML = getBasketTotalTemplate(total);
  }
}
function selectItem(index) {
  if (activeIndex === index) {
    activeIndex = null;
  } else {
    activeIndex = index;
  }
  updateBasket();
}
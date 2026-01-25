let allFoods = [];
let basket = [];
let activeIndex = null;

async function loadFoodData() {
  try {
    const resp = await fetch("./foodlist.json");
    const data = await resp.json();
    allFoods = data.foodlist;
    renderFoodList(allFoods);
  } catch (error) {
    console.error("Fehler beim Laden der Daten:", error);
  }
}

function getIcon(categoryName) {
  if (categoryName.includes("Burger")) {
    return "./img/main/burger.png";
  }
  if (categoryName.includes("Pizza")) {
    return "./img/main/pizza.png";
  }
  if (categoryName.includes("Salat")) {
    return "./img/main/salat.png";
  }
  return "";
}

function renderFoodList(list) {
  const openMenu = document.getElementById("menu.open");
  openMenu.innerHTML = list
    .map((category, i) => getCategoryTemplate(category, i))
    .join("");
}

function findFoodById(id) {
  for (let cat of allFoods) {
    let found = cat.items.find((i) => i.id === id);
    if (found) return found;
  }
}

function changeFood(change) {
  if (activeIndex === null || !basket[activeIndex]) {
    alert("Bitte wähle zuerst ein Gericht im Warenkorb aus!");
    return;
  }

  basket[activeIndex].amount += change;

  if (basket[activeIndex].amount <= 0) {
    basket.splice(activeIndex, 1);
    activeIndex = null;
  }
  updateBasket();
}

function placeOrder() {
  if (basket.length === 0) return;
  alert("Vielen Dank für deine Bestellung!");
  basket = [];
  activeIndex = null;
  updateBasket();
  toggleBasket();
}

function toggleAdminMenu() {
  const overlay = document.getElementById("admin-overlay");
  if (overlay.style.display === "none" || overlay.style.display === "") {
    overlay.style.display = "flex";
  } else {
    overlay.style.display = "none";
    location.reload();
  }
}

function toggleCategoryView() {
  const closeList = document.getElementById("menu.close");
  const openList = document.getElementById("menu.open");

  if (closeList.style.display === "none" || closeList.style.display === "") {
    closeList.style.display = "flex";
    openList.style.display = "none";
    closeList.innerHTML = `
            <img src="./img/main/burger.png" alt="Burger Icon">
            <h2>Burger</h2>
        `;
  } else {
    closeList.style.display = "none";
    openList.style.display = "block";
  }
}

function toggleMenu() {
  let closeButton = document.querySelector(".menu-close");
  let openButton = document.querySelector(".menu-open");

  closeButton.classList.toggle("d-none");
  openButton.classList.toggle("d-none");
}

function updateMobileButtonVisibility() {
  const btn = document.getElementById("mobile-basket-btn");
  if (btn) {
    if (basket.length > 0) {
      btn.style.display = "flex";
    } else {
      btn.style.display = "none";
    }
  }
}

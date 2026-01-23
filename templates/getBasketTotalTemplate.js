function getEmptyBasketHTML() {
  return `
        <div class="empty-basket">
            <img src="img/nav/cart.png" alt="Warenkorb">
            <p>Dein Warenkorb ist noch leer.</p>
            <button onclick="toggleBasket()" class="close-btn-mobile">Zurück zur Speisekarte</button>
        </div>`;
}

function getBasketHeaderHTML() {
  return `
        <div class="basket-header">
            <h2>Dein Warenkorb</h2>
            <span onclick="toggleBasket()" class="close-x">✕</span>
        </div>`;
}

function getBasketTotalTemplate(totalPrice) {
  if (isBasketEmpty()) return getEmptyBasketHTML();

  const tax = totalPrice * 0.07;
  const header = getBasketHeaderHTML();
  const subtotals = getBasketSubtotalsHTML(totalPrice, tax);
  const grandTotal = getBasketGrandTotalHTML(totalPrice);
  const controls = getBasketControlsHTML();

  return `${header} <div class="basket-content">${subtotals} ${grandTotal} ${controls}</div>`;
}

function getBasketControlsHTML() {
  return `
        <div class="basket-controls">
            <div class="edit-buttons">
                <button onclick="changeActiveQty(-1)" class="control-btn minus">-</button>
                <button onclick="changeActiveQty(1)" class="control-btn plus">+</button>
            </div>
            <button onclick="placeOrder()" class="order-btn">Bestellen</button>
        </div>`;
}



function isBasketEmpty() {
  return basket.length === 0;
}

function getBasketSubtotalsHTML(totalPrice, tax) {
  return `
        <div class="basket-totals">
            <div class="total-row">
                <span>Zwischensumme</span>
                <span>${totalPrice.toFixed(2).replace(".", ",")}€</span>
            </div>
            <div class="total-row tax-note">
                <span>Enthaltene MwSt. (7%)</span>
                <span>${tax.toFixed(2).replace(".", ",")}€</span>
            </div>
        </div>`;
}

function getBasketGrandTotalHTML(totalPrice) {
  return `
        <div class="total-row grand-total">
            <span>Gesamt</span>
            <span>${totalPrice.toFixed(2).replace(".", ",")}€</span>
        </div>`;
}

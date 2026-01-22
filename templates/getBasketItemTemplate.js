function getBasketItemTemplate(item, index) {
    return `
        <div class="basket-item">
            <span>${item.name}</span>
            <div class="basket-controls">
                <button onclick="changeAmount(${index}, -1)">-</button>
                <span>${item.amount}x</span>
                <button onclick="changeAmount(${index}, 1)">+</button>
                <span>${(item.price * item.amount).toFixed(2)} €</span>
            </div>
        </div>
    `;
}
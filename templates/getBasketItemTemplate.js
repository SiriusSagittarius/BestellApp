function getBasketItemTemplate(item, index) {
    const isActive = index === activeIndex ? 'active-item' : '';
    
    return `
        <div class="basket-item ${isActive}" onclick="selectItem(${index})">
            <div class="basket-item-left">
                <span class="basket-item-qty">${item.amount}x</span>
                <span class="basket-item-name">${item.name}</span>
            </div>
            <div class="basket-item-price">
                ${(item.price * item.amount).toFixed(2).replace('.', ',')}€
            </div>
        </div>
    `;
}
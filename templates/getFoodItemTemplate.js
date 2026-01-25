function getFoodItemTemplate(dish, index) {
    return `
        <div class="food-card">
            <div class="img-wrapper">
                <img src="${dish.image}" alt="${dish.name}" class="food-image">
            </div>
            
            <div class="food-info-center">
                <div class="food-card-header">
                    <h3>${dish.name}</h3>
                    <span class="price">${dish.price.toFixed(2).replace('.', ',')}€</span>
                </div>
                <p class="food-description">${dish.description}</p>
                <button class="add-btn" onclick="addToBasket(${dish.id})">Hinzufügen</button>
            </div>
        </div>
    `;
}
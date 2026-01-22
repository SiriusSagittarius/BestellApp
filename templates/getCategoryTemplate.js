function getCategoryTemplate(category, index) {
  const icon = getIcon(category.category);
  const items = category.items
    .map((item) => getFoodItemTemplate(item, index))
    .join("");

  return `
    <div class="category-container open" id="cat-${index}">
      <div class="category-header-wrapper">
        <h2 class="category-header">
          <img src="${icon}" class="category-icon">
          <span>${category.category}</span>
        </h2>
      </div>
      <section class="food-section">
        <div class="food-items-wrapper">${items}</div>
      </section>
    </div>`;
}

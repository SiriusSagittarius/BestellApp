function getBasketTotalTemplate(total) {
    if (total === 0) return '<p>Dein Warenkorb ist leer.</p>';
    return `
        <div class="total-section">
            <hr>
            <p><strong>Gesamtsumme: ${total.toFixed(2).replace('.', ',')} €</strong></p>
            <button class="order-btn" onclick="placeOrder()">Bestellen</button>
        </div>
    `;
}
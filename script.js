let cart = []; // Array global para almacenar los items del carrito

/** 🛒 Funciones del Carrito **/

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

function addToCart(name, price) {
    // Genera un ID temporal único para el prototipo
    cart.push({ id: Date.now(), name: name, price: price });
    updateCartDisplay();
    alert(`"${name}" añadido al carrito.`);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

function updateCartDisplay() {
    const itemsContainer = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');
    const countElement = document.getElementById('cart-count');
    let total = 0;

    itemsContainer.innerHTML = ''; // Limpiar la lista

    if (cart.length === 0) {
         itemsContainer.innerHTML = '<p style="text-align: center; color: #7f8c8d;">El carrito está vacío.</p>';
    } else {
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            total += item.price;
            itemDiv.innerHTML = `
                <span class="cart-item-name">${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
                <span class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</span>
            `;
            itemsContainer.appendChild(itemDiv);
        });
    }

    totalElement.textContent = '$' + total.toFixed(2);
    countElement.textContent = cart.length;
}

/** 🔔 Función de Checkout Simulado **/

function simulateCheckout() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Añade productos para simular la compra.");
        return;
    }

    // 1. Mostrar la notificación de éxito
    const notification = document.getElementById('notification');
    notification.classList.add('show');

    // 2. Limpiar el carrito
    cart = [];
    updateCartDisplay();
    
    // 3. Ocultar el carrito
    toggleCart();

    // 4. Ocultar la notificación después de 4 segundos
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

/** 팝 Funciones de Pop-up (Login/Admin) **/

function showLoginPopup() {
    document.getElementById('login-popup').style.display = 'flex';
}

function showAdminPopup() {
    document.getElementById('admin-popup').style.display = 'flex';
}

function closePopup() {
    document.getElementById('login-popup').style.display = 'none';
    document.getElementById('admin-popup').style.display = 'none';
}
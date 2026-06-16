let cart = JSON.parse(localStorage.getItem('env_cart')) || [];

document.addEventListener("DOMContentLoaded", function() {
    updateCartCountUI();
    if (document.getElementById('cart-items-list')) {
        renderCartUI();
    }
});

function updateCartCountUI() {
    const counts = cart.reduce((acc, item) => acc + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = counts;
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }
    localStorage.setItem('env_cart', JSON.stringify(cart));
    updateCartCountUI();
    alert(name + " successfully added to your cart.");
}

function renderCartUI() {
    const container = document.getElementById('cart-items-list');
    const subtotalEl = document.getElementById('subtotal-val');
    const totalEl = document.getElementById('total-val');
    
    if (cart.length === 0) {
        container.innerHTML = '<p style="color: #7d776f;">Your cart is empty.</p>';
        subtotalEl.innerText = "$0";
        totalEl.innerText = "$0";
        return;
    }
    
    let html = "";
    let subtotal = 0;
    
    cart.forEach(item => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        html += `
            <div class="cart-item-row">
                <div>
                    <h4 style="font-size:15px; font-weight:600;">${item.name}</h4>
                    <small style="color:#7d776f;">Qty: ${item.quantity}</small>
                </div>
                <div style="font-weight:bold;">$${itemTotal}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    subtotalEl.innerText = "$" + subtotal;
    totalEl.innerText = "$" + subtotal;
}

function clearCart() {
    cart = [];
    localStorage.setItem('env_cart', JSON.stringify(cart));
    updateCartCountUI();
    if (document.getElementById('cart-items-list')) renderCartUI();
}

function validateCheckoutForm(event) {
    event.preventDefault();
    
    const errorBox = document.getElementById('error-message-box');
    errorBox.style.display = 'none';
    errorBox.innerText = "";
    
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('emailAddr').value.trim();
    const phone = document.getElementById('phoneNum').value.trim();
    const address = document.getElementById('address').value.trim();
    const payMethod = document.getElementById('payMethod').value;
    const shippingRadio = document.querySelector('input[name="shippingMethod"]:checked');
    const termsCheck = document.getElementById('termsAgreement').checked;
    
    let errorMessages = [];
    
    if (!fullName || !email || !phone || !address) {
        errorMessages.push("- Full Name, Email, Phone, and Address cannot be empty.");
    }
    if (fullName && fullName.length < 3) {
        errorMessages.push("- Full Name must be at least 3 characters long.");
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
        errorMessages.push("- Invalid Email format.");
    }
    if (payMethod === "") {
        errorMessages.push("- Please select a Payment Method.");
    }
    if (!shippingRadio) {
        errorMessages.push("- Please select a Shipping Method.");
    }
    if (!termsCheck) {
        errorMessages.push("- You must agree to the eNVision craftsmanship policy.");
    }
    
    if (errorMessages.length > 0) {
        errorBox.innerText = errorMessages.join("\n");
        errorBox.style.display = 'block';
        window.scrollTo(0, 0);
        return false;
    }
    
    if (cart.length === 0) {
        alert("Your cart is empty! Please add items from the collection.");
        return false;
    }
    
    document.getElementById('orderSuccessModal').style.display = 'flex';
}

function finalizeOrder() {
    clearCart();
    window.location.href = "index.html";
}

// Modal Controllers untuk semua halaman
function openModal(modalId) { document.getElementById(modalId).style.display = 'flex'; }
function closeModal(modalId) { document.getElementById(modalId).style.display = 'none'; }
function switchModal(closeId, openId) { closeModal(closeId); openModal(openId); }

function handleAuth(event, modalId) {
    event.preventDefault();
    closeModal(modalId);
    openModal('authSuccessModal');
}
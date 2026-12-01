let cart = [];

// DOM Elements
const itemNameInput = document.getElementById("item");
const quantityInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");
const customerNameInput = document.getElementById("name");
const paymentMethodInput = document.getElementById("payment");
const contactNumberInput = document.getElementById("phno");

const addCartBtn = document.getElementById("add-cart-btn");
const generateBtn = document.getElementById("generate-btn");
const viewCartBtn = document.getElementById("view-cart-btn");
const decreaseBtn = document.getElementById("decrease-btn");
const increaseBtn = document.getElementById("increase-btn");

const cartSection = document.getElementById("cart");
const receiptSection = document.getElementById("receipt-section");
const cartItemsContainer = document.getElementById("cart-items-container");

// Quantity Plus/Minus Controls in Form
if (decreaseBtn && quantityInput) {
    decreaseBtn.addEventListener("click", () => {
        let val = parseInt(quantityInput.value) || 1;
        if (val > 1) quantityInput.value = val - 1;
    });
}
if (increaseBtn && quantityInput) {
    increaseBtn.addEventListener("click", () => {
        let val = parseInt(quantityInput.value) || 0;
        quantityInput.value = val + 1;
    });
}

// Render Modern Cart Cards
function renderCartCards() {
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align: center; color: #777; margin-top: 40px;">Your cart is empty</p>`;
        return;
    }

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        cartItemsContainer.innerHTML += `
            <div class="cart-item-card">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="item-price">₹${itemTotal.toFixed(2)} <span style="font-size: 0.8em; color: #777; font-weight: normal;">(₹${item.price} each)</span></p>
                </div>
                <div class="qty-pill">
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                </div>
            </div>
        `;
    });
}

// Global function to adjust quantity or remove item if it drops to 0
window.updateQuantity = function(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    renderCartCards();
};

// 1. Add Item to Cart (with Duplicate Check)
if (addCartBtn) {
    addCartBtn.addEventListener("click", () => {
        let name = itemNameInput.value.trim();
        let qty = parseInt(quantityInput.value) || 1;
        let price = parseFloat(priceInput.value);

        if (!name || isNaN(qty) || isNaN(price) || qty <= 0 || price < 0) {
            alert("Please enter a valid item name, quantity, and price.");
            return;
        }

        let existingItem = cart.find(item => item.name.toLowerCase() === name.toLowerCase());

        if (existingItem) {
            existingItem.quantity += qty;
            existingItem.price = price; 
            alert(`Updated quantity for ${existingItem.name}!`);
        } else {
            cart.push({ name: name, quantity: qty, price: price });
            alert("Item successfully added to cart!");
        }

        itemNameInput.value = "";
        quantityInput.value = "1";
        priceInput.value = "";
        itemNameInput.focus();

        if (receiptSection) receiptSection.style.display = "none";
        if (cartSection) cartSection.style.display = "flex";

        renderCartCards();
    });
}

// 2. View Cart Button
if (viewCartBtn) {
    viewCartBtn.addEventListener("click", () => {
        if (receiptSection) receiptSection.style.display = "none";
        if (cartSection) cartSection.style.display = "flex";
        renderCartCards();
    });
}

// 3. Generate Bill Button
if (generateBtn) {
    generateBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty! Please add at least one item before generating a bill.");
            return;
        }

        let customerName = customerNameInput.value.trim() || "Walk-in Customer";
        let paymentMethod = paymentMethodInput.value.trim() || "Cash";
        let contactNumber = contactNumberInput.value.trim() || "N/A";
        let currentDate = new Date().toLocaleDateString();
        let totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        let itemsHtml = "";
        cart.forEach(item => {
            let itemTotal = item.price * item.quantity;
            itemsHtml += `
                <div style="display: flex; justify-content: space-between; width: 100%; font-size: 0.9em; margin: 4px 0;">
                    <span style="flex: 2; text-align: left;">${item.name} (x${item.quantity})</span>
                    <span style="flex: 1; text-align: right;">₹${itemTotal.toFixed(2)}</span>
                </div>
            `;
        });

        // Hide Cart, Show Receipt
        if (cartSection) cartSection.style.display = "none";
        if (receiptSection) {
            receiptSection.style.display = "flex";
            receiptSection.innerHTML = `
                <div class="print-bill" >
                <div class="bill-receipt-content" style="padding: 20px; font-family: 'Courier New', Courier, monospace; width: 85%; background: white; box-shadow: 0 4px 10px rgba(0,0,0,0.1); border-radius: 4px; margin: 20px auto;">
                    <div style="text-align: center; border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; width: 100%;">
                        <h1 style="font-size: 1.8em; margin: 0;">MI STORE</h1>
                        <p style="margin: 2px 0;">Muzaffarnagar, India</p>
                        <p style="margin: 2px 0;">Telp. 9876543210</p>
                    </div>
                    
                    <div style="border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; width: 100%;">
                        <h2 style="font-size: 1.2em; text-align: center; margin: 5px 0;">CASH RECEIPT</h2>
                        <p style="margin: 3px 0; font-size: 0.9em;"><strong>Date:</strong> ${currentDate}</p>
                        <p style="margin: 3px 0; font-size: 0.9em;"><strong>Customer:</strong> ${customerName}</p>
                        <p style="margin: 3px 0; font-size: 0.9em;"><strong>Contact:</strong> ${contactNumber}</p>
                        <p style="margin: 3px 0; font-size: 0.9em;"><strong>Payment:</strong> ${paymentMethod}</p>
                    </div>

                    <div style="border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; width: 100%;">
                        <div style="display: flex; justify-content: space-between; width: 100%; font-weight: bold; font-size: 0.95em; margin-bottom: 5px;">
                            <span style="text-align: left;">Description</span>
                            <span style="text-align: right;">Price</span>
                        </div>
                        ${itemsHtml}
                    </div>

                    <div style="border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; width: 100%;">
                        <div style="display: flex; justify-content: space-between; width: 100%; font-size: 1.1em; font-weight: bold;">
                            <span>Total</span>
                            <span>₹${totalAmount.toFixed(2)}</span>
                        </div>
                    </div>

                    <div style="text-align: center; font-size: 0.9em; margin-top: 10px; width: 100%;">
                        <p style="margin: 5px 0;">THANK YOU FOR SHOPPING!</p>
                    </div>
                </div>
            `;
        }
    });
}

// Initial load setup
document.addEventListener("DOMContentLoaded", () => {
    if (receiptSection) receiptSection.style.display = "none";
    if (cartSection) cartSection.style.display = "flex";
    renderCartCards();
});
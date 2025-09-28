let myDishes = [
    { name: "Bratkartoffeln", price: 5.50, description: "Knusprig gebratene Kartoffeln mit Zwiebeln und Kräutern." },
    { name: "Spaghetti Carbonara", price: 8.90, description: "Pasta mit Speck, Ei, Parmesan und cremiger Sauce." },
    { name: "Hähnchen-Curry", price: 9.50, description: "Zartes Hähnchenfleisch in würziger Currysauce mit Reis." },
    { name: "Gemischter Salat", price: 6.20, description: "Frischer Salatmix mit Dressing nach Wahl." },
    { name: "Schnitzel Wiener Art", price: 11.80, description: "Paniertes Schweineschnitzel mit Pommes und Salat." }
];

let cart = [];
const deliveryFee = 5.00; 
const MAX_QUANTITY = 20;

function renderDishes() {
    const list = document.getElementById("dishList");
    list.innerHTML = "";

    myDishes.forEach((dish, index) => {
        const container = document.createElement("div");
        container.className = "dish";
        container.innerHTML = `
            <h2>${dish.name}</h2>
            <p>${dish.description}</p>
            <p class="dish-price">${dish.price.toFixed(2)} €</p>
            <button class="plus-btn" onclick="addToCart(${index})">+</button>
        `;
        list.appendChild(container);
    });
}

function addToCart(index) {
    const dish = myDishes[index];
    const existing = cart.find(item => item.name === dish.name);

    if (existing) {
        if (existing.quantity < MAX_QUANTITY) {
            existing.quantity++;
        } else {
            alert(`Maximal ${MAX_QUANTITY}x ${dish.name} möglich!`);
        }
    } else {
        cart.push({ ...dish, quantity: 1 });
    }

    const cartEl = document.getElementById("cart");
    cartEl.classList.remove("hidden");
    document.body.classList.add("cart-open");
    renderCart();
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    if (cart.length === 0) {
        document.getElementById("cart").classList.add("hidden");
        document.body.classList.remove("cart-open");
    }
    renderCart();
}

function changeQuantity(name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(name);
    } else if (item.quantity > MAX_QUANTITY) {
        item.quantity = MAX_QUANTITY;
        alert(`Maximal ${MAX_QUANTITY}x ${name} möglich!`);
    }
    renderCart();
}

function renderCart() {
    const itemsContainer = document.getElementById("cartItems");
    const totalContainer = document.getElementById("cartTotal");
    itemsContainer.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        itemsContainer.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <div>
                    <button class="basket-button" onclick="changeQuantity('${item.name}', -1)">-</button>
                    <span>(${item.quantity})</span>
                    <button class="basket-button" onclick="changeQuantity('${item.name}', 1)">+</button>
                    <span class="item-total">${(item.price * item.quantity).toFixed(2)} €</span>
                    <button class="basket-button" onclick="removeFromCart('${item.name}')">🗑</button>
                </div>
            </div>
        `;
    });
    const total = subtotal + deliveryFee;
    totalContainer.textContent = ` Gesamt: ${total.toFixed(2)} €`;
    totalContainer.classList.add("cart-total");
}

function saveSideDish() {
    const input = document.getElementById("sideDishInput");
    const value = input.value.trim();

    if (value) {
        let sideDishes = JSON.parse(localStorage.getItem("sideDishes")) || [];
        if (!sideDishes.includes(value)) {
            sideDishes.push(value);
            localStorage.setItem("sideDishes", JSON.stringify(sideDishes));
        }
        renderSideDish();
        input.value = "";
    }
}

function renderSideDish() {
    const sideDishes = JSON.parse(localStorage.getItem("sideDishes")) || [];
    const display = document.getElementById("savedSideDish");

    if (sideDishes.length > 0) {
        display.innerHTML = "Gespeicherte Beilagen:<br>" + sideDishes.map(dish => `${dish} <button class="basket-button" onclick="removeSideDish('${dish}')">🗑</button>`).join("<br>");
    } else {
        display.textContent = "Noch keine Beilagen gespeichert.";
    }
}

function removeSideDish(dish) {
    let sideDishes = JSON.parse(localStorage.getItem("sideDishes")) || [];
    sideDishes = sideDishes.filter(item => item !== dish);
    localStorage.setItem("sideDishes", JSON.stringify(sideDishes));
    renderSideDish();
}

function closeCart() {
    document.getElementById("cart").classList.add("hidden");
    document.body.classList.remove("cart-open");
}

function youcantpayjoke() {
    document.getElementById('joke').innerHTML =
        `Keine Sorge! Diese Seite ist nur eine Übung. Du kannst hier nichts wirklich bestellen 😄`;
}
renderDishes();
renderSideDish();
document.getElementById("saveSideDishBtn").addEventListener("click", saveSideDish);

document.getElementById("menuToggle").addEventListener("click", () => {
    const cart = document.getElementById("cart");
    cart.classList.toggle("hidden");
    document.body.classList.toggle("cart-open", !cart.classList.contains("hidden"));
});


function placeOrder() {
    if (cart.length === 0) {
        document.getElementById('joke').innerHTML = 
            `Der Warenkorb ist leer. Bitte füge Gerichte hinzu!`;
        return;
    }
    cart = [];
    renderCart();
    document.getElementById("cart").classList.add("hidden");
    document.body.classList.remove("cart-open");
    document.getElementById('joke').innerHTML = 
        `Vielen Dank für deine Testbestellung! Der Warenkorb wurde geleert.`;
}
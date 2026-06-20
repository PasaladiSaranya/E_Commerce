const products = [
{
id: 1,
name: "Running Shoes",
price: 999,
image: "shoes.jpg",
desc: "These lightweight running shoes are designed for maximum comfort and performance. Made with breathable mesh material, they keep your feet cool even during long runs. The cushioned sole provides excellent shock absorption, reducing strain on your feet. Ideal for daily wear, jogging, gym workouts, and sports activities.",
rating: 4.5,
features: [
  "Breathable mesh upper for airflow",
  "Soft cushioned insole for comfort",
  "Durable anti-slip rubber sole",
  "Lightweight design for easy movement",
  "Suitable for running, walking, and sports"
]
},

{
id: 2,
name: "Smart Watch",
price: 1499,
image: "watch.jpg",
desc: "Stay connected and track your fitness with this stylish smartwatch. It features heart rate monitoring, step tracking, and sleep analysis to help you stay healthy. With a sleek design and long battery life, it is perfect for both casual and professional use. Get notifications for calls, messages, and apps directly on your wrist.",
rating: 4.2,
features: [
  "Real-time heart rate monitoring",
  "Step counter and calorie tracker",
  "Sleep tracking for better health",
  "Water-resistant design",
  "Long-lasting battery life"
]
},

{
id: 3,
name: "Wireless Headphones",
price: 1999,
image: "headphones.jpg",
desc: "Experience high-quality sound with these wireless noise-cancelling headphones. Designed for music lovers, they deliver deep bass and crystal-clear audio. The comfortable ear cushions make them perfect for long listening sessions. With Bluetooth connectivity and long battery life, enjoy music anytime, anywhere.",
rating: 4.6,
features: [
  "Active noise cancellation technology",
  "Deep bass and clear sound quality",
  "Wireless Bluetooth connectivity",
  "Comfortable over-ear design",
  "Up to 20 hours battery life"
]
},

{
id: 4,
name: "College Backpack",
price: 799,
image: "bag.jpg",
desc: "This stylish and spacious backpack is perfect for college students and travelers. It features multiple compartments for books, laptop, and accessories. Made from durable and water-resistant material, it keeps your belongings safe in all conditions. Comfortable shoulder straps make it easy to carry all day.",
rating: 4.3,
features: [
  "Large storage capacity",
  "Dedicated laptop compartment",
  "Water-resistant material",
  "Lightweight and durable",
  "Comfortable padded shoulder straps"
]
}
];

/* LOAD PRODUCTS */
const productDiv = document.getElementById("products");
if (productDiv) {
  products.forEach(p => {
    productDiv.innerHTML += `
      <div class="card">
        <img src="${p.image}" onclick="viewProduct(${p.id})">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

/* VIEW PRODUCT */
function viewProduct(id) {
  const product = products.find(p => p.id === id);
  localStorage.setItem("product", JSON.stringify(product));
  window.location.href = "product.html";
}

/* LOAD PRODUCT DETAILS */
const detailsDiv = document.getElementById("details");
if (detailsDiv) {
  const product = JSON.parse(localStorage.getItem("product"));
  if (product) {
    detailsDiv.innerHTML = `
  <img src="${product.image}">
  <h2>${product.name}</h2>

  <p class="price">₹${product.price}</p>

  <div class="descBox">
    <h3>Product Description</h3>
    <p class="desc">${product.desc}</p>
  </div>

  <div class="featureBox">
    <h3>Features</h3>
    <ul>
      ${product.features.map(f => `<li>${f}</li>`).join("")}
    </ul>
  </div>

  <!-- ✅ QUANTITY BOX -->
  <div class="qtyBox">
    <button onclick="changeQty(-1)">-</button>
    <span id="qty">1</span>
    <button onclick="changeQty(1)">+</button>
  </div>

  <button onclick="addToCartWithQty(${product.id})">Add to Cart</button>
  <button onclick="goBack()">Back</button>
`;
  }
}

function goBack() {
  window.location.href = "index.html";
}

/* ADD TO CART */
function addToCartWithQty(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = products.find(p => p.id === id);

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += currentQty;
  } else {
    cart.push({ ...product, qty: currentQty });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added " + currentQty + " item(s) to cart!");
}

/* LOAD CART */
const cartDiv = document.getElementById("cartItems");

if (cartDiv) {
  displayCart();
}

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartDiv.innerHTML += `
      <div class="card">
        <img src="${item.image}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <div class="qtyBox">
          <button onclick="decreaseQty(${index})">-</button>
          <span>${item.qty}</span>
          <button onclick="increaseQty(${index})">+</button>
        </div>

        <p>Total: ₹${item.price * item.qty}</p>

        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}
  

/* REMOVE ITEM */
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1); // remove selected item

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart(); // refresh UI
}
/* CHECKOUT FUNCTION */
function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Order placed successfully! 🎉");

  localStorage.removeItem("cart"); // clear cart

  window.location.href = "index.html"; // go back to home
}
function increaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].qty += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function decreaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  } else {
    cart.splice(index, 1); // remove if 0
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
let currentQty = 1;

function changeQty(value) {
  currentQty += value;

  if (currentQty < 1) currentQty = 1;

  document.getElementById("qty").innerText = currentQty;
}
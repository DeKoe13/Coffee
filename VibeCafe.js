function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(name, price) {
  let cart = getCart();
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  saveCart(cart);
  alert(`${name} added to cart`);
}

function removeFromCart(name) {
  let cart = getCart().filter(item => item.name !== name);
  saveCart(cart);
  displayCart();
}

function displayCart() {
  const cart = getCart();
  const cartBody = document.getElementById('cart-body');
  const totalDisplay = document.getElementById('cart-total');
  cartBody.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>$${(item.price * item.qty).toFixed(2)}</td>
      <td><button onclick="removeFromCart('${item.name}')">Remove</button></td>
    `;
    cartBody.appendChild(row);
    total += item.price * item.qty;
  });

  totalDisplay.textContent = total.toFixed(2);
}

// If this is meant to be in the JS file, remove <script> tags and fix the arrow function syntax
document.querySelector('.search-btn').addEventListener('click', () => {
  const query = document.querySelector('.search-input').value;
  alert(`You searched for: ${query}`);
});




function showSidebar() {
  const sidebar = document.querySelector('.sidebar');
  sidebar.style.display = 'flex';
}
function hideSidebar() {
  const sidebar = document.querySelector('.sidebar');
  sidebar.style.display = 'none';
}


window.addEventListener("load", () => {
    const popup = document.getElementById("popup");
    const closeBtn = document.getElementById("closePopup");

    // Show popup on load
    popup.style.display = "flex";
    popup.style.opacity = 1;
    popup.style.visibility = "visible";

    // Close popup on button click
    closeBtn.addEventListener("click", () => {
      popup.style.display = "none";
    });
  });


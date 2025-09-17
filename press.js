document.querySelectorAll('.nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.querySelector('.order-btn').addEventListener('click', function () {
  alert('Select your favourite dishes from the Menu!' );
});
// ===== Orders =====
let orders = []; // Each order is { name: "Item", price: 45 }

// ===== DOM Elements =====
const orderList = document.getElementById('order-list');
const totalAmountEl = document.getElementById('total-amount');
const addButtons = document.querySelectorAll('.price-row button');

// ===== Add to Cart =====
addButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    const itemName = card.querySelector('h4').textContent;
    const priceText = card.querySelector('p').textContent;
    const price = parseInt(priceText.replace(/[^\d]/g, ''));

    orders.push({ name: itemName, price });
    alert(`✅ "${itemName}" has been added to your cart!`);
    updateOrderList();
  });
});

// ===== Update Order List =====
function updateOrderList() {
  orderList.innerHTML = "";

  if (orders.length === 0) {
    orderList.innerHTML = "<li>No items added yet.</li>";
    totalAmountEl.innerHTML = "<strong>Total: ₹0</strong>";
    return;
  }

  orders.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${item.name} - ₹${item.price}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener('click', () => {
      orders.splice(index, 1);
      updateOrderList();
    });

    li.appendChild(deleteBtn);
    orderList.appendChild(li);
  });

  const total = orders.reduce((sum, item) => sum + item.price, 0);
  totalAmountEl.innerHTML = `<strong>Total: ₹${total}</strong>`;
}

// ===== Buy Now =====
document.getElementById('buy-now').addEventListener('click', () => {
  if (orders.length === 0) {
    alert("🛒 Your cart is empty!");
    return;
  }

  const total = orders.reduce((sum, item) => sum + item.price, 0);
  const itemList = orders.map(item => `- ${item.name} ₹${item.price}`).join('\n');
  alert(`🛍️ You have ordered:\n${itemList}\n\nTotal: ₹${total}\n\nThank you for your purchase!`);
  orders = [];
  updateOrderList();
});

// ===== Clear Orders =====
document.getElementById('clear-orders').addEventListener('click', () => {
  if (orders.length === 0) {
    alert("❌ Your order list is already empty.");
    return;
  }

  if (confirm("Are you sure you want to clear your cart?")) {
    orders = [];
    updateOrderList();
  }
});

// ===== UPI Payment Buttons =====
const upiButtons = document.querySelectorAll('.upi-btn');
upiButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const method = btn.getAttribute('data-method');

    if (orders.length === 0) {
      alert("⚠️ Please add items to your cart before proceeding to payment.");
      return;
    }

    const total = orders.reduce((sum, item) => sum + item.price, 0);
    const confirmPay = confirm(`Pay ₹${total} using ${method}?`);

    if (confirmPay) {
      alert(`✅ Payment successful via ${method}!\n🍽️ Your food is on the way!`);
      orders = [];
      updateOrderList();
    }
  });
});

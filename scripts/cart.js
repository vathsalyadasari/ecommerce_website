import { loadCart, getCart, removeFromCart, updateQuantity, getCartCount } from './utils/cart.js';
const cartItemsEl = document.getElementById('cartItems');
const totalEl = document.getElementById('totalAmount');
const cartCountEl = document.getElementById('cartCount');
const checkoutBtn = document.getElementById('checkoutBtn');

function render() {
  const cart = getCart();
  cartItemsEl.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.quantity * item.priceCents;
    const div = document.createElement('div');
    div.className = 'card cart-item';
    div.innerHTML = `
      <div style="flex:1">
        <div style="font-weight:600">${item.name}</div>
        <div class="muted">Price: $${(item.priceCents/100).toFixed(2)}</div>
        <div class="muted">Quantity: <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" class="qty-input" style="width:60px"></div>
      </div>
      <div><button class="btn removeBtn" data-id="${item.id}">Remove</button></div>
    `;
    cartItemsEl.appendChild(div);
  });
  totalEl.innerText = '$' + (total/100).toFixed(2);
  cartCountEl.innerText = getCartCount();
}

cartItemsEl.addEventListener('click', (e)=>{
  if (e.target.classList.contains('removeBtn')) {
    removeFromCart(e.target.dataset.id);
    render();
  }
});

cartItemsEl.addEventListener('change', (e)=>{
  if (e.target.classList.contains('qty-input')) {
    const id = e.target.dataset.id;
    const q = parseInt(e.target.value) || 1;
    updateQuantity(id, q);
    render();
  }
});

checkoutBtn.addEventListener('click', ()=> location.href='checkout.html');

render();

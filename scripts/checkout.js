import { getCart, clearCart, getCartCount } from './utils/cart.js';
const form = document.getElementById('checkoutForm');
const cartCountEl = document.getElementById('cartCount');
cartCountEl.innerText = getCartCount();

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const fullname = document.getElementById('fullname').value.trim();
  const address = document.getElementById('address').value.trim();
  if (!fullname || !address) return alert('Fill address details');
  const order = { id: 'ord-' + Date.now(), date: new Date().toISOString(), items: getCart(), fullname, address };
  const orders = JSON.parse(localStorage.getItem('orders')||'[]');
  orders.unshift(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  clearCart();
  alert('Order placed (demo). Redirecting to Orders page.');
  location.href = 'orders.html';
});

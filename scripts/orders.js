import { getOrders, getCartCount } from './utils/cart.js';
const ordersList = document.getElementById('ordersList');
const cartCountEl = document.getElementById('cartCount');
cartCountEl.innerText = getCartCount();
function render() {
  const orders = getOrders();
  if (!orders.length) { ordersList.innerHTML = '<div class="card">No orders yet.</div>'; return; }
  ordersList.innerHTML = '';
  orders.forEach(o=>{
    const div = document.createElement('div'); div.className='card';
    div.innerHTML = `<div><strong>Order ${o.id}</strong> — ${new Date(o.date).toLocaleString()}</div>
      <div>To: ${o.fullname}</div>
      <div>Address: ${o.address}</div>
      <div style="margin-top:8px">${o.items.map(i=>`<div>${i.name} x ${i.quantity}</div>`).join('')}</div>`;
    ordersList.appendChild(div);
  });
}
render();

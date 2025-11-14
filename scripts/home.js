import { products } from './data/products.js';
import { addToCart, getCartCount } from './utils/cart.js';

const productsEl = document.getElementById('products');
const cartCountEl = document.getElementById('cartCount');
const accountLink = document.getElementById('accountLink');
const search = document.getElementById('search');

function render() {
  productsEl.innerHTML = '';
  const q = search.value.trim().toLowerCase();
  products.filter(p => p.name.toLowerCase().includes(q)).forEach(p => {
    const div = document.createElement('div'); div.className='card product';
    div.innerHTML = `
      <div class="img"><img src="${p.image}" alt="" style="max-height:140px;max-width:100%"></div>
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div style="margin-top:auto;display:flex;gap:8px;align-items:center;justify-content:space-between">
        <strong>$${(p.priceCents/100).toFixed(2)}</strong>
        <button class="btn addBtn" data-id="${p.id}">Add to cart</button>
      </div>
    `;
    productsEl.appendChild(div);
  });
  cartCountEl.innerText = getCartCount();
  const user = JSON.parse(localStorage.getItem('user')||'null');
  accountLink.innerText = user ? user.name : 'Login';
}

search.addEventListener('input', render);
productsEl.addEventListener('click', (e)=>{
  if (e.target.classList.contains('addBtn')) {
    const id = e.target.dataset.id;
    addToCart(id);
    cartCountEl.innerText = getCartCount();
  }
});

render();

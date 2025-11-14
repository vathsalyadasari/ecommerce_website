import products from '../data/products.js';

const STORAGE_KEY = 'cart_v1';

export function getCart() {
  const raw = localStorage.getItem(STORAGE_KEY) || '[]';
  return JSON.parse(raw);
}

export function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function addToCart(productId) {
  const prod = products.products.find(p=>p.id===productId);
  if (!prod) return;
  const cart = getCart();
  const found = cart.find(c=>c.id===productId);
  if (found) found.quantity += 1;
  else cart.push({ id: prod.id, name: prod.name, priceCents: prod.priceCents, quantity: 1 });
  saveCart(cart);
}

export function removeFromCart(productId) {
  const cart = getCart().filter(i=>i.id!==productId);
  saveCart(cart);
}

export function updateQuantity(productId, q) {
  const cart = getCart();
  const it = cart.find(i=>i.id===productId);
  if (it) it.quantity = q;
  saveCart(cart);
}

export function getCartCount() {
  return getCart().reduce((s,i)=>s+i.quantity,0);
}

export function clearCart() {
  saveCart([]);
}

export function getOrders() {
  return JSON.parse(localStorage.getItem('orders')||'[]');
}

// helper for other pages
export function getCartSafe() { return getCart(); }

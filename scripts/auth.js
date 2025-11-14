// Simple client-side auth (demo only) using localStorage
const authForm = document.getElementById('authForm');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin = document.getElementById('switchToLogin');
const nameField = document.getElementById('nameField');
const confirmPassword = document.getElementById('confirmPassword');
const title = document.getElementById('title');
let isSignup = false;

function updateMode() {
  if (isSignup) {
    nameField.style.display = 'block';
    confirmPassword.style.display = 'block';
    switchToLogin.style.display = 'inline';
    switchToSignup.style.display = 'none';
    title.innerText = 'Signup';
  } else {
    nameField.style.display = 'none';
    confirmPassword.style.display = 'none';
    switchToLogin.style.display = 'none';
    switchToSignup.style.display = 'inline';
    title.innerText = 'Login';
  }
}

switchToSignup.addEventListener('click', (e)=>{ e.preventDefault(); isSignup=true; updateMode(); });
switchToLogin.addEventListener('click', (e)=>{ e.preventDefault(); isSignup=false; updateMode(); });

authForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pw = document.getElementById('password').value;
  if (!email || !pw) return alert('Enter email and password');
  if (isSignup) {
    const name = nameField.value.trim();
    const cpw = confirmPassword.value;
    if (!name) return alert('Enter your name');
    if (pw !== cpw) return alert('Passwords do not match');
    localStorage.setItem('user', JSON.stringify({name, email}));
    alert('Signup successful — logged in');
    location.href = 'amazon.html';
  } else {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user && user.email === email) {
      alert('Login successful');
      location.href = 'amazon.html';
    } else {
      alert('No account found. Please signup first.');
    }
  }
});

updateMode();

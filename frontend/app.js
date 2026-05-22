const API = 'http://localhost:5000/api';

  let total = cart.reduce((sum, item) => sum + item.price, 0);

  const response = await fetch(`${API}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token,
    },
    body: JSON.stringify({
      items: cart,
      total,
    }),
  });

  const data = await response.json();

  alert(data.message);

  localStorage.removeItem('cart');

  location.reload();


// Register
async function register() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const response = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json();

  alert(data.message || data.error);

  window.location.href = 'login.html';
}

// Login
async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const response = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (data.token) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.role);

    alert('Login Success');

    window.location.href = 'index.html';
  } else {
    alert(data.message);
  }
}

loadProducts();
showCart();
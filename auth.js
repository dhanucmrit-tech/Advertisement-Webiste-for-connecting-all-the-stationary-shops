// Client-side auth helper for BADSHA shopping
// Provides modal control and communicates with backend `/api/login` and `/api/register`.

function openAuthModal(mode) {
  document.getElementById('authModal').classList.remove('hidden');
  if (mode === 'login') switchAuthMode('login'); else switchAuthMode('register');
}

function closeAuthModal() {
  document.getElementById('authModal').classList.add('hidden');
}

function switchAuthRole(role) {
  // role selects which forms to show (user vs shopkeeper)
  if (role === 'user') {
    document.getElementById('userRoleBtn').style.background = 'rgba(99,102,241,0.3)';
    document.getElementById('shopkeeperRoleBtn').style.background = 'transparent';
    switchAuthMode(currentAuthMode || 'login');
  } else {
    document.getElementById('shopkeeperRoleBtn').style.background = 'rgba(99,102,241,0.3)';
    document.getElementById('userRoleBtn').style.background = 'transparent';
    switchAuthMode(currentAuthMode || 'login');
  }
}

let currentAuthMode = 'login';
function switchAuthMode(mode) {
  currentAuthMode = mode;
  const isLogin = mode === 'login';
  // toggle user forms
  document.getElementById('userLoginForm').style.display = isLogin ? 'block' : 'none';
  document.getElementById('userRegisterForm').style.display = isLogin ? 'none' : 'block';
  // toggle shopkeeper forms
  document.getElementById('shopkeeperLoginForm').style.display = isLogin ? 'none' : 'none';
  document.getElementById('shopkeeperRegisterForm').style.display = 'none';
  document.getElementById('authTitle').textContent = isLogin ? 'Login' : 'Register';
}

async function loginUser(role) {
  try {
    // support both user and shopkeeper by IDs in form
    const username = (role === 'user') ? document.getElementById('userLoginUsername').value : document.getElementById('shopkeeperLoginUsername').value;
    const password = (role === 'user') ? document.getElementById('userLoginPassword').value : document.getElementById('shopkeeperLoginPassword').value;

    const resp = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      alert('Login failed: ' + (err.error || resp.statusText));
      return;
    }

    const data = await resp.json();
    localStorage.setItem('token', data.token);
    closeAuthModal();
    updateAuthArea();
    alert('Logged in as ' + data.user.username);
  } catch (e) {
    console.error(e);
    alert('Login error');
  }
}

async function registerUser(role) {
  try {
    const username = (role === 'user') ? document.getElementById('userRegUsername').value : document.getElementById('shopkeeperRegUsername').value;
    const password = (role === 'user') ? document.getElementById('userRegPassword').value : document.getElementById('shopkeeperRegPassword').value;
    const name = (role === 'user') ? document.getElementById('userRegName').value : document.getElementById('shopkeeperRegName').value;
    const email = (role === 'user') ? document.getElementById('userRegEmail').value : document.getElementById('shopkeeperRegEmail').value;

    const resp = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, name, email, role: role === 'user' ? 'customer' : 'shopkeeper' })
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      alert('Register failed: ' + (err.error || resp.statusText));
      return;
    }

    const data = await resp.json();
    localStorage.setItem('token', data.token);
    closeAuthModal();
    updateAuthArea();
    alert('Registered and logged in as ' + data.user.username);
  } catch (e) {
    console.error(e);
    alert('Registration error');
  }
}

function updateAuthArea() {
  const token = localStorage.getItem('token');
  const authArea = document.getElementById('authArea');
  if (!authArea) return;
  if (token) {
    authArea.innerHTML = `<button class="cta-btn" onclick="logoutUser()" style="padding:0.4rem 0.8rem; font-size:0.9rem;">Logout</button>`;
  } else {
    authArea.innerHTML = `
      <button class="cta-btn" id="loginBtn" onclick="openAuthModal('login')" style="padding:0.4rem 0.8rem; font-size:0.9rem;">Login</button>
      <button class="cta-btn" id="registerBtn" onclick="openAuthModal('register')" style="padding:0.4rem 0.8rem; font-size:0.9rem; margin-left:0.5rem;">Register</button>
    `;
  }
}

function logoutUser() {
  localStorage.removeItem('token');
  updateAuthArea();
  alert('Logged out');
}

// Initialize UI auth area on load
document.addEventListener('DOMContentLoaded', () => {
  updateAuthArea();
});

// ─── AgriHub Auth Module (shared by farmer & consumer login pages) ───

function switchTab(tab) {
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
  document.querySelectorAll('.tab-btn').forEach((b, i) => {
    b.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'register'));
  });
}

function togglePass(id, el) {
  const inp = document.getElementById(id);
  inp.type = inp.type === 'password' ? 'text' : 'password';
  el.textContent = inp.type === 'password' ? '👁️' : '🙈';
}

function showMsg(id, msg, type) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.className = 'auth-msg ' + type;
}

async function postJSON(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  return res.json();
}

// Submit a login request; on success show a message and redirect.
async function submitLogin(url, body, redirectTo) {
  const data = await postJSON(url, body);
  if (data.success) {
    showMsg('loginMsg', '✅ Login successful! Redirecting...', 'success');
    setTimeout(() => window.location.href = redirectTo, 1200);
  } else {
    showMsg('loginMsg', '❌ ' + data.message, 'error');
  }
}

// Submit a registration request; on success show a message then run onSuccess.
async function submitRegister(url, body, onSuccess) {
  const data = await postJSON(url, body);
  if (data.success) {
    showMsg('registerMsg', '✅ Registered successfully! Please login.', 'success');
    setTimeout(onSuccess, 1500);
  } else {
    showMsg('registerMsg', '❌ ' + data.message, 'error');
  }
}

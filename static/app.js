// Utility
function show(id, html) {
  const el = document.getElementById(id);
  el.innerHTML = html;
  el.classList.add('show');
}

function notifyError(err) {
  console.error('AgriHub request failed:', err);
  const msg = (err && err.message) ? err.message : 'Something went wrong. Please try again.';
  alert('⚠️ ' + msg);
}

async function api(url, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  const text = await res.text();
  let data = null;
  if (text) {
    try { data = JSON.parse(text); } catch { data = null; }
  }
  if (!res.ok) {
    const message = (data && data.message) ? data.message : `Request failed (${res.status})`;
    throw new Error(message);
  }
  if (data === null) throw new Error('Server returned an invalid response.');
  return data;
}

// Surface otherwise-silent async failures instead of swallowing them.
window.addEventListener('unhandledrejection', e => notifyError(e.reason));

// ALERTS
async function loadAlerts() {
  const data = await api('/alerts');
  const msgs = data.alerts.map(a => `🔔 ${a.message}`).join('  |  ');
  document.getElementById('alertsBar').textContent = msgs;
}
loadAlerts();

// BEST MARKET
async function getBestMarket() {
  const data = await api('/best-market');
  const cards = data.markets.map(m => `
    <div class="market-card ${m.market === data.best_market.market ? 'best' : ''}">
      <h3>${m.market} ${m.market === data.best_market.market ? '<span class="tag">✅ Best</span>' : ''}</h3>
      <p>Price: ₹${(m.price/100).toFixed(1)}/kg | Distance: ${m.distance}km | Transport: ₹${m.transport_cost}</p>
      <p><strong>Net Profit: ₹${(m.net_profit/100).toFixed(1)}/kg</strong></p>
      <p>Timings: ${m.open} – ${m.close}</p>
    </div>`).join('');
  show('marketResult', cards);
}

// PRICE PREDICTION
async function predictPrice() {
  const crop = document.getElementById('predCrop').value;
  const days = parseInt(document.getElementById('predDays').value);
  if (!days) return alert('Enter number of days');
  const data = await api('/predict-price', 'POST', { crop, days });
  show('predictResult', `
    <p>Crop: <strong>${data.crop}</strong></p>
    <p>Days ahead: <strong>${data.days}</strong></p>
    <p>Predicted Price: <strong>₹${(data.predicted_price/100).toFixed(2)}/kg</strong></p>
  `);
}

// CROP RECOMMENDATION
async function getCropRecommend() {
  const body = {
    N: +document.getElementById('cropN').value,
    P: +document.getElementById('cropP').value,
    K: +document.getElementById('cropK').value,
    ph: +document.getElementById('cropPh').value,
    rainfall: +document.getElementById('cropRain').value
  };
  const data = await api('/crop-recommend', 'POST', body);
  show('cropResult', `
    <p>Recommended Crop: <strong>🌱 ${data.recommended_crop}</strong></p>
    <p>Reason: ${data.reason}</p>
  `);
}

// DISEASE DETECTION
async function detectDisease() {
  const file = document.getElementById('diseaseImg').files[0];
  if (!file) return alert('Please upload a crop image');
  const data = await api('/disease-detect', 'POST', {});
  show('diseaseResult', `
    <p>Disease Detected: <strong>🍂 ${data.disease}</strong> (Confidence: ${data.confidence})</p>
    <p>Remedy: ${data.remedy}</p>
  `);
}

// SCHEMES
async function loadSchemes() {
  const data = await api('/schemes');
  const cards = data.schemes.map(s => `
    <div class="scheme-card">
      <h3>${s.name}</h3>
      <p>${s.benefit}</p>
      <a href="${s.link}" target="_blank">Learn More →</a>
    </div>`).join('');
  show('schemesResult', cards);
}

// YEAR PLANNER
async function getYearPlan() {
  const soil_type = document.getElementById('soilType').value;
  const region = document.getElementById('region').value;
  const data = await api('/year-planner', 'POST', { soil_type, region });
  const rows = Object.entries(data.yearly_plan).map(([period, crops]) =>
    `<tr><td>${period}</td><td>${crops}</td></tr>`).join('');
  show('plannerResult', `
    <p>Soil: ${data.soil_type} | Region: ${data.region}</p>
    <table class="plan-table">
      <tr><th>Season</th><th>Recommended Crops</th></tr>
      ${rows}
    </table>
  `);
}

// EXPENSES
async function addExpense() {
  const item = document.getElementById('expItem').value;
  const amount = +document.getElementById('expAmount').value;
  const date = document.getElementById('expDate').value;
  if (!item || !amount) return alert('Fill item and amount');
  await api('/expenses', 'POST', { item, amount, date });
  loadExpenses();
}

async function loadExpenses() {
  const data = await api('/expenses');
  if (!data.expenses.length) return show('expenseResult', '<p>No expenses yet.</p>');
  const rows = data.expenses.map(e =>
    `<tr><td>${e.date || '-'}</td><td>${e.item}</td><td>₹${e.amount}</td></tr>`).join('');
  show('expenseResult', `
    <table class="plan-table">
      <tr><th>Date</th><th>Item</th><th>Amount</th></tr>
      ${rows}
      <tr><td colspan="2"><strong>Total</strong></td><td><strong>₹${data.total}</strong></td></tr>
    </table>
  `);
}

// VEHICLE BOOKING
async function bookVehicle() {
  const vehicle_type = document.getElementById('vehicleType').value;
  const distance = +document.getElementById('vehicleDist').value;
  if (!distance) return alert('Enter distance');
  const data = await api('/vehicle', 'POST', { vehicle_type, distance });
  show('vehicleResult', `
    <p>Vehicle: <strong>${data.vehicle_type}</strong></p>
    <p>Distance: ${data.distance} km</p>
    <p>Estimated Cost: <strong>₹${data.estimated_cost}</strong></p>
    <p>Status: ✅ ${data.status}</p>
  `);
}

// EXPERTS
async function loadExperts() {
  const data = await api('/experts');
  const cards = data.experts.map(e => `
    <div class="market-card">
      <h3>👨‍🔬 ${e.name}</h3>
      <p>Specialty: ${e.specialty}</p>
      <p>Contact: <a href="mailto:${e.contact}">${e.contact}</a></p>
    </div>`).join('');
  show('expertsResult', cards);
}

// COMMUNITY
async function addPost() {
  const user = document.getElementById('postUser').value || 'Anonymous';
  const message = document.getElementById('postMsg').value;
  if (!message) return alert('Enter a message');
  await api('/community', 'POST', { user, message });
  document.getElementById('postMsg').value = '';
  loadPosts();
}

async function loadPosts() {
  const data = await api('/community');
  const cards = data.posts.map(p => `
    <div class="post-card">
      <div class="post-user">${p.user}</div>
      <div>${p.message}</div>
      <div class="post-likes">👍 ${p.likes} likes</div>
    </div>`).join('');
  show('communityResult', cards);
}

// MAP
let mapInstance = null;
async function loadMap() {
  const data = await api('/map-markets');
  if (!mapInstance) {
    mapInstance = L.map('mapContainer').setView([11.3, 77.8], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(mapInstance);
  }
  data.markets.forEach(m => {
    L.marker([m.lat, m.lng])
      .addTo(mapInstance)
      .bindPopup(`<b>${m.market}</b><br>Price: ₹${(m.price/100).toFixed(1)}/kg`);
  });
}

// CHATBOT
function toggleChat() {
  document.getElementById('chatBox').classList.toggle('open');
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  appendChat(msg, 'user');
  input.value = '';
  const data = await api('/chatbot', 'POST', { message: msg });
  appendChat(data.response, 'bot');
}

function appendChat(text, role) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

// ─── UTILITIES ───
function notifyError(err) {
  console.error('AgriHub request failed:', err);
  const msg = (err && err.message) ? err.message : 'Something went wrong. Please try again.';
  alert('⚠️ ' + msg);
}

async function parseResponse(res) {
  const text = await res.text();
  let data = null;
  if (text) {
    try { data = JSON.parse(text); } catch { data = null; }
  }
  if (!res.ok) {
    const msg = (data && data.message) ? data.message : `Request failed (${res.status})`;
    throw new Error(msg);
  }
  if (data === null) throw new Error('Server returned an invalid response.');
  return data;
}

async function api(url, method='GET', body=null) {
  const opts = { method, headers:{'Content-Type':'application/json'} };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  return parseResponse(res);
}

// Surface otherwise-silent async failures instead of swallowing them.
window.addEventListener('unhandledrejection', e => notifyError(e.reason));

function show(id, html) {
  const el = document.getElementById(id);
  if (el) { el.innerHTML = html; }
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const mc = document.getElementById('mainContent');
  sb.classList.toggle('hidden');
  sb.classList.toggle('open');
  if (mc) mc.classList.toggle('full');
}

function showSection(name) {
  document.querySelectorAll('.section-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const panel = document.getElementById('sec-' + name);
  if (panel) panel.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => {
    if (n.getAttribute('onclick') && n.getAttribute('onclick').includes("'" + name + "'"))
      n.classList.add('active');
  });
  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mainContent').classList.add('full');
  }
}

// ─── LANGUAGE TRANSLATIONS ───
const T = {
  en: { bestMarket:'Best Market', netProfit:'Net Profit', price:'Price', distance:'Distance', transport:'Transport Cost', timings:'Timings', recommended:'Recommended Crop', reason:'Reason', disease:'Disease Detected', remedy:'Remedy', confidence:'Confidence' },
  hi: { bestMarket:'सर्वश्रेष्ठ बाजार', netProfit:'शुद्ध लाभ', price:'मूल्य', distance:'दूरी', transport:'परिवहन लागत', timings:'समय', recommended:'अनुशंसित फसल', reason:'कारण', disease:'रोग पाया गया', remedy:'उपाय', confidence:'विश्वास' },
  ta: { bestMarket:'சிறந்த சந்தை', netProfit:'நிகர லாபம்', price:'விலை', distance:'தூரம்', transport:'போக்குவரத்து செலவு', timings:'நேரம்', recommended:'பரிந்துரைக்கப்பட்ட பயிர்', reason:'காரணம்', disease:'நோய் கண்டறியப்பட்டது', remedy:'தீர்வு', confidence:'நம்பகத்தன்மை' },
  te: { bestMarket:'అత్యుత్తమ మార్కెట్', netProfit:'నికర లాభం', price:'ధర', distance:'దూరం', transport:'రవాణా ఖర్చు', timings:'సమయాలు', recommended:'సిఫార్సు చేయబడిన పంట', reason:'కారణం', disease:'వ్యాధి గుర్తించబడింది', remedy:'నివారణ', confidence:'విశ్వాసం' },
  kn: { bestMarket:'ಅತ್ಯುತ್ತಮ ಮಾರುಕಟ್ಟೆ', netProfit:'ನಿವ್ವಳ ಲಾಭ', price:'ಬೆಲೆ', distance:'ದೂರ', transport:'ಸಾರಿಗೆ ವೆಚ್ಚ', timings:'ಸಮಯ', recommended:'ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆ', reason:'ಕಾರಣ', disease:'ರೋಗ ಪತ್ತೆಯಾಯಿತು', remedy:'ಪರಿಹಾರ', confidence:'ವಿಶ್ವಾಸ' },
  ml: { bestMarket:'മികച്ച മാർക്കറ്റ്', netProfit:'അറ്റ ലാഭം', price:'വില', distance:'ദൂരം', transport:'ഗതാഗത ചെലവ്', timings:'സമയം', recommended:'ശുപാർശ ചെയ്ത വിള', reason:'കാരണം', disease:'രോഗം കണ്ടെത്തി', remedy:'പ്രതിവിധി', confidence:'ആത്മവിശ്വാസം' },
  mr: { bestMarket:'सर्वोत्तम बाजार', netProfit:'निव्वळ नफा', price:'किंमत', distance:'अंतर', transport:'वाहतूक खर्च', timings:'वेळ', recommended:'शिफारस केलेले पीक', reason:'कारण', disease:'रोग आढळला', remedy:'उपाय', confidence:'विश्वास' },
  gu: { bestMarket:'શ્રેષ્ઠ બજાર', netProfit:'ચોખ્ખો નફો', price:'ભાવ', distance:'અંતર', transport:'પરિવહન ખર્ચ', timings:'સમય', recommended:'ભલામણ કરેલ પાક', reason:'કારણ', disease:'રોગ મળ્યો', remedy:'ઉપાય', confidence:'વિશ્વાસ' },
  pa: { bestMarket:'ਸਭ ਤੋਂ ਵਧੀਆ ਮੰਡੀ', netProfit:'ਸ਼ੁੱਧ ਮੁਨਾਫਾ', price:'ਕੀਮਤ', distance:'ਦੂਰੀ', transport:'ਆਵਾਜਾਈ ਖਰਚ', timings:'ਸਮਾਂ', recommended:'ਸਿਫਾਰਸ਼ ਕੀਤੀ ਫਸਲ', reason:'ਕਾਰਨ', disease:'ਬਿਮਾਰੀ ਮਿਲੀ', remedy:'ਉਪਾਅ', confidence:'ਭਰੋਸਾ' },
  bn: { bestMarket:'সেরা বাজার', netProfit:'নিট লাভ', price:'মূল্য', distance:'দূরত্ব', transport:'পরিবহন খরচ', timings:'সময়', recommended:'প্রস্তাবিত ফসল', reason:'কারণ', disease:'রোগ পাওয়া গেছে', remedy:'প্রতিকার', confidence:'আস্থা' },
};

function t(key) {
  const lang = localStorage.getItem('agrihub_lang') || 'en';
  return (T[lang] && T[lang][key]) ? T[lang][key] : (T['en'][key] || key);
}

// ─── ALERTS ───
async function loadAlerts() {
  const data = await api('/alerts');
  const ticker = document.getElementById('alertsTicker');
  if (ticker) ticker.textContent = data.alerts.map(a => '🔔 ' + a.message).join('   |   ');
  const res = document.getElementById('alertsResult');
  if (res) {
    res.innerHTML = data.alerts.map(a => `
      <div class="alert-card alert-${a.type}">
        <strong>${a.type === 'price' ? '💰' : a.type === 'weather' ? '🌧️' : '🐛'} ${a.type.toUpperCase()}</strong>
        <p>${a.message}</p>
      </div>`).join('');
  }
}

// ─── BEST MARKET ───
let allMarkets = [];
async function getBestMarket() {
  const data = await api('/best-market');
  allMarkets = data.markets;
  renderMarkets(allMarkets, data.best_market);
  // Also render in consumer prices section
  const pr = document.getElementById('pricesResult');
  if (pr) renderMarketsTo(pr, allMarkets, data.best_market);
  const sm = document.getElementById('statMarket');
  if (sm) sm.textContent = data.best_market.market;
}

function renderMarkets(markets, best) {
  const el = document.getElementById('marketResult');
  if (el) renderMarketsTo(el, markets, best);
}

function renderMarketsTo(el, markets, best) {
  el.innerHTML = markets.map(m => `
    <div class="market-card ${m.market === best.market ? 'best' : ''}">
      <h3>${m.market} <span class="tag state-tag">${m.state}</span>
        ${m.market === best.market ? '<span class="tag">✅ ' + t('bestMarket') + '</span>' : ''}
      </h3>
      <p>${t('price')}: <strong>₹${(m.price/100).toFixed(1)}/kg</strong> | ${t('distance')}: ${m.distance}km | ${t('transport')}: ₹${m.transport_cost}</p>
      <p><strong>${t('netProfit')}: ₹${(m.net_profit/100).toFixed(1)}/kg</strong></p>
      <p>${t('timings')}: ${m.open} – ${m.close}</p>
    </div>`).join('');
}

function filterMarkets() {
  const q = (document.getElementById('marketSearch')?.value || '').toLowerCase();
  const state = document.getElementById('marketState')?.value || '';
  const filtered = allMarkets.filter(m =>
    (!q || m.market.toLowerCase().includes(q) || m.state.toLowerCase().includes(q)) &&
    (!state || m.state === state)
  );
  const best = filtered.reduce((a, b) => a.net_profit > b.net_profit ? a : b, filtered[0] || {});
  renderMarkets(filtered, best);
}

function filterPrices() {
  const q = (document.getElementById('priceSearch')?.value || '').toLowerCase();
  const state = document.getElementById('priceState')?.value || '';
  const filtered = allMarkets.filter(m =>
    (!q || m.market.toLowerCase().includes(q)) &&
    (!state || m.state === state)
  );
  const best = filtered[0] || {};
  const pr = document.getElementById('pricesResult');
  if (pr) renderMarketsTo(pr, filtered, best);
}

// ─── PRICE PREDICTION ───
async function predictPrice() {
  const crop = document.getElementById('predCrop').value;
  const days = parseInt(document.getElementById('predDays').value);
  if (!days) return alert('Enter number of days');
  const data = await api('/predict-price', 'POST', { crop, days });
  show('predictResult', `
    <div class="market-card">
      <h3>📈 ${data.crop} – ${data.days} days ahead</h3>
      <p>Predicted Price: <strong style="font-size:1.2rem;color:#2e7d32;">₹${(data.predicted_price/100).toFixed(2)}/kg</strong></p>
      <p style="font-size:0.8rem;color:#888;margin-top:0.3rem;">Based on historical trend analysis</p>
    </div>`);
}

// ─── SOIL IMAGE CROP RECOMMENDATION ───
function previewSoil(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      document.getElementById('soilImgPreview').src = e.target.result;
      document.getElementById('soilPreview').style.display = 'block';
    };
    reader.readAsDataURL(input.files[0]);
  }
}

async function analyzeSoilImage() {
  const file = document.getElementById('soilImg').files[0];
  if (!file) return alert('Please upload a soil image first');
  const formData = new FormData();
  formData.append('soil_image', file);
  show('cropResult', '<p style="color:#888;">🔍 Analyzing soil image...</p>');
  const res = await fetch('/crop-recommend-image', { method:'POST', body: formData });
  const data = await parseResponse(res);
  show('cropResult', `
    <div class="market-card best">
      <h3>🌱 ${t('recommended')}: <strong>${data.recommended_crop}</strong></h3>
      <p>${t('reason')}: ${data.reason}</p>
      <p>Soil Type Detected: <strong>${data.soil_type}</strong></p>
      <p>Soil Color: <strong>${data.soil_color}</strong></p>
      <p style="margin-top:0.5rem;"><strong>Also suitable:</strong> ${data.alternatives.join(', ')}</p>
      <p style="margin-top:0.5rem;font-size:0.82rem;color:#888;">💡 Tip: ${data.tip}</p>
    </div>`);
}

// ─── DISEASE DETECTION ───
function previewDisease(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      document.getElementById('diseaseImgPreview').src = e.target.result;
      document.getElementById('diseasePreview').style.display = 'block';
    };
    reader.readAsDataURL(input.files[0]);
  }
}

async function detectDisease() {
  const file = document.getElementById('diseaseImg').files[0];
  if (!file) return alert('Please upload a crop image');
  show('diseaseResult', '<p style="color:#888;">🔍 Analyzing image...</p>');
  const res = await fetch('/disease-detect', { method:'POST', body: new FormData() });
  const data = await parseResponse(res);
  show('diseaseResult', `
    <div class="market-card ${data.disease !== 'Healthy' ? '' : 'best'}">
      <h3>🍂 ${t('disease')}: <strong>${data.disease}</strong> (${t('confidence')}: ${data.confidence})</h3>
      <p>${t('remedy')}: ${data.remedy}</p>
    </div>`);
}

// ─── SCHEMES ───
async function loadSchemes() {
  const data = await api('/schemes');
  const html = data.schemes.map(s => `
    <div class="scheme-card">
      <h3>${s.name}</h3>
      <p>${s.benefit}</p>
      <a href="${s.link}" target="_blank">Learn More →</a>
    </div>`).join('');
  show('schemesResult', html);
}

// ─── YEAR PLANNER ───
async function getYearPlan() {
  const soil_type = document.getElementById('soilType').value;
  const region = document.getElementById('region').value;
  const data = await api('/year-planner', 'POST', { soil_type, region });
  const rows = Object.entries(data.yearly_plan).map(([p, c]) =>
    `<tr><td>${p}</td><td>${c}</td></tr>`).join('');
  show('plannerResult', `
    <p style="margin-bottom:0.5rem;">Soil: <strong>${data.soil_type}</strong> | Region: <strong>${data.region}</strong></p>
    <table class="plan-table"><tr><th>Season</th><th>Recommended Crops</th></tr>${rows}</table>`);
}

// ─── EXPENSES ───
async function addExpense() {
  const item = document.getElementById('expItem').value;
  const amount = +document.getElementById('expAmount').value;
  const date = document.getElementById('expDate').value;
  if (!item || !amount) return alert('Fill item and amount');
  await api('/expenses', 'POST', { item, amount, date });
  document.getElementById('expItem').value = '';
  document.getElementById('expAmount').value = '';
  loadExpenses();
}

async function loadExpenses() {
  const data = await api('/expenses');
  if (!data.expenses.length) return show('expenseResult', '<p style="color:#888;padding:1rem;">No expenses yet.</p>');
  const rows = data.expenses.map(e =>
    `<tr><td>${e.date||'-'}</td><td>${e.item}</td><td>₹${e.amount}</td></tr>`).join('');
  show('expenseResult', `
    <table class="plan-table">
      <tr><th>Date</th><th>Item</th><th>Amount</th></tr>
      ${rows}
      <tr><td colspan="2"><strong>Total</strong></td><td><strong>₹${data.total}</strong></td></tr>
    </table>`);
}

// ─── VEHICLE ───
async function bookVehicle() {
  const vehicle_type = document.getElementById('vehicleType').value;
  const distance = +document.getElementById('vehicleDist').value;
  if (!distance) return alert('Enter distance');
  const data = await api('/vehicle', 'POST', { vehicle_type, distance });
  show('vehicleResult', `
    <div class="market-card best">
      <h3>🚚 ${data.vehicle_type}</h3>
      <p>Distance: ${data.distance} km | Cost: <strong>₹${data.estimated_cost}</strong></p>
      <p>✅ ${data.status}</p>
    </div>`);
}

// ─── EXPERTS ───
async function loadExperts() {
  const data = await api('/experts');
  show('expertsResult', data.experts.map(e => `
    <div class="market-card">
      <h3>👨🔬 ${e.name}</h3>
      <p>Specialty: ${e.specialty}</p>
      <p>Contact: <a href="mailto:${e.contact}">${e.contact}</a></p>
    </div>`).join(''));
}

// ─── COMMUNITY ───
async function addPost() {
  const message = document.getElementById('postMsg').value;
  if (!message) return alert('Enter a message');
  const user = document.getElementById('userName')?.textContent || 'Farmer';
  await api('/community', 'POST', { user, message });
  document.getElementById('postMsg').value = '';
  loadPosts();
}

async function loadPosts() {
  const data = await api('/community');
  show('communityResult', data.posts.map(p => `
    <div class="post-card">
      <div class="post-user">👤 ${p.user}</div>
      <div class="post-msg">${p.message}</div>
      <div class="post-likes">👍 ${p.likes} likes</div>
    </div>`).join(''));
}

// ─── MAP ───
let mapInstance = null;
async function loadMap() {
  const data = await api('/map-markets');
  if (!mapInstance) {
    mapInstance = L.map('mapContainer').setView([20.5937, 78.9629], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:'© OpenStreetMap'
    }).addTo(mapInstance);
  }
  data.markets.forEach(m => {
    L.marker([m.lat, m.lng])
      .addTo(mapInstance)
      .bindPopup(`<b>${m.market}</b><br>${m.state}<br>₹${(m.price/100).toFixed(1)}/kg`);
  });
}

// ─── MARKETPLACE – USER INPUT ORDER ───
const produceData = {
  Vegetables: [
    {name:'Tomato',icon:'🍅',price:25},
    {name:'Onion',icon:'🧅',price:20},
    {name:'Potato',icon:'🥔',price:18},
    {name:'Brinjal',icon:'🍆',price:22},
    {name:'Chilli',icon:'🌶️',price:60},
    {name:'Carrot',icon:'🥕',price:35},
    {name:'Cabbage',icon:'🥬',price:15},
    {name:'Cauliflower',icon:'🥦',price:30},
    {name:'Spinach',icon:'🌿',price:20},
    {name:'Turmeric',icon:'🟡',price:150},
    {name:'Garlic',icon:'🧄',price:80},
    {name:'Ginger',icon:'🫚',price:70},
  ],
  Fruits: [
    {name:'Tomato',icon:'🍅',price:25},
    {name:'Mango',icon:'🥭',price:80},
    {name:'Banana',icon:'🍌',price:3},
    {name:'Grapes',icon:'🍇',price:90},
    {name:'Watermelon',icon:'🍉',price:12},
    {name:'Papaya',icon:'🍈',price:25},
    {name:'Guava',icon:'🍏',price:40},
    {name:'Pomegranate',icon:'🍎',price:120},
    {name:'Coconut',icon:'🥥',price:30},
    {name:'Pineapple',icon:'🍍',price:45},
  ],
  Grains: [
    {name:'Rice',icon:'🌾',price:55},
    {name:'Wheat',icon:'🌾',price:35},
    {name:'Maize',icon:'🌽',price:28},
    {name:'Bajra',icon:'🌾',price:25},
    {name:'Jowar',icon:'🌾',price:30},
    {name:'Ragi',icon:'🌾',price:45},
  ],
  Pulses: [
    {name:'Lentils (Dal)',icon:'🫘',price:120},
    {name:'Chickpea',icon:'🫘',price:100},
    {name:'Black Gram',icon:'🫘',price:110},
    {name:'Green Gram',icon:'🫘',price:105},
    {name:'Kidney Beans',icon:'🫘',price:130},
  ]
};

let cart = [];

function updateProduceList() {
  const cat = document.getElementById('orderCategory').value;
  const sel = document.getElementById('orderProduce');
  sel.innerHTML = '<option value="">-- Select Item --</option>';
  if (cat && produceData[cat]) {
    produceData[cat].forEach(p => {
      sel.innerHTML += `<option value="${p.name}">${p.icon} ${p.name} – ₹${p.price}/kg</option>`;
    });
  }
}

function addToCart() {
  const cat = document.getElementById('orderCategory').value;
  const name = document.getElementById('orderProduce').value;
  const grams = parseInt(document.getElementById('orderGrams').value);
  const msg = document.getElementById('cartMsg');

  if (!cat) return msg.textContent = '⚠️ Please select a category.';
  if (!name) return msg.textContent = '⚠️ Please select an item.';
  if (!grams || grams < 100) return msg.textContent = '⚠️ Enter at least 100 grams.';

  const item = produceData[cat].find(p => p.name === name);
  const totalPrice = ((item.price / 1000) * grams).toFixed(2);

  const existing = cart.find(c => c.name === name);
  if (existing) {
    existing.grams += grams;
    existing.totalPrice = ((item.price / 1000) * existing.grams).toFixed(2);
  } else {
    cart.push({ name, icon: item.icon, grams, pricePerKg: item.price, totalPrice });
  }

  msg.textContent = `✅ ${name} (${grams}g) added to cart!`;
  document.getElementById('orderGrams').value = '';
  document.getElementById('orderProduce').value = '';
  renderCart();
}

function renderCart() {
  if (!cart.length) {
    document.getElementById('cartSection').style.display = 'none';
    return;
  }
  document.getElementById('cartSection').style.display = 'block';
  let total = 0;
  const rows = cart.map((c, i) => {
    total += parseFloat(c.totalPrice);
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:0.6rem 0;border-bottom:1px solid #eee;">
        <span>${c.icon} <strong>${c.name}</strong></span>
        <span>${c.grams}g</span>
        <span>₹${c.pricePerKg}/kg</span>
        <span><strong>₹${c.totalPrice}</strong></span>
        <button onclick="removeFromCart(${i})" style="background:none;border:none;color:#e53935;cursor:pointer;font-size:1.1rem;">✕</button>
      </div>`;
  }).join('');
  document.getElementById('cartItems').innerHTML = `
    <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#888;padding:0.3rem 0;">
      <span>Item</span><span>Qty</span><span>Rate</span><span>Amount</span><span></span>
    </div>${rows}`;
  document.getElementById('cartTotal').textContent = `🧾 Total: ₹${total.toFixed(2)}`;
}

function removeFromCart(i) {
  cart.splice(i, 1);
  renderCart();
  if (!cart.length) document.getElementById('cartMsg').textContent = '';
}

function clearCart() {
  cart = [];
  renderCart();
  document.getElementById('cartMsg').textContent = '';
  document.getElementById('orderConfirm').style.display = 'none';
}

function placeOrder() {
  if (!cart.length) return;
  const summary = cart.map(c => `${c.icon} ${c.name} – ${c.grams}g`).join(', ');
  const total = cart.reduce((s, c) => s + parseFloat(c.totalPrice), 0).toFixed(2);
  const confirm = document.getElementById('orderConfirm');
  confirm.style.display = 'block';
  confirm.innerHTML = `
    <div style="background:#e8f5e9;border-left:4px solid #2e7d32;border-radius:8px;padding:1rem;">
      <h3 style="color:#1b5e20;margin-bottom:0.5rem;">✅ Order Placed Successfully!</h3>
      <p><strong>Items:</strong> ${summary}</p>
      <p><strong>Total Amount:</strong> ₹${total}</p>
      <p style="font-size:0.85rem;color:#555;margin-top:0.5rem;">📞 A farmer will contact you shortly for delivery.</p>
    </div>`;
  cart = [];
  renderCart();
  document.getElementById('cartMsg').textContent = '';
  // Update orders section
  const ordersEl = document.getElementById('ordersResult');
  if (ordersEl) {
    ordersEl.innerHTML = `
      <div class="market-card best">
        <h3>✅ Recent Order</h3>
        <p>${summary}</p>
        <p><strong>Total: ₹${total}</strong></p>
        <p style="font-size:0.82rem;color:#888;">Status: 🟡 Pending confirmation</p>
      </div>`;
  }
}

function loadMarketplace() { /* no default products needed */ }
function filterProducts() { /* replaced by cart system */ }

// ─── FARMERS LIST (Consumer) ───
async function loadFarmers() {
  const farmers = [
    { name:'Ravi Kumar', location:'Salem, TN', crop:'Tomato, Onion', contact:'9876543210' },
    { name:'Suresh Patil', location:'Nashik, MH', crop:'Onion, Grapes', contact:'9876543211' },
    { name:'Meena Devi', location:'Thanjavur, TN', crop:'Rice, Banana', contact:'9876543212' },
    { name:'Harpal Singh', location:'Ludhiana, PB', crop:'Wheat, Potato', contact:'9876543213' },
    { name:'Venkat Rao', location:'Guntur, AP', crop:'Chilli, Cotton', contact:'9876543214' },
  ];
  show('farmersResult', farmers.map(f => `
    <div class="market-card">
      <h3>👨🌾 ${f.name}</h3>
      <p>📍 ${f.location} | 🌾 ${f.crop}</p>
      <p>📱 <a href="tel:${f.contact}">${f.contact}</a></p>
    </div>`).join(''));
}

// ─── CHATBOT ───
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
  div.className = 'chat-msg ' + role;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

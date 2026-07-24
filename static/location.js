// ─── AgriHub Location Module ───

const LOC_KEY = 'agrihub_location';

function getStoredLocation() {
  try {
    return JSON.parse(localStorage.getItem(LOC_KEY));
  } catch (e) {
    console.warn('Could not parse stored location, clearing it.', e);
    localStorage.removeItem(LOC_KEY);
    return null;
  }
}

function storeLocation(loc) {
  localStorage.setItem(LOC_KEY, JSON.stringify(loc));
  updateLocationDisplay(loc);
}

function updateLocationDisplay(loc) {
  const el = document.getElementById('locationDisplay');
  if (el && loc) el.textContent = `📍 ${loc.city || loc.label || 'Unknown'}`;
}

// GPS detection
function detectLocation() {
  const btn = document.getElementById('detectLocBtn');
  if (btn) btn.textContent = '⏳ Detecting...';
  if (!navigator.geolocation) return fallbackIPLocation();
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      reverseGeocode(lat, lng);
    },
    () => fallbackIPLocation(),
    { timeout: 8000 }
  );
}

// Reverse geocode using OpenStreetMap Nominatim (free, no key)
async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`);
    const data = await res.json();
    const city = data.address?.city || data.address?.town || data.address?.village || data.address?.county || 'Unknown';
    const state = data.address?.state || '';
    const loc = { lat, lng, city, state, label: `${city}, ${state}` };
    storeLocation(loc);
    loadNearbyMarkets(lat, lng);
    if (document.getElementById('detectLocBtn')) document.getElementById('detectLocBtn').textContent = t('detectLocation');
    showLocationToast(`${t('locationSet')}: ${loc.label}`);
  } catch (e) {
    console.warn('Reverse geocoding failed, falling back to IP location.', e);
    fallbackIPLocation();
  }
}

// IP-based fallback
async function fallbackIPLocation() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    const loc = { lat: data.latitude, lng: data.longitude, city: data.city, state: data.region, label: `${data.city}, ${data.region}` };
    storeLocation(loc);
    loadNearbyMarkets(loc.lat, loc.lng);
  } catch (e) {
    console.warn('IP-based location lookup failed, using default location.', e);
    const loc = { city: 'Salem', state: 'Tamil Nadu', label: 'Salem, Tamil Nadu', lat: 11.6643, lng: 78.1460 };
    storeLocation(loc);
  }
  if (document.getElementById('detectLocBtn')) document.getElementById('detectLocBtn').textContent = t('detectLocation');
}

// Manual location change
function openManualLocation() {
  const city = prompt(t('manualLocation') + ':');
  if (!city) return;
  fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json&limit=1`)
    .then(r => r.json())
    .then(data => {
      if (data.length) {
        const d = data[0];
        const loc = { lat: parseFloat(d.lat), lng: parseFloat(d.lon), city: city, state: '', label: city };
        storeLocation(loc);
        loadNearbyMarkets(loc.lat, loc.lng);
        showLocationToast(`${t('locationSet')}: ${city}`);
      } else {
        alert('Location not found. Try a different name.');
      }
    }).catch(e => {
      console.error('Manual location lookup failed.', e);
      alert('Could not find location.');
    });
}

// Load nearby markets based on coordinates
async function loadNearbyMarkets(lat, lng) {
  try {
    const res = await fetch(`/api/nearby-markets?lat=${lat}&lng=${lng}`);
    if (!res.ok) throw new Error(`Nearby markets request failed (${res.status})`);
    const data = await res.json();
    renderNearbyMarkets(data.markets);
  } catch (e) {
    console.error('Could not load nearby markets.', e);
    renderNearbyMarkets([]);
  }
}

function renderNearbyMarkets(markets) {
  const el = document.getElementById('nearbyMarketsResult');
  if (!el) return;
  if (!markets.length) {
    el.innerHTML = '<p style="color:#888;padding:1rem;">No nearby markets found.</p>';
    return;
  }
  el.innerHTML = `
    <table class="plan-table" style="margin-top:0.5rem;">
      <tr>
        <th>Market</th><th>Crop</th>
        <th>Min ₹</th><th>Max ₹</th><th>Modal ₹</th><th>Distance</th>
      </tr>
      ${markets.map(m => `
        <tr>
          <td><strong>${m.market}</strong><br><small style="color:#888;">${m.state}</small></td>
          <td>${m.crop}</td>
          <td>₹${m.min_price}</td>
          <td>₹${m.max_price}</td>
          <td><strong>₹${m.modal_price}</strong></td>
          <td>${m.distance} km</td>
        </tr>`).join('')}
    </table>`;
}

function showLocationToast(msg) {
  let toast = document.getElementById('locToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'locToast';
    toast.style.cssText = 'position:fixed;bottom:5rem;left:50%;transform:translateX(-50%);background:#1b5e20;color:#fff;padding:0.6rem 1.4rem;border-radius:20px;font-size:0.88rem;z-index:999;box-shadow:0 4px 12px rgba(0,0,0,0.2);';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => { toast.style.display = 'none'; }, 3000);
}

// Init on page load
window.addEventListener('DOMContentLoaded', () => {
  const saved = getStoredLocation();
  if (saved) {
    updateLocationDisplay(saved);
    loadNearbyMarkets(saved.lat, saved.lng);
  } else {
    fallbackIPLocation();
  }
});

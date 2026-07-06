// ─── AgriHub i18n Module ───
const TRANSLATIONS = {
  en: {
    dashboard:'Dashboard', bestMarket:'Best Market', pricePred:'Price Predict',
    cropRec:'Crop Recommend', diseaseDetect:'Disease Detect', schemes:'Schemes',
    planner:'Year Planner', expenses:'Expenses', vehicle:'Vehicle', experts:'Experts',
    community:'Community', marketMap:'Market Map', alerts:'Alerts',
    marketplace:'Marketplace', livePrices:'Live Prices', orders:'My Orders',
    findFarmers:'Find Farmers', welcome:'Welcome back', welcomeConsumer:'Welcome',
    farmOverview:"Here's your farm overview for today",
    freshProduce:'Fresh produce directly from farmers near you',
    bestMarketToday:'Best Market Today', avgPrice:'Avg Price (Tomato)',
    todayWeather:"Today's Weather", activeAlerts:'Active Alerts',
    productsAvail:'Products Available', farmersConn:'Farmers Connected',
    avgSavings:'Avg Savings', myOrders:'My Orders',
    findBestMarket:'Find Best Market', predict:'Predict', recommendCrop:'Analyze Soil & Recommend Crop',
    detectDisease:'Detect Disease', generatePlan:'Generate Plan',
    addExpense:'Add', viewAll:'View All', bookVehicle:'Book Vehicle',
    findExperts:'Find Experts', post:'Post', showMap:'Show Markets on Map',
    loadPrices:'Load Prices', buyNow:'Buy Now',
    price:'Price', distance:'Distance', transport:'Transport Cost', timings:'Timings',
    netProfit:'Net Profit', recommended:'Recommended Crop', reason:'Reason',
    disease:'Disease Detected', remedy:'Remedy', confidence:'Confidence',
    soilType:'Soil Type Detected', soilColor:'Soil Color', alsoSuitable:'Also suitable',
    season:'Season', recCrops:'Recommended Crops', date:'Date', item:'Item', amount:'Amount',
    total:'Total', specialty:'Specialty', contact:'Contact', likes:'likes',
    searchMarket:'Search market or state...', allStates:'All States',
    daysAhead:'Days ahead (e.g. 30)', uploadSoil:'Click or drag & drop your soil image here',
    uploadHint:'Supports JPG, PNG – AI will analyze soil color & texture',
    uploadLeaf:'Upload a crop leaf image for AI disease detection',
    shareExp:'Share your experience or tip...', shareProduce:'Share your experience...',
    itemPlaceholder:'Item (e.g. Fertilizer)', amountPlaceholder:'Amount (₹)',
    distancePlaceholder:'Distance (km)', searchProduce:'Search produce...',
    allCategories:'All Categories', vegetables:'Vegetables', fruits:'Fruits',
    grains:'Grains', pulses:'Pulses', searchMarketP:'Search market...',
    nearbyMarkets:'Nearby Markets', nearbyTitle:'📍 Nearby Market Prices',
    yourLocation:'Your Location', changeLocation:'Change Location',
    detectLocation:'Detect My Location', locationSet:'Location set to',
    manualLocation:'Enter location manually', logout:'Logout'
  },
  ta: {
    dashboard:'டாஷ்போர்டு', bestMarket:'சிறந்த சந்தை', pricePred:'விலை கணிப்பு',
    cropRec:'பயிர் பரிந்துரை', diseaseDetect:'நோய் கண்டறிதல்', schemes:'திட்டங்கள்',
    planner:'ஆண்டு திட்டம்', expenses:'செலவுகள்', vehicle:'வாகனம்', experts:'நிபுணர்கள்',
    community:'சமூகம்', marketMap:'சந்தை வரைபடம்', alerts:'எச்சரிக்கைகள்',
    marketplace:'சந்தை', livePrices:'நேரடி விலைகள்', orders:'என் ஆர்டர்கள்',
    findFarmers:'விவசாயிகளை கண்டறி', welcome:'வரவேற்கிறோம்', welcomeConsumer:'வரவேற்கிறோம்',
    farmOverview:'இன்றைய உங்கள் பண்ணை கண்ணோட்டம்',
    freshProduce:'விவசாயிகளிடமிருந்து நேரடியாக புதிய விளைபொருட்கள்',
    bestMarketToday:'இன்றைய சிறந்த சந்தை', avgPrice:'சராசரி விலை (தக்காளி)',
    todayWeather:'இன்றைய வானிலை', activeAlerts:'செயலில் உள்ள எச்சரிக்கைகள்',
    productsAvail:'கிடைக்கும் பொருட்கள்', farmersConn:'இணைக்கப்பட்ட விவசாயிகள்',
    avgSavings:'சராசரி சேமிப்பு', myOrders:'என் ஆர்டர்கள்',
    findBestMarket:'சிறந்த சந்தை கண்டறி', predict:'கணிக்க', recommendCrop:'மண்ணை பகுப்பாய்வு செய்',
    detectDisease:'நோயை கண்டறி', generatePlan:'திட்டம் உருவாக்கு',
    addExpense:'சேர்', viewAll:'அனைத்தும் காண்', bookVehicle:'வாகனம் பதிவு செய்',
    findExperts:'நிபுணர்களை கண்டறி', post:'பதிவிடு', showMap:'வரைபடத்தில் காட்டு',
    loadPrices:'விலைகளை ஏற்று', buyNow:'இப்போது வாங்கு',
    price:'விலை', distance:'தூரம்', transport:'போக்குவரத்து செலவு', timings:'நேரம்',
    netProfit:'நிகர லாபம்', recommended:'பரிந்துரைக்கப்பட்ட பயிர்', reason:'காரணம்',
    disease:'நோய் கண்டறியப்பட்டது', remedy:'தீர்வு', confidence:'நம்பகத்தன்மை',
    soilType:'கண்டறியப்பட்ட மண் வகை', soilColor:'மண் நிறம்', alsoSuitable:'மேலும் ஏற்றவை',
    season:'பருவம்', recCrops:'பரிந்துரைக்கப்பட்ட பயிர்கள்', date:'தேதி', item:'பொருள்', amount:'தொகை',
    total:'மொத்தம்', specialty:'சிறப்பு', contact:'தொடர்பு', likes:'விருப்பங்கள்',
    searchMarket:'சந்தை அல்லது மாநிலம் தேடுக...', allStates:'அனைத்து மாநிலங்கள்',
    daysAhead:'நாட்கள் முன்னதாக (எ.கா. 30)', uploadSoil:'உங்கள் மண் படத்தை பதிவேற்றவும்',
    uploadHint:'JPG, PNG ஆதரிக்கப்படுகிறது', uploadLeaf:'பயிர் இலை படத்தை பதிவேற்றவும்',
    shareExp:'உங்கள் அனுபவத்தை பகிரவும்...', shareProduce:'உங்கள் அனுபவத்தை பகிரவும்...',
    itemPlaceholder:'பொருள் (எ.கா. உரம்)', amountPlaceholder:'தொகை (₹)',
    distancePlaceholder:'தூரம் (கி.மீ)', searchProduce:'பொருட்களை தேடுக...',
    allCategories:'அனைத்து வகைகள்', vegetables:'காய்கறிகள்', fruits:'பழங்கள்',
    grains:'தானியங்கள்', pulses:'பருப்பு வகைகள்', searchMarketP:'சந்தை தேடுக...',
    nearbyMarkets:'அருகிலுள்ள சந்தைகள்', nearbyTitle:'📍 அருகிலுள்ள சந்தை விலைகள்',
    yourLocation:'உங்கள் இருப்பிடம்', changeLocation:'இருப்பிடம் மாற்று',
    detectLocation:'என் இருப்பிடத்தை கண்டறி', locationSet:'இருப்பிடம் அமைக்கப்பட்டது',
    manualLocation:'கைமுறையாக இருப்பிடம் உள்ளிடவும்', logout:'வெளியேறு'
  },
  hi: {
    dashboard:'डैशबोर्ड', bestMarket:'सर्वश्रेष्ठ बाजार', pricePred:'मूल्य भविष्यवाणी',
    cropRec:'फसल सिफारिश', diseaseDetect:'रोग पहचान', schemes:'योजनाएं',
    planner:'वार्षिक योजना', expenses:'खर्च', vehicle:'वाहन', experts:'विशेषज्ञ',
    community:'समुदाय', marketMap:'बाजार मानचित्र', alerts:'अलर्ट',
    marketplace:'बाजार', livePrices:'लाइव कीमतें', orders:'मेरे ऑर्डर',
    findFarmers:'किसान खोजें', welcome:'वापस स्वागत है', welcomeConsumer:'स्वागत है',
    farmOverview:'आज आपके खेत का अवलोकन',
    freshProduce:'किसानों से सीधे ताजा उपज',
    bestMarketToday:'आज का सर्वश्रेष्ठ बाजार', avgPrice:'औसत मूल्य (टमाटर)',
    todayWeather:'आज का मौसम', activeAlerts:'सक्रिय अलर्ट',
    productsAvail:'उपलब्ध उत्पाद', farmersConn:'जुड़े किसान',
    avgSavings:'औसत बचत', myOrders:'मेरे ऑर्डर',
    findBestMarket:'सर्वश्रेष्ठ बाजार खोजें', predict:'भविष्यवाणी करें', recommendCrop:'मिट्टी का विश्लेषण करें',
    detectDisease:'रोग पहचानें', generatePlan:'योजना बनाएं',
    addExpense:'जोड़ें', viewAll:'सभी देखें', bookVehicle:'वाहन बुक करें',
    findExperts:'विशेषज्ञ खोजें', post:'पोस्ट करें', showMap:'मानचित्र पर दिखाएं',
    loadPrices:'कीमतें लोड करें', buyNow:'अभी खरीदें',
    price:'मूल्य', distance:'दूरी', transport:'परिवहन लागत', timings:'समय',
    netProfit:'शुद्ध लाभ', recommended:'अनुशंसित फसल', reason:'कारण',
    disease:'रोग पाया गया', remedy:'उपाय', confidence:'विश्वास',
    soilType:'पहचानी गई मिट्टी का प्रकार', soilColor:'मिट्टी का रंग', alsoSuitable:'अन्य उपयुक्त',
    season:'मौसम', recCrops:'अनुशंसित फसलें', date:'तारीख', item:'वस्तु', amount:'राशि',
    total:'कुल', specialty:'विशेषता', contact:'संपर्क', likes:'पसंद',
    searchMarket:'बाजार या राज्य खोजें...', allStates:'सभी राज्य',
    daysAhead:'दिन आगे (जैसे 30)', uploadSoil:'अपनी मिट्टी की छवि अपलोड करें',
    uploadHint:'JPG, PNG समर्थित है', uploadLeaf:'फसल की पत्ती की छवि अपलोड करें',
    shareExp:'अपना अनुभव साझा करें...', shareProduce:'अपना अनुभव साझा करें...',
    itemPlaceholder:'वस्तु (जैसे उर्वरक)', amountPlaceholder:'राशि (₹)',
    distancePlaceholder:'दूरी (किमी)', searchProduce:'उत्पाद खोजें...',
    allCategories:'सभी श्रेणियां', vegetables:'सब्जियां', fruits:'फल',
    grains:'अनाज', pulses:'दालें', searchMarketP:'बाजार खोजें...',
    nearbyMarkets:'नजदीकी बाजार', nearbyTitle:'📍 नजदीकी बाजार कीमतें',
    yourLocation:'आपका स्थान', changeLocation:'स्थान बदलें',
    detectLocation:'मेरा स्थान पहचानें', locationSet:'स्थान सेट किया गया',
    manualLocation:'मैन्युअल रूप से स्थान दर्ज करें', logout:'लॉगआउट'
  }
};

function t(key) {
  const lang = localStorage.getItem('agrihub_lang') || 'en';
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) ? TRANSLATIONS[lang][key] : (TRANSLATIONS['en'][key] || key);
}

function setLanguage(lang) {
  localStorage.setItem('agrihub_lang', lang);
  applyTranslations();
  document.querySelectorAll('.lang-option').forEach(o => o.classList.toggle('active', o.dataset.lang === lang));
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
    else el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-ph'));
  });
}

// Language switcher dropdown HTML
function renderLangSwitcher(containerId) {
  const lang = localStorage.getItem('agrihub_lang') || 'en';
  const labels = { en:'EN 🇬🇧', ta:'தமிழ்', hi:'हिंदी' };
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <div class="lang-switcher">
      <button class="lang-trigger" onclick="toggleLangMenu()">🌐 ${labels[lang]} ▾</button>
      <div class="lang-menu" id="langMenu">
        <div class="lang-option ${lang==='en'?'active':''}" data-lang="en" onclick="setLanguage('en')">🇬🇧 English</div>
        <div class="lang-option ${lang==='ta'?'active':''}" data-lang="ta" onclick="setLanguage('ta')">தமிழ்</div>
        <div class="lang-option ${lang==='hi'?'active':''}" data-lang="hi" onclick="setLanguage('hi')">हिंदी</div>
      </div>
    </div>`;
}

function toggleLangMenu() {
  document.getElementById('langMenu')?.classList.toggle('open');
}

document.addEventListener('click', e => {
  if (!e.target.closest('.lang-switcher')) {
    document.getElementById('langMenu')?.classList.remove('open');
  }
});

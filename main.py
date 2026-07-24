from flask import Flask, request, jsonify, render_template, session, redirect, url_for
from werkzeug.exceptions import HTTPException
import math, random

app = Flask(__name__)
app.secret_key = 'agrihub-secret-key-2024'


class ApiError(Exception):
    """Raised to propagate a client-facing error as a JSON response."""

    def __init__(self, message, status=400):
        super().__init__(message)
        self.message = message
        self.status = status


def get_json_body():
    """Parse a JSON request body, propagating a clean 400 instead of an
    unhandled 415/AttributeError when the body is missing or malformed."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        raise ApiError('Request body must be a JSON object.')
    return data


def parse_number(value, field, default=None):
    """Coerce a value to a finite float, propagating a clean 400 otherwise."""
    if value is None and default is not None:
        value = default
    try:
        number = float(value)
    except (TypeError, ValueError):
        raise ApiError(f"'{field}' must be a number.")
    if not math.isfinite(number):
        raise ApiError(f"'{field}' must be a finite number.")
    return number


@app.errorhandler(ApiError)
def handle_api_error(err):
    return jsonify({'success': False, 'message': err.message}), err.status


@app.errorhandler(HTTPException)
def handle_http_exception(err):
    # Keep API responses as JSON instead of the default HTML error pages.
    if request.path.startswith('/api/') or request.accept_mimetypes.best == 'application/json':
        return jsonify({'success': False, 'message': err.description}), err.code
    return err


@app.errorhandler(Exception)
def handle_unexpected_error(err):
    app.logger.exception('Unhandled error while processing %s', request.path)
    return jsonify({'success': False, 'message': 'Internal server error.'}), 500

farmer_users = {}
consumer_users = {}

TRANSPORT_COST_PER_KM = 10
expenses = []

schemes = [
    {"name": "PM-KISAN", "benefit": "₹6000/year direct income support", "link": "https://pmkisan.gov.in"},
    {"name": "Fasal Bima Yojana", "benefit": "Crop insurance at low premium", "link": "https://pmfby.gov.in"},
    {"name": "Kisan Credit Card", "benefit": "Low-interest credit for farmers", "link": "https://www.nabard.org"},
    {"name": "Soil Health Card", "benefit": "Free soil testing & recommendations", "link": "https://soilhealth.dac.gov.in"},
]

alerts = [
    {"type": "price", "message": "Tomato prices rising in Salem – good time to sell!"},
    {"type": "weather", "message": "Heavy rain expected in next 3 days. Protect crops."},
    {"type": "pest", "message": "Aphid attack reported in Erode region. Take precautions."},
]

community_posts = [
    {"user": "Ravi Kumar", "message": "Used neem oil for leaf spot – worked great!", "likes": 12},
    {"user": "Meena Devi", "message": "Salem market gave best price for onions this week.", "likes": 8},
]

experts = [
    {"name": "Dr. Suresh", "specialty": "Soil & Crop Science", "contact": "suresh@agri.in"},
    {"name": "Dr. Priya", "specialty": "Plant Disease & Pest Control", "contact": "priya@agri.in"},
]

ALL_MARKETS = [
    # Tamil Nadu
    {"market":"Koyambedu","state":"Tamil Nadu","lat":13.0694,"lng":80.1948,"price":2600,"distance":15,"open":"4:00 AM","close":"10:00 PM"},
    {"market":"Salem","state":"Tamil Nadu","lat":11.6643,"lng":78.1460,"price":2500,"distance":20,"open":"6:00 AM","close":"6:00 PM"},
    {"market":"Erode","state":"Tamil Nadu","lat":11.3410,"lng":77.7172,"price":2700,"distance":40,"open":"5:00 AM","close":"5:00 PM"},
    {"market":"Namakkal","state":"Tamil Nadu","lat":11.2189,"lng":78.1674,"price":2600,"distance":25,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Coimbatore","state":"Tamil Nadu","lat":11.0168,"lng":76.9558,"price":2800,"distance":60,"open":"5:30 AM","close":"6:30 PM"},
    {"market":"Tirupur","state":"Tamil Nadu","lat":11.1085,"lng":77.3411,"price":2650,"distance":50,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Madurai","state":"Tamil Nadu","lat":9.9252,"lng":78.1198,"price":2550,"distance":45,"open":"5:00 AM","close":"5:00 PM"},
    {"market":"Trichy","state":"Tamil Nadu","lat":10.7905,"lng":78.7047,"price":2480,"distance":35,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Dindigul","state":"Tamil Nadu","lat":10.3624,"lng":77.9695,"price":2420,"distance":55,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Pollachi","state":"Tamil Nadu","lat":10.6590,"lng":77.0070,"price":2380,"distance":70,"open":"6:00 AM","close":"3:00 PM"},
    {"market":"Vellore","state":"Tamil Nadu","lat":12.9165,"lng":79.1325,"price":2450,"distance":65,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Tirunelveli","state":"Tamil Nadu","lat":8.7139,"lng":77.7567,"price":2400,"distance":80,"open":"6:00 AM","close":"4:00 PM"},
    # Maharashtra
    {"market":"Lasalgaon","state":"Maharashtra","lat":20.1167,"lng":74.0167,"price":2900,"distance":80,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Nashik","state":"Maharashtra","lat":19.9975,"lng":73.7898,"price":2850,"distance":90,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Pune","state":"Maharashtra","lat":18.5204,"lng":73.8567,"price":3000,"distance":100,"open":"5:00 AM","close":"7:00 PM"},
    {"market":"Solapur","state":"Maharashtra","lat":17.6805,"lng":75.9064,"price":2750,"distance":110,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Kolhapur","state":"Maharashtra","lat":16.7050,"lng":74.2433,"price":2700,"distance":120,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Aurangabad","state":"Maharashtra","lat":19.8762,"lng":75.3433,"price":2680,"distance":115,"open":"6:00 AM","close":"5:00 PM"},
    # Karnataka
    {"market":"Bangalore","state":"Karnataka","lat":12.9716,"lng":77.5946,"price":2950,"distance":75,"open":"4:00 AM","close":"8:00 PM"},
    {"market":"Mysore","state":"Karnataka","lat":12.2958,"lng":76.6394,"price":2700,"distance":85,"open":"5:00 AM","close":"5:00 PM"},
    {"market":"Hubli","state":"Karnataka","lat":15.3647,"lng":75.1240,"price":2600,"distance":95,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Davangere","state":"Karnataka","lat":14.4644,"lng":75.9218,"price":2500,"distance":105,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Belgaum","state":"Karnataka","lat":15.8497,"lng":74.4977,"price":2550,"distance":100,"open":"6:00 AM","close":"4:00 PM"},
    # Andhra Pradesh
    {"market":"Kurnool","state":"Andhra Pradesh","lat":15.8281,"lng":78.0373,"price":2650,"distance":90,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Guntur","state":"Andhra Pradesh","lat":16.3067,"lng":80.4365,"price":2800,"distance":100,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Vijayawada","state":"Andhra Pradesh","lat":16.5062,"lng":80.6480,"price":2750,"distance":110,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Tirupati","state":"Andhra Pradesh","lat":13.6288,"lng":79.4192,"price":2600,"distance":95,"open":"6:00 AM","close":"5:00 PM"},
    # Telangana
    {"market":"Hyderabad","state":"Telangana","lat":17.3850,"lng":78.4867,"price":3100,"distance":120,"open":"4:00 AM","close":"8:00 PM"},
    {"market":"Warangal","state":"Telangana","lat":17.9784,"lng":79.5941,"price":2700,"distance":130,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Nizamabad","state":"Telangana","lat":18.6725,"lng":78.0941,"price":2600,"distance":125,"open":"6:00 AM","close":"4:00 PM"},
    # Uttar Pradesh
    {"market":"Agra","state":"Uttar Pradesh","lat":27.1767,"lng":78.0081,"price":2400,"distance":150,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Lucknow","state":"Uttar Pradesh","lat":26.8467,"lng":80.9462,"price":2500,"distance":160,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Kanpur","state":"Uttar Pradesh","lat":26.4499,"lng":80.3319,"price":2450,"distance":155,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Varanasi","state":"Uttar Pradesh","lat":25.3176,"lng":82.9739,"price":2350,"distance":165,"open":"6:00 AM","close":"4:00 PM"},
    # Punjab
    {"market":"Ludhiana","state":"Punjab","lat":30.9010,"lng":75.8573,"price":2600,"distance":200,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Amritsar","state":"Punjab","lat":31.6340,"lng":74.8723,"price":2550,"distance":210,"open":"5:00 AM","close":"5:00 PM"},
    {"market":"Jalandhar","state":"Punjab","lat":31.3260,"lng":75.5762,"price":2500,"distance":205,"open":"6:00 AM","close":"5:00 PM"},
    # Gujarat
    {"market":"Ahmedabad","state":"Gujarat","lat":23.0225,"lng":72.5714,"price":2800,"distance":180,"open":"5:00 AM","close":"7:00 PM"},
    {"market":"Surat","state":"Gujarat","lat":21.1702,"lng":72.8311,"price":2750,"distance":190,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Rajkot","state":"Gujarat","lat":22.3039,"lng":70.8022,"price":2700,"distance":195,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Vadodara","state":"Gujarat","lat":22.3072,"lng":73.1812,"price":2720,"distance":185,"open":"5:00 AM","close":"6:00 PM"},
    # Rajasthan
    {"market":"Jaipur","state":"Rajasthan","lat":26.9124,"lng":75.7873,"price":2600,"distance":170,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Jodhpur","state":"Rajasthan","lat":26.2389,"lng":73.0243,"price":2500,"distance":175,"open":"6:00 AM","close":"4:00 PM"},
    {"market":"Kota","state":"Rajasthan","lat":25.2138,"lng":75.8648,"price":2480,"distance":172,"open":"6:00 AM","close":"4:00 PM"},
    # West Bengal
    {"market":"Kolkata","state":"West Bengal","lat":22.5726,"lng":88.3639,"price":2900,"distance":220,"open":"4:00 AM","close":"8:00 PM"},
    {"market":"Siliguri","state":"West Bengal","lat":26.7271,"lng":88.3953,"price":2600,"distance":230,"open":"5:00 AM","close":"5:00 PM"},
    # Madhya Pradesh
    {"market":"Indore","state":"Madhya Pradesh","lat":22.7196,"lng":75.8577,"price":2700,"distance":165,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Bhopal","state":"Madhya Pradesh","lat":23.2599,"lng":77.4126,"price":2650,"distance":168,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Gwalior","state":"Madhya Pradesh","lat":26.2183,"lng":78.1828,"price":2550,"distance":162,"open":"6:00 AM","close":"4:00 PM"},
    # Kerala
    {"market":"Kochi","state":"Kerala","lat":9.9312,"lng":76.2673,"price":3200,"distance":130,"open":"5:00 AM","close":"7:00 PM"},
    {"market":"Thiruvananthapuram","state":"Kerala","lat":8.5241,"lng":76.9366,"price":3100,"distance":140,"open":"5:00 AM","close":"6:00 PM"},
    {"market":"Kozhikode","state":"Kerala","lat":11.2588,"lng":75.7804,"price":3000,"distance":135,"open":"5:00 AM","close":"6:00 PM"},
    # Bihar
    {"market":"Patna","state":"Bihar","lat":25.5941,"lng":85.1376,"price":2400,"distance":240,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Muzaffarpur","state":"Bihar","lat":26.1209,"lng":85.3647,"price":2350,"distance":245,"open":"6:00 AM","close":"4:00 PM"},
    # Odisha
    {"market":"Bhubaneswar","state":"Odisha","lat":20.2961,"lng":85.8245,"price":2500,"distance":250,"open":"6:00 AM","close":"5:00 PM"},
    # Haryana
    {"market":"Karnal","state":"Haryana","lat":29.6857,"lng":76.9905,"price":2550,"distance":185,"open":"6:00 AM","close":"5:00 PM"},
    {"market":"Hisar","state":"Haryana","lat":29.1492,"lng":75.7217,"price":2500,"distance":188,"open":"6:00 AM","close":"4:00 PM"},
]

# ─── AUTH ───
@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/farmer-login')
def farmer_login_page():
    return render_template('farmer_login.html')

@app.route('/consumer-login')
def consumer_login_page():
    return render_template('consumer_login.html')

@app.route('/auth/farmer/register', methods=['POST'])
def farmer_register():
    d = get_json_body()
    mobile = d.get('mobile', '').strip()
    if not mobile:
        return jsonify({'success': False, 'message': 'Mobile number is required.'})
    if mobile in farmer_users:
        return jsonify({'success': False, 'message': 'Mobile number already registered.'})
    farmer_users[mobile] = {
        'name': d.get('name', '').strip(), 'location': d.get('location', '').strip(),
        'crop': d.get('crop', '').strip(), 'password': d.get('password', '')
    }
    return jsonify({'success': True})

@app.route('/auth/farmer/login', methods=['POST'])
def farmer_login_api():
    d = get_json_body()
    mobile = d.get('mobile', '').strip()
    password = d.get('password', '')
    user = farmer_users.get(mobile)
    if not user:
        return jsonify({'success': False, 'message': 'Mobile number not registered.'})
    if user['password'] != password:
        return jsonify({'success': False, 'message': 'Incorrect password.'})
    session['user'] = {'role': 'farmer', 'name': user['name'], 'mobile': mobile}
    return jsonify({'success': True, 'name': user['name']})

@app.route('/auth/consumer/register', methods=['POST'])
def consumer_register():
    d = get_json_body()
    email = d.get('email', '').strip().lower()
    if not email:
        return jsonify({'success': False, 'message': 'Email is required.'})
    if email in consumer_users:
        return jsonify({'success': False, 'message': 'Email already registered.'})
    consumer_users[email] = {
        'name': d.get('name', '').strip(), 'mobile': d.get('mobile', '').strip(),
        'address': d.get('address', '').strip(), 'password': d.get('password', '')
    }
    return jsonify({'success': True})

@app.route('/auth/consumer/login', methods=['POST'])
def consumer_login_api():
    d = get_json_body()
    email = d.get('email', '').strip().lower()
    password = d.get('password', '')
    user = consumer_users.get(email)
    if not user:
        return jsonify({'success': False, 'message': 'Email not registered.'})
    if user['password'] != password:
        return jsonify({'success': False, 'message': 'Incorrect password.'})
    session['user'] = {'role': 'consumer', 'name': user['name'], 'email': email}
    return jsonify({'success': True, 'name': user['name']})

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))

# ─── PAGES ───
@app.route('/')
def home():
    return redirect(url_for('login'))

@app.route('/farmer-dashboard')
def farmer_dashboard():
    return render_template('farmer_dashboard.html')

@app.route('/consumer-dashboard')
def consumer_dashboard():
    return render_template('consumer_dashboard.html')

@app.route('/api/me')
def api_me():
    user = session.get('user', {})
    return jsonify({'name': user.get('name', ''), 'role': user.get('role', '')})

# ─── MARKETS ───
@app.route('/best-market', methods=['GET'])
def best_market():
    results = []
    for m in ALL_MARKETS:
        cost = m["distance"] * TRANSPORT_COST_PER_KM
        profit = m["price"] - cost
        results.append({**m, "transport_cost": cost, "net_profit": profit})
    results.sort(key=lambda x: x["net_profit"], reverse=True)
    return jsonify({"markets": results, "best_market": results[0]})

@app.route('/map-markets', methods=['GET'])
def map_markets():
    return jsonify({"markets": ALL_MARKETS})

@app.route('/api/nearby-markets', methods=['GET'])
def nearby_markets():
    try:
        user_lat = float(request.args.get('lat', 11.6643))
        user_lng = float(request.args.get('lng', 78.1460))
    except (TypeError, ValueError):
        user_lat, user_lng = 11.6643, 78.1460
    crops = ['Tomato','Onion','Rice','Wheat','Maize','Cotton','Banana','Potato','Chilli','Turmeric']
    results = []
    for m in ALL_MARKETS:
        dist = math.sqrt((m['lat'] - user_lat)**2 + (m['lng'] - user_lng)**2) * 111
        if dist <= 300:
            base = m['price']
            results.append({
                'market': m['market'], 'state': m['state'],
                'crop': random.choice(crops), 'distance': round(dist, 1),
                'min_price': base - random.randint(100, 300),
                'max_price': base + random.randint(100, 300),
                'modal_price': base
            })
    results.sort(key=lambda x: x['distance'])
    return jsonify({'markets': results[:15]})

# ─── PRICE PREDICTION ───
@app.route('/predict-price', methods=['POST'])
def price_prediction():
    data = get_json_body()
    crop = str(data.get("crop", "general") or "general")
    days = int(parse_number(data.get("days", 0), "days", default=0))
    base_prices = {"tomato": 1800, "onion": 2200, "rice": 3000, "wheat": 2500, "maize": 1900, "cotton": 5000, "general": 2000}
    base = base_prices.get(crop.lower(), 2000)
    predicted = base + (days * 45) + (math.sin(days / 7) * 100)
    return jsonify({"crop": crop, "days": days, "predicted_price": round(predicted, 2)})

# ─── CROP RECOMMENDATION (IMAGE) ───
@app.route('/crop-recommend-image', methods=['POST'])
def crop_recommend_image():
    soil_profiles = [
        {'soil_type':'Red Laterite','soil_color':'Reddish Brown','recommended_crop':'Groundnut',
         'reason':'Red soil with iron oxide suits groundnut well','alternatives':['Millet','Cotton','Tobacco'],'tip':'Add lime to reduce acidity'},
        {'soil_type':'Black Cotton Soil','soil_color':'Dark Black','recommended_crop':'Cotton',
         'reason':'Black soil retains moisture ideal for cotton','alternatives':['Soybean','Wheat','Jowar'],'tip':'Avoid waterlogging'},
        {'soil_type':'Alluvial Soil','soil_color':'Light Brown','recommended_crop':'Rice',
         'reason':'Alluvial soil is highly fertile for paddy','alternatives':['Wheat','Sugarcane','Maize'],'tip':'Maintain proper irrigation'},
        {'soil_type':'Sandy Loam','soil_color':'Light Yellow','recommended_crop':'Millet',
         'reason':'Sandy soil with low moisture suits millet','alternatives':['Groundnut','Sorghum','Sesame'],'tip':'Use drip irrigation'},
        {'soil_type':'Clay Soil','soil_color':'Grey Brown','recommended_crop':'Wheat',
         'reason':'Clay soil holds nutrients well for wheat','alternatives':['Rice','Mustard','Barley'],'tip':'Ensure good drainage'},
    ]
    return jsonify(random.choice(soil_profiles))

# ─── CROP RECOMMENDATION (MANUAL) ───
@app.route('/crop-recommend', methods=['POST'])
def crop_recommend():
    data = get_json_body()
    N = parse_number(data.get("N", 0), "N", default=0)
    P = parse_number(data.get("P", 0), "P", default=0)
    K = parse_number(data.get("K", 0), "K", default=0)
    ph = parse_number(data.get("ph", 7), "ph", default=7)
    rainfall = parse_number(data.get("rainfall", 100), "rainfall", default=100)
    if N > 80 and rainfall > 150:
        crop, reason = "Rice", "High nitrogen & rainfall suitable"
    elif P > 60 and ph < 7:
        crop, reason = "Wheat", "Good phosphorus & slightly acidic soil"
    elif K > 70:
        crop, reason = "Banana", "High potassium favors banana"
    elif ph > 7.5:
        crop, reason = "Cotton", "Alkaline soil suits cotton"
    elif rainfall < 60:
        crop, reason = "Millet", "Low rainfall crop"
    else:
        crop, reason = "Maize", "Balanced conditions suit maize"
    return jsonify({"recommended_crop": crop, "reason": reason})

# ─── CHATBOT ───
@app.route('/chatbot', methods=['POST'])
def chatbot():
    msg = str(get_json_body().get("message", "") or "").lower()
    responses = {
        "price": "Current average tomato price is ₹25/kg. Check Best Market for details.",
        "crop": "Based on soil data, Rice or Millet are recommended. Use Crop Recommend for personalized advice.",
        "market": "Best market currently is Koyambedu with high net profit. Check Best Market section.",
        "disease": "Upload your crop image in Disease Detect section for AI-based diagnosis.",
        "weather": "Check Open-Meteo for live weather. Rain expected in 3 days.",
        "scheme": "PM-KISAN gives ₹6000/year. Check Schemes section for all government schemes.",
        "sell": "Best time to sell is when prices peak. Use Price Predict to forecast.",
        "transport": "Book transport via Vehicle section. Cost is ₹10/km.",
        "nearby": "Check Nearby Markets section for markets close to your location.",
    }
    for key, reply in responses.items():
        if key in msg:
            return jsonify({"response": reply})
    return jsonify({"response": "I can help with prices, crops, markets, diseases, weather, and schemes. What do you need?"})

# ─── DISEASE DETECTION ───
@app.route('/disease-detect', methods=['POST'])
def disease_detect():
    diseases = [
        {"disease": "Leaf Spot", "confidence": "87%", "remedy": "Apply neem oil spray every 7 days. Remove infected leaves."},
        {"disease": "Powdery Mildew", "confidence": "91%", "remedy": "Use sulfur-based fungicide. Improve air circulation."},
        {"disease": "Blight", "confidence": "83%", "remedy": "Apply copper fungicide. Avoid overhead irrigation."},
        {"disease": "Healthy", "confidence": "95%", "remedy": "No disease detected. Keep monitoring regularly."},
    ]
    return jsonify(random.choice(diseases))

# ─── SCHEMES ───
@app.route('/schemes', methods=['GET'])
def get_schemes():
    return jsonify({"schemes": schemes})

# ─── ALERTS ───
@app.route('/alerts', methods=['GET'])
def get_alerts():
    return jsonify({"alerts": alerts})

# ─── EXPENSES ───
@app.route('/expenses', methods=['GET'])
def get_expenses():
    return jsonify({"expenses": expenses, "total": sum(e["amount"] for e in expenses)})

@app.route('/expenses', methods=['POST'])
def add_expense():
    data = get_json_body()
    item = (data.get("item") or "").strip() if isinstance(data.get("item"), str) else data.get("item")
    if not item:
        raise ApiError("'item' is required.")
    amount = parse_number(data.get("amount"), "amount")
    expense = {"item": item, "amount": amount, "date": data.get("date")}
    expenses.append(expense)
    return jsonify({"message": "Expense added", "expense": expense})

# ─── COMMUNITY ───
@app.route('/community', methods=['GET'])
def get_community():
    return jsonify({"posts": community_posts})

@app.route('/community', methods=['POST'])
def add_post():
    data = get_json_body()
    message = data.get("message")
    if not (isinstance(message, str) and message.strip()):
        raise ApiError("'message' is required.")
    post = {"user": data.get("user", "Anonymous") or "Anonymous", "message": message.strip(), "likes": 0}
    community_posts.append(post)
    return jsonify({"message": "Post added", "post": post})

# ─── EXPERTS ───
@app.route('/experts', methods=['GET'])
def get_experts():
    return jsonify({"experts": experts})

# ─── YEAR PLANNER ───
@app.route('/year-planner', methods=['POST'])
def year_planner():
    data = get_json_body()
    soil_type = data.get("soil_type", "loamy")
    region = data.get("region", "south")
    plans = {
        "south": {"Jan-Mar":"Tomato, Brinjal","Apr-Jun":"Watermelon, Cucumber","Jul-Sep":"Rice, Maize","Oct-Dec":"Groundnut, Turmeric"},
        "north": {"Jan-Mar":"Wheat, Mustard","Apr-Jun":"Sunflower, Maize","Jul-Sep":"Rice, Soybean","Oct-Dec":"Potato, Onion"},
        "east":  {"Jan-Mar":"Potato, Mustard","Apr-Jun":"Jute, Maize","Jul-Sep":"Rice, Sugarcane","Oct-Dec":"Wheat, Lentil"},
        "west":  {"Jan-Mar":"Wheat, Cumin","Apr-Jun":"Cotton, Groundnut","Jul-Sep":"Bajra, Maize","Oct-Dec":"Garlic, Onion"},
    }
    plan = plans.get(region, plans["south"])
    return jsonify({"soil_type": soil_type, "region": region, "yearly_plan": plan})

# ─── VEHICLE ───
@app.route('/vehicle', methods=['POST'])
def book_vehicle():
    data = get_json_body()
    distance = parse_number(data.get("distance", 0), "distance", default=0)
    vehicle_type = data.get("vehicle_type", "mini-truck")
    rates = {"mini-truck": 12, "tractor": 8, "large-truck": 15}
    cost = distance * rates.get(vehicle_type, 10)
    return jsonify({"vehicle_type": vehicle_type, "distance": distance, "estimated_cost": cost, "status": "Booking confirmed"})

@app.after_request
def add_no_cache(response):
    response.headers['Cache-Control'] = 'no-store'
    return response

if __name__ == '__main__':
    app.run(debug=True)

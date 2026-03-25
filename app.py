import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse, parse_qs

# --- THIS IS OUR MOCK DATABASE ---
DATABASE = {
    "tomatoes": {
        "maharashtra": {
            "mandi": "Nagpur APMC", "price": "₹2,400", "trend": "📈 Up ₹150",
            "status": "🟢", "color": "#4caf50",
            "rec": "Harvest immediately. High demand in Nagpur.",
            "reasons": ["Heavy rain expected locally.", "Prices peaking in Nagpur."]
        },
        "karnataka": {
            "mandi": "Kolar Mandi", "price": "₹1,800", "trend": "📉 Down ₹50",
            "status": "🟡", "color": "#ffeb3b",
            "rec": "Hold harvest for 2 days.",
            "reasons": ["Market is currently flooded.", "Wait for prices to stabilize."]
        }
    },
    "onions": {
        "maharashtra": {
            "mandi": "Lasalgaon", "price": "₹1,200", "trend": "➖ Stable",
            "status": "🟡", "color": "#ffeb3b",
            "rec": "Cure in the field for 3 more days.",
            "reasons": ["Moisture levels still high.", "Stable prices mean no rush."]
        }
    }
}
# Default fallback if combination isn't in database
DEFAULT_RESPONSE = {
    "mandi": "Local Market", "price": "₹1,500", "trend": "➖ Stable",
    "status": "⚠️", "color": "#f44336",
    "rec": "Standard transit risk. Pack carefully.",
    "reasons": ["No specific alert for this region.", "Ensure crates are ventilated."]
}

class KisanAPIHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed_url = urlparse(self.path)
        
        if parsed_url.path == '/api/recommend':
            query_params = parse_qs(parsed_url.query)
            crop = query_params.get('crop', [''])[0].lower()
            region = query_params.get('region', [''])[0].lower()

            # --- DATABASE LOOKUP LOGIC ---
            # Look up the crop, then the region. If not found, use DEFAULT_RESPONSE
            crop_data = DATABASE.get(crop, {})
            response_data = crop_data.get(region, DEFAULT_RESPONSE)

            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps(response_data).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

def run_server(port=5000):
    server_address = ('', port)
    httpd = HTTPServer(server_address, KisanAPIHandler)
    print(f"🚀 KisanGuidance Brain running perfectly at http://127.0.0.1:{port}")
    httpd.serve_forever()

if __name__ == '__main__':
    run_server()
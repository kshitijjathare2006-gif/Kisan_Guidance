// 1. We moved your Python Database directly into the app
const DATABASE = {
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
};

const DEFAULT_RESPONSE = {
    "mandi": "Local Market", "price": "₹1,500", "trend": "➖ Stable",
    "status": "⚠️", "color": "#f44336",
    "rec": "Standard transit risk. Pack carefully.",
    "reasons": ["No specific alert for this region.", "Ensure crates are ventilated."]
};

document.getElementById('getAdviceBtn').addEventListener('click', function() {
    const crop = document.getElementById('cropSelect').value;
    const region = document.getElementById('regionSelect').value;
    
    const resultCard = document.getElementById('resultCard');
    const loadingSpinner = document.getElementById('loadingSpinner');
    
    // Hide result card, show spinner to simulate "AI Thinking"
    resultCard.classList.add('hidden');
    loadingSpinner.classList.remove('hidden');

    // Simulate a 1.5 second delay so it looks like it's talking to a real server
    setTimeout(() => {
        // Look up the data
        let cropData = DATABASE[crop] || {};
        let data = cropData[region] || DEFAULT_RESPONSE;

        // Hide spinner, show result
        loadingSpinner.classList.add('hidden');
        resultCard.classList.remove('hidden');

        // Update UI
        document.getElementById('statusIcon').innerText = data.status;
        resultCard.style.borderLeftColor = data.color;
        document.getElementById('recommendationText').innerText = data.rec;
        
        document.getElementById('mandiName').innerText = data.mandi;
        document.getElementById('mandiPrice').innerText = data.price;
        document.getElementById('mandiTrend').innerText = data.trend;
        
        const reasonList = document.getElementById('reasonList');
        reasonList.innerHTML = "";
        data.reasons.forEach(reason => {
            let li = document.createElement('li');
            li.innerText = reason;
            reasonList.appendChild(li);
        });
    }, 1500); 
});
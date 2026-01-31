# Backend Setup & Integration Guide

This directory is designed to house your Flask application. Since you already have a trained model (40 classes), this guide will help you expose it via an API that the React frontend can consume.

## 1. Prerequisites

Install the necessary Python packages:

```bash
pip install flask flask-cors tensorflow numpy pillow
```
*(Add other dependencies specific to your model, e.g., `torch` if using PyTorch).*

## 2. File Structure

Ensure your `backend` folder looks like this:

```text
/backend
├── app.py              # The Flask application code (provided below)
├── models/
│   └── your_model.h5   # Place your trained model file here
└── utils/              # Any helper scripts for image preprocessing
```

## 3. The `app.py` Code

Create `app.py` with the following code. **You must customize the `predict()` function** to load your specific model and process the image.

```python
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
# from tensorflow.keras.models import load_model # DOMAIN SPECIFIC
# from PIL import Image

app = Flask(__name__)
# Enable CORS so the React frontend (running on a different port) can talk to this
CORS(app)

# --- CONFIGURATION ---
MODEL_PATH = 'models/your_model.h5'
# CLASSES = ['Jersey', 'Holstein', ...] # List your 40 classes here in correct order

# --- LOAD MODEL ---
# print("Loading model...")
# model = load_model(MODEL_PATH)

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    try:
        # 1. PREPROCESS IMAGE
        # image = Image.open(file)
        # image = image.resize((224, 224)) # Adjust to your model's input size
        # image_array = np.array(image) / 255.0
        # image_array = np.expand_dims(image_array, axis=0)

        # 2. MATCH PREDICTION
        # preds = model.predict(image_array)
        # class_idx = np.argmax(preds)
        # confidence = float(np.max(preds)) * 100
        # breed_name = CLASSES[class_idx]

        # --- MOCK DATA FOR EXAMPLE (Replace this with actual logic above) ---
        breed_name = "Holstein Friesian"
        confidence = 98.5
        # ------------------------------------------------------------------

        # 3. CONSTRUCT RESPONSE (Must match this structure for Frontend)
        response_data = {
            "success": True,
            "data": {
                "breed": breed_name,
                "confidence": round(confidence, 2),
                # You need to populate these based on the breed. 
                # Ideally, have a dictionary/database lookup for breed info.
                "basicInfo": {
                    "milkYield": "High (20-30L)", 
                    "avgHeight": "147 cm",
                    "avgWeight": "580 kg",
                    "advantages": ["High efficiency", "Good temperament"],
                    "disadvantages": ["Heat sensitivity"]
                },
                "advancedInfo": {
                    "lifespan": "12 years",
                    "diet": "Grain & Forage",
                    "origin": "Netherlands",
                    "culturalSignificance": "Global dairy icon",
                    "festivals": "Dairy Expo"
                }
            }
        }
        
        # In a real scenario, you would probably return the image URL/Base64 
        # as well if you want the backend to serve it, 
        # but the frontend uses the local preview for now.

        return jsonify(response_data)

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': 'Prediction failed'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
```

## 4. Hosting Roadmap

Since you are experienced, here is the professional path to hosting this stack:

### Option A: Cloud VPS (DigitalOcean / Linode / AWS EC2) - *Recommended for total control*
1.  **Frontend**: Build the React app (`npm run build`). This creates a `dist` folder.
2.  **Serving**: Configure Nginx to serve the `dist` folder as static files.
3.  **Backend**: Run the Flask app using Gunicorn (`gunicorn -w 4 -b 0.0.0.0:5000 app:app`).
4.  **Proxy**: Configure Nginx to proxy requests from `/api` (or a subdomain) to the Gunicorn socket/port.

### Option B: Platform as a Service (Vercel + Render/Railway)
1.  **Frontend**: Deploy the `frontend` folder to **Vercel** or **Netlify**.
    *   *Note*: You will need to change the `fetch` URL in `App.jsx` from `localhost:5000` to your production backend URL.
2.  **Backend**: Deploy the `backend` folder to **Render**, **Railway**, or **Heroku**.
    *   Add a `requirements.txt` and `Procfile`.

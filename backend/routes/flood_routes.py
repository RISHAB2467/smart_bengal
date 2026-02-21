from flask import Blueprint, request, jsonify
import joblib
import os
from datetime import datetime

bp = Blueprint('flood', __name__)

# Load model (with error handling)
MODEL_PATH = os.path.join(os.path.dirname(__file__), '../models/flood_model.pkl')
try:
    flood_model = joblib.load(MODEL_PATH)
except:
    flood_model = None

@bp.route('/predict', methods=['POST'])
def predict_flood():
    """Predict flood risk based on rainfall and water level data"""
    try:
        data = request.get_json()
        
        if not flood_model:
            # Return mock prediction if model not loaded
            return jsonify({
                'prediction': 'medium_risk',
                'confidence': 0.75,
                'location': data.get('location', 'Unknown'),
                'message': 'Using fallback prediction (model not trained)'
            }), 200
        
        # Extract features
        rainfall = data.get('rainfall_mm', 0)
        water_level = data.get('water_level_m', 0)
        location = data.get('location', 'Unknown')
        
        # Make prediction
        prediction = flood_model.predict([[rainfall, water_level]])
        
        risk_level = 'high_risk' if prediction[0] == 1 else 'low_risk'
        
        return jsonify({
            'prediction': risk_level,
            'location': location,
            'rainfall_mm': rainfall,
            'water_level_m': water_level,
            'timestamp': datetime.utcnow().isoformat()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/history', methods=['GET'])
def get_flood_history():
    """Get historical flood predictions"""
    # Mock data - replace with database query
    history = [
        {
            'id': 1,
            'location': 'Kolkata',
            'date': '2024-01-15',
            'risk': 'high',
            'rainfall_mm': 156.7
        },
        {
            'id': 2,
            'location': 'Howrah',
            'date': '2024-01-14',
            'risk': 'medium',
            'rainfall_mm': 89.3
        }
    ]
    
    return jsonify(history), 200

@bp.route('/alerts', methods=['GET'])
def get_active_alerts():
    """Get active flood alerts"""
    alerts = [
        {
            'location': 'Darjeeling',
            'severity': 'high',
            'message': 'Heavy rainfall expected. Flood risk elevated.',
            'issued_at': '2024-01-20T10:00:00Z'
        }
    ]
    
    return jsonify(alerts), 200

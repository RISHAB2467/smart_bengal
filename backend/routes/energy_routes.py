from flask import Blueprint, request, jsonify
import joblib
import os
from datetime import datetime, timedelta

bp = Blueprint('energy', __name__)

# Load model (with error handling)
MODEL_PATH = os.path.join(os.path.dirname(__file__), '../models/energy_model.pkl')
try:
    energy_model = joblib.load(MODEL_PATH)
except:
    energy_model = None

@bp.route('/current', methods=['GET'])
def get_current_consumption():
    """Get current energy consumption data"""
    # Mock current data
    data = {
        'timestamp': datetime.utcnow().isoformat(),
        'total_consumption_kwh': 87500,
        'total_demand_mw': 1025,
        'total_generation_mw': 1100,
        'zones': [
            {'name': 'North', 'consumption': 22000, 'demand': 260},
            {'name': 'South', 'consumption': 28500, 'demand': 335},
            {'name': 'East', 'consumption': 19000, 'demand': 220},
            {'name': 'West', 'consumption': 18000, 'demand': 210}
        ]
    }
    
    return jsonify(data), 200

@bp.route('/forecast', methods=['POST'])
def forecast_demand():
    """Forecast energy demand for next hours/days"""
    try:
        data = request.get_json()
        hours_ahead = data.get('hours_ahead', 24)
        
        # Mock forecast data
        forecast = []
        base_time = datetime.utcnow()
        
        for i in range(hours_ahead):
            forecast.append({
                'timestamp': (base_time + timedelta(hours=i)).isoformat(),
                'predicted_demand_mw': 1000 + (i % 12) * 50,
                'confidence': 0.85
            })
        
        return jsonify({'forecast': forecast}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/statistics', methods=['GET'])
def get_energy_statistics():
    """Get energy consumption statistics"""
    stats = {
        'daily_average_kwh': 85000,
        'peak_demand_mw': 1200,
        'off_peak_demand_mw': 650,
        'efficiency_percentage': 92.5,
        'renewable_percentage': 15.3
    }
    
    return jsonify(stats), 200

@bp.route('/history', methods=['GET'])
def get_energy_history():
    """Get historical energy data"""
    # Mock historical data
    history = []
    base_time = datetime.utcnow() - timedelta(days=7)
    
    for i in range(168):  # 7 days * 24 hours
        history.append({
            'timestamp': (base_time + timedelta(hours=i)).isoformat(),
            'consumption_kwh': 80000 + (i % 24) * 1000,
            'demand_mw': 950 + (i % 24) * 15
        })
    
    return jsonify(history), 200

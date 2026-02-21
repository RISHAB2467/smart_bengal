from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('traffic', __name__)

@bp.route('/heatmap', methods=['GET'])
def get_traffic_heatmap():
    """Get current traffic data for heatmap visualization"""
    # Mock traffic data with coordinates
    traffic_data = [
        {'location': 'Park Street', 'lat': 22.5546, 'lng': 88.3516, 'congestion': 'high', 'intensity': 0.9},
        {'location': 'Esplanade', 'lat': 22.5697, 'lng': 88.3503, 'congestion': 'medium', 'intensity': 0.6},
        {'location': 'Howrah Bridge', 'lat': 22.5851, 'lng': 88.3476, 'congestion': 'high', 'intensity': 0.95},
        {'location': 'EM Bypass', 'lat': 22.5418, 'lng': 88.4042, 'congestion': 'low', 'intensity': 0.3},
        {'location': 'Salt Lake', 'lat': 22.5726, 'lng': 88.4367, 'congestion': 'low', 'intensity': 0.25},
        {'location': 'Dharmatala', 'lat': 22.5656, 'lng': 88.3516, 'congestion': 'medium', 'intensity': 0.65},
        {'location': 'Sealdah', 'lat': 22.5697, 'lng': 88.3697, 'congestion': 'high', 'intensity': 0.85},
        {'location': 'VIP Road', 'lat': 22.6507, 'lng': 88.4411, 'congestion': 'low', 'intensity': 0.2},
    ]
    
    return jsonify(traffic_data), 200

@bp.route('/location/<location_name>', methods=['GET'])
def get_location_traffic(location_name):
    """Get traffic details for a specific location"""
    # Mock location-specific data
    data = {
        'location': location_name,
        'current_speed_kmh': 25,
        'normal_speed_kmh': 45,
        'vehicle_count': 450,
        'congestion_level': 'medium',
        'estimated_delay_minutes': 8,
        'timestamp': datetime.utcnow().isoformat()
    }
    
    return jsonify(data), 200

@bp.route('/predictions', methods=['POST'])
def predict_traffic():
    """Predict traffic congestion"""
    try:
        data = request.get_json()
        location = data.get('location', 'Unknown')
        time_slot = data.get('time_slot', 'current')
        
        # Mock prediction
        prediction = {
            'location': location,
            'time_slot': time_slot,
            'predicted_congestion': 'medium',
            'confidence': 0.78,
            'recommended_routes': [
                {'route': 'Via EM Bypass', 'eta_minutes': 25},
                {'route': 'Via Park Street', 'eta_minutes': 35}
            ]
        }
        
        return jsonify(prediction), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/statistics', methods=['GET'])
def get_traffic_statistics():
    """Get traffic statistics"""
    stats = {
        'average_speed_kmh': 32.5,
        'total_monitored_locations': 25,
        'high_congestion_areas': 8,
        'accidents_today': 3,
        'peak_hours': ['08:00-10:00', '17:00-20:00']
    }
    
    return jsonify(stats), 200

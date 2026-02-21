from datetime import datetime, timedelta
import json

def calculate_points(action_type, complaint_status=None):
    """Calculate points awarded for user actions"""
    points_map = {
        'submit_complaint': 10,
        'complaint_resolved': 50,
        'complaint_verified': 25,
        'helpful_report': 15
    }
    
    return points_map.get(action_type, 0)

def format_datetime(dt):
    """Format datetime for API response"""
    if isinstance(dt, str):
        return dt
    if isinstance(dt, datetime):
        return dt.isoformat()
    return None

def calculate_distance(lat1, lon1, lat2, lon2):
    """Calculate distance between two coordinates in km"""
    from math import radians, sin, cos, sqrt, atan2
    
    R = 6371  # Earth's radius in km
    
    lat1, lon1, lat2, lon2 = map(radians, [lat1, lon1, lat2, lon2])
    
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    
    a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
    c = 2 * atan2(sqrt(a), sqrt(1-a))
    
    return R * c

def get_congestion_level(vehicle_count, avg_speed):
    """Determine congestion level based on metrics"""
    if avg_speed < 20 or vehicle_count > 400:
        return 'high'
    elif avg_speed < 35 or vehicle_count > 250:
        return 'medium'
    else:
        return 'low'

def get_flood_risk_level(rainfall_mm, water_level_m):
    """Determine flood risk level"""
    if rainfall_mm > 150 or water_level_m > 5:
        return 'critical'
    elif rainfall_mm > 100 or water_level_m > 4:
        return 'high'
    elif rainfall_mm > 50 or water_level_m > 3:
        return 'medium'
    else:
        return 'low'

def validate_complaint_data(data):
    """Validate complaint submission data"""
    required_fields = ['title', 'category', 'description', 'location']
    
    errors = []
    
    for field in required_fields:
        if field not in data or not data[field]:
            errors.append(f'{field} is required')
    
    if 'category' in data:
        valid_categories = [
            'infrastructure', 'sanitation', 'traffic', 'drainage',
            'utilities', 'public_safety', 'environment', 'planning',
            'public_space', 'other'
        ]
        if data['category'] not in valid_categories:
            errors.append('Invalid category')
    
    return errors

def generate_response(success=True, message='', data=None, error=None):
    """Generate standardized API response"""
    response = {
        'success': success,
        'timestamp': datetime.utcnow().isoformat()
    }
    
    if message:
        response['message'] = message
    
    if data is not None:
        response['data'] = data
    
    if error:
        response['error'] = error
    
    return response

def paginate_results(items, page=1, per_page=10):
    """Paginate list of items"""
    start = (page - 1) * per_page
    end = start + per_page
    
    return {
        'items': items[start:end],
        'page': page,
        'per_page': per_page,
        'total': len(items),
        'total_pages': (len(items) + per_page - 1) // per_page
    }

def get_time_slot():
    """Get current time slot (morning, afternoon, evening, night)"""
    hour = datetime.now().hour
    
    if 5 <= hour < 12:
        return 'morning'
    elif 12 <= hour < 17:
        return 'afternoon'
    elif 17 <= hour < 21:
        return 'evening'
    else:
        return 'night'

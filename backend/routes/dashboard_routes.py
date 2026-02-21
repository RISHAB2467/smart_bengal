from flask import Blueprint, jsonify
from datetime import datetime

bp = Blueprint('dashboard', __name__)

@bp.route('/overview', methods=['GET'])
def get_dashboard_overview():
    """Get overview data for admin dashboard"""
    overview = {
        'timestamp': datetime.utcnow().isoformat(),
        'flood_alerts': {
            'active': 2,
            'high_risk_areas': ['Darjeeling', 'North 24 Parganas']
        },
        'energy': {
            'current_demand_mw': 1025,
            'current_generation_mw': 1100,
            'status': 'normal'
        },
        'traffic': {
            'high_congestion_areas': 8,
            'average_speed_kmh': 32.5,
            'total_monitored_points': 25
        },
        'complaints': {
            'total': 156,
            'pending': 42,
            'in_progress': 38,
            'resolved': 76,
            'new_today': 12
        },
        'citizen_engagement': {
            'active_users': 1250,
            'complaints_this_month': 245,
            'average_response_time_hours': 36
        }
    }
    
    return jsonify(overview), 200

@bp.route('/leaderboard', methods=['GET'])
def get_leaderboard():
    """Get citizen leaderboard based on points"""
    leaderboard = [
        {'rank': 1, 'username': 'citizen_hero', 'points': 850, 'complaints_resolved': 42},
        {'rank': 2, 'username': 'civic_warrior', 'points': 720, 'complaints_resolved': 36},
        {'rank': 3, 'username': 'bengal_pride', 'points': 680, 'complaints_resolved': 34},
        {'rank': 4, 'username': 'city_guardian', 'points': 590, 'complaints_resolved': 29},
        {'rank': 5, 'username': 'street_savior', 'points': 540, 'complaints_resolved': 27},
        {'rank': 6, 'username': 'kolkata_cares', 'points': 480, 'complaints_resolved': 24},
        {'rank': 7, 'username': 'clean_city', 'points': 420, 'complaints_resolved': 21},
        {'rank': 8, 'username': 'eco_defender', 'points': 380, 'complaints_resolved': 19},
        {'rank': 9, 'username': 'green_Bengal', 'points': 340, 'complaints_resolved': 17},
        {'rank': 10, 'username': 'traffic_helper', 'points': 310, 'complaints_resolved': 15}
    ]
    
    return jsonify(leaderboard), 200

@bp.route('/analytics', methods=['GET'])
def get_analytics():
    """Get analytics data for charts and graphs"""
    analytics = {
        'complaints_by_category': [
            {'category': 'infrastructure', 'count': 45},
            {'category': 'sanitation', 'count': 38},
            {'category': 'traffic', 'count': 32},
            {'category': 'drainage', 'count': 28},
            {'category': 'utilities', 'count': 13}
        ],
        'complaints_trend': [
            {'month': 'Jan', 'count': 120},
            {'month': 'Feb', 'count': 145},
            {'month': 'Mar', 'count': 132},
            {'month': 'Apr', 'count': 156},
            {'month': 'May', 'count': 142}
        ],
        'resolution_rate': {
            'percentage': 68.5,
            'average_time_hours': 42
        },
        'user_engagement': {
            'daily_active_users': [120, 145, 132, 156, 142, 138, 125],
            'labels': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        }
    }
    
    return jsonify(analytics), 200

@bp.route('/alerts', methods=['GET'])
def get_system_alerts():
    """Get system-wide alerts and notifications"""
    alerts = [
        {
            'type': 'flood',
            'severity': 'high',
            'message': 'Heavy rainfall expected in Darjeeling',
            'timestamp': '2024-01-20T10:00:00Z'
        },
        {
            'type': 'energy',
            'severity': 'medium',
            'message': 'Peak demand expected between 18:00-20:00',
            'timestamp': '2024-01-20T15:00:00Z'
        },
        {
            'type': 'traffic',
            'severity': 'low',
            'message': 'Road maintenance on EM Bypass scheduled',
            'timestamp': '2024-01-20T08:00:00Z'
        }
    ]
    
    return jsonify(alerts), 200

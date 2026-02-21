from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('complaints', __name__)

# Mock database
complaints_db = []
complaint_id_counter = 1

@bp.route('/', methods=['GET'])
def get_all_complaints():
    """Get all complaints with optional filtering"""
    status = request.args.get('status')
    category = request.args.get('category')
    
    filtered = complaints_db
    
    if status:
        filtered = [c for c in filtered if c['status'] == status]
    if category:
        filtered = [c for c in filtered if c['category'] == category]
    
    return jsonify(filtered), 200

@bp.route('/', methods=['POST'])
def submit_complaint():
    """Submit a new complaint"""
    global complaint_id_counter
    
    try:
        data = request.get_json()
        
        complaint = {
            'id': complaint_id_counter,
            'user_id': data.get('user_id', 1),
            'title': data.get('title'),
            'category': data.get('category'),
            'description': data.get('description'),
            'location': data.get('location'),
            'latitude': data.get('latitude'),
            'longitude': data.get('longitude'),
            'status': 'pending',
            'priority': data.get('priority', 'medium'),
            'submitted_at': datetime.utcnow().isoformat(),
            'resolved_at': None
        }
        
        complaints_db.append(complaint)
        complaint_id_counter += 1
        
        return jsonify({
            'message': 'Complaint submitted successfully',
            'complaint': complaint,
            'points_awarded': 10
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<int:complaint_id>', methods=['GET'])
def get_complaint(complaint_id):
    """Get a specific complaint"""
    complaint = next((c for c in complaints_db if c['id'] == complaint_id), None)
    
    if not complaint:
        return jsonify({'error': 'Complaint not found'}), 404
    
    return jsonify(complaint), 200

@bp.route('/<int:complaint_id>', methods=['PUT'])
def update_complaint(complaint_id):
    """Update complaint status (admin only)"""
    try:
        complaint = next((c for c in complaints_db if c['id'] == complaint_id), None)
        
        if not complaint:
            return jsonify({'error': 'Complaint not found'}), 404
        
        data = request.get_json()
        
        if 'status' in data:
            complaint['status'] = data['status']
            if data['status'] == 'resolved':
                complaint['resolved_at'] = datetime.utcnow().isoformat()
        
        if 'priority' in data:
            complaint['priority'] = data['priority']
        
        if 'admin_notes' in data:
            complaint['admin_notes'] = data['admin_notes']
        
        return jsonify({
            'message': 'Complaint updated successfully',
            'complaint': complaint
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/categories', methods=['GET'])
def get_categories():
    """Get available complaint categories"""
    categories = [
        'infrastructure',
        'sanitation',
        'traffic',
        'drainage',
        'utilities',
        'public_safety',
        'environment',
        'planning',
        'public_space',
        'other'
    ]
    
    return jsonify(categories), 200

@bp.route('/statistics', methods=['GET'])
def get_complaint_statistics():
    """Get complaint statistics"""
    stats = {
        'total': len(complaints_db),
        'pending': len([c for c in complaints_db if c['status'] == 'pending']),
        'in_progress': len([c for c in complaints_db if c['status'] == 'in_progress']),
        'resolved': len([c for c in complaints_db if c['status'] == 'resolved']),
        'avg_resolution_time_hours': 48
    }
    
    return jsonify(stats), 200

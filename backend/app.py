from flask import Flask, jsonify
from flask_cors import CORS
from database.db_config import init_db
from routes import flood_routes, energy_routes, traffic_routes, complaint_routes, dashboard_routes

app = Flask(__name__)
CORS(app)

# Configuration
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///smart_bengal.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize database
init_db(app)

# Register blueprints
app.register_blueprint(flood_routes.bp, url_prefix='/api/flood')
app.register_blueprint(energy_routes.bp, url_prefix='/api/energy')
app.register_blueprint(traffic_routes.bp, url_prefix='/api/traffic')
app.register_blueprint(complaint_routes.bp, url_prefix='/api/complaints')
app.register_blueprint(dashboard_routes.bp, url_prefix='/api/dashboard')

@app.route('/')
def home():
    return jsonify({
        'message': 'Smart Bengal API',
        'version': '1.0.0',
        'endpoints': {
            'flood': '/api/flood',
            'energy': '/api/energy',
            'traffic': '/api/traffic',
            'complaints': '/api/complaints',
            'dashboard': '/api/dashboard'
        }
    })

@app.route('/health')
def health():
    return jsonify({'status': 'healthy'}), 200

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

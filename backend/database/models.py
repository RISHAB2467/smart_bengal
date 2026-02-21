from database.db_config import db
from datetime import datetime

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default='citizen')
    points = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    complaints = db.relationship('Complaint', backref='user', lazy=True)

class Complaint(db.Model):
    __tablename__ = 'complaints'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50), nullable=False)
    description = db.Column(db.Text, nullable=False)
    location = db.Column(db.String(200))
    latitude = db.Column(db.Float)
    longitude = db.Column(db.Float)
    status = db.Column(db.String(20), default='pending')
    priority = db.Column(db.String(20), default='medium')
    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)
    resolved_at = db.Column(db.DateTime)
    admin_notes = db.Column(db.Text)

class FloodPrediction(db.Model):
    __tablename__ = 'flood_predictions'
    
    id = db.Column(db.Integer, primary_key=True)
    location = db.Column(db.String(100), nullable=False)
    prediction_date = db.Column(db.Date, nullable=False)
    rainfall_mm = db.Column(db.Float)
    water_level_m = db.Column(db.Float)
    flood_risk = db.Column(db.String(20))
    confidence = db.Column(db.Float)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class EnergyData(db.Model):
    __tablename__ = 'energy_data'
    
    id = db.Column(db.Integer, primary_key=True)
    timestamp = db.Column(db.DateTime, nullable=False)
    zone = db.Column(db.String(50), nullable=False)
    consumption_kwh = db.Column(db.Float, nullable=False)
    demand_mw = db.Column(db.Float, nullable=False)
    generation_mw = db.Column(db.Float, nullable=False)
    temperature_c = db.Column(db.Float)

class TrafficData(db.Model):
    __tablename__ = 'traffic_data'
    
    id = db.Column(db.Integer, primary_key=True)
    timestamp = db.Column(db.DateTime, nullable=False)
    location = db.Column(db.String(100), nullable=False)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    vehicle_count = db.Column(db.Integer)
    avg_speed_kmh = db.Column(db.Float)
    congestion_level = db.Column(db.String(20))

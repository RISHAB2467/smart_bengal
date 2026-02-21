import pandas as pd
import numpy as np
from datetime import datetime

def preprocess_rainfall_data(df):
    """Preprocess rainfall data for flood prediction"""
    # Handle missing values
    df = df.fillna(method='ffill')
    
    # Convert date column to datetime
    if 'date' in df.columns:
        df['date'] = pd.to_datetime(df['date'])
    
    # Extract time features
    df['month'] = df['date'].dt.month
    df['day_of_year'] = df['date'].dt.dayofyear
    
    return df

def preprocess_traffic_data(df):
    """Preprocess traffic data"""
    # Handle missing values
    df = df.fillna(0)
    
    # Convert timestamp
    if 'timestamp' in df.columns:
        df['timestamp'] = pd.to_datetime(df['timestamp'])
        df['hour'] = df['timestamp'].dt.hour
        df['day_of_week'] = df['timestamp'].dt.dayofweek
    
    # Normalize vehicle count
    if 'vehicle_count' in df.columns:
        df['vehicle_count_normalized'] = (df['vehicle_count'] - df['vehicle_count'].mean()) / df['vehicle_count'].std()
    
    return df

def preprocess_energy_data(df):
    """Preprocess energy consumption data"""
    # Handle missing values
    df = df.fillna(method='ffill')
    
    # Convert timestamp
    if 'timestamp' in df.columns:
        df['timestamp'] = pd.to_datetime(df['timestamp'])
        df['hour'] = df['timestamp'].dt.hour
        df['day_of_week'] = df['timestamp'].dt.dayofweek
        df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)
    
    # Calculate efficiency
    if 'consumption_kwh' in df.columns and 'generation_mw' in df.columns:
        df['efficiency'] = df['consumption_kwh'] / (df['generation_mw'] * 1000)
    
    return df

def preprocess_complaint_text(text):
    """Preprocess complaint text for classification"""
    # Convert to lowercase
    text = text.lower()
    
    # Remove special characters
    import re
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    
    # Remove extra whitespace
    text = ' '.join(text.split())
    
    return text

def normalize_location(location_name):
    """Normalize location names"""
    location_name = location_name.strip().title()
    
    # Common variations
    replacements = {
        'Kol': 'Kolkata',
        'Cal': 'Kolkata',
        'Calcutta': 'Kolkata'
    }
    
    for old, new in replacements.items():
        if location_name.startswith(old):
            location_name = location_name.replace(old, new)
    
    return location_name

def extract_features(data, feature_type='flood'):
    """Extract features for ML models"""
    if feature_type == 'flood':
        return np.array([
            data.get('rainfall_mm', 0),
            data.get('water_level_m', 0)
        ]).reshape(1, -1)
    
    elif feature_type == 'traffic':
        return np.array([
            data.get('vehicle_count', 0),
            data.get('avg_speed_kmh', 0),
            data.get('hour', 0),
            data.get('day_of_week', 0)
        ]).reshape(1, -1)
    
    elif feature_type == 'energy':
        return np.array([
            data.get('consumption_kwh', 0),
            data.get('temperature_c', 20),
            data.get('hour', 0),
            data.get('day_of_week', 0)
        ]).reshape(1, -1)
    
    return None

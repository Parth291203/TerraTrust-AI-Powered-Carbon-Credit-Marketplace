from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
import joblib
import os
import json
from werkzeug.security import generate_password_hash, check_password_hash
import uuid
from io import BytesIO
import matplotlib.pyplot as plt
import seaborn as sns
import requests
from cosmpy.aerial.client import LedgerClient
from cosmpy.aerial.wallet import LocalWallet
from cosmpy.crypto.keypairs import PrivateKey

app = Flask(__name__)
CORS(app)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///terratrust.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'terratrust-secret-key-2025'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=30)

# Andromeda OS Configuration
ANDROMEDA_RPC_URL = "https://rpc.andromeda-1.andromeda.io:443"
ANDROMEDA_CHAIN_ID = "andromeda-1"
ANDROMEDA_DENOM = "uandr"

# Cosmos SDK Configuration
COSMOS_RPC_URL = "https://rpc.cosmos.network:443"
COSMOS_CHAIN_ID = "cosmoshub-4"

db = SQLAlchemy(app)
jwt = JWTManager(app)

# Database Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(50), default='user')  # admin, power, limited, guest
    wallet_address = db.Column(db.String(255))  # Cosmos/Andromeda wallet address
    cosmos_address = db.Column(db.String(255))  # Cosmos Hub address
    andromeda_address = db.Column(db.String(255))  # Andromeda OS address
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class CarbonCredit(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    token_id = db.Column(db.String(100), unique=True, nullable=False)
    owner_address = db.Column(db.String(255), nullable=False)
    project_name = db.Column(db.String(200), nullable=False)
    carbon_amount = db.Column(db.Float, nullable=False)  # tonnes CO2
    price_per_ton = db.Column(db.Float, nullable=False)
    total_value = db.Column(db.Float, nullable=False)
    verification_status = db.Column(db.String(50), default='pending')  # pending, verified, rejected
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    expires_at = db.Column(db.DateTime)
    is_listed = db.Column(db.Boolean, default=False)
    
class MarketplaceListing(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    carbon_credit_id = db.Column(db.Integer, db.ForeignKey('carbon_credit.id'), nullable=False)
    seller_address = db.Column(db.String(255), nullable=False)
    asking_price = db.Column(db.Float, nullable=False)
    quantity_available = db.Column(db.Float, nullable=False)
    listing_type = db.Column(db.String(50), default='fixed')  # fixed, auction, bundle
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    expires_at = db.Column(db.DateTime)
    is_active = db.Column(db.Boolean, default=True)

class Transaction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    tx_hash = db.Column(db.String(255), unique=True, nullable=False)
    from_address = db.Column(db.String(255), nullable=False)
    to_address = db.Column(db.String(255), nullable=False)
    carbon_credit_id = db.Column(db.Integer, db.ForeignKey('carbon_credit.id'))
    amount = db.Column(db.Float, nullable=False)
    fee = db.Column(db.Float, default=0.0)
    status = db.Column(db.String(50), default='pending')  # pending, confirmed, failed
    block_height = db.Column(db.Integer)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

class Wallet(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    address = db.Column(db.String(255), unique=True, nullable=False)
    chain_type = db.Column(db.String(50), nullable=False)  # cosmos, andromeda
    balance = db.Column(db.Float, default=0.0)
    staked_amount = db.Column(db.Float, default=0.0)
    delegated_to = db.Column(db.String(255))  # validator address
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
class EnvironmentalData(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    station_id = db.Column(db.String(100), nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    data_type = db.Column(db.String(50), nullable=False)  # water, air, soil, energy
    value = db.Column(db.Float, nullable=False)
    unit = db.Column(db.String(20), nullable=False)
    coordinates = db.Column(db.String(100))  # lat,lon
    is_compliant = db.Column(db.Boolean, default=True)
    threshold_value = db.Column(db.Float)
    
class TrueCostCalculation(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    calculation_id = db.Column(db.String(100), unique=True, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    financial_cost = db.Column(db.Float, nullable=False)
    environmental_cost = db.Column(db.Float, nullable=False)
    risk_cost = db.Column(db.Float, nullable=False)
    total_true_cost = db.Column(db.Float, nullable=False)
    carbon_footprint_scope1 = db.Column(db.Float, default=0)
    carbon_footprint_scope2 = db.Column(db.Float, default=0)
    carbon_footprint_scope3 = db.Column(db.Float, default=0)
    calculation_date = db.Column(db.DateTime, default=datetime.utcnow)
    parameters = db.Column(db.Text)  # JSON string of calculation parameters
    
class CarbonCredit(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    credit_id = db.Column(db.String(100), unique=True, nullable=False)
    issuer = db.Column(db.String(200), nullable=False)
    project_type = db.Column(db.String(100), nullable=False)
    tons_co2 = db.Column(db.Float, nullable=False)
    verification_status = db.Column(db.String(50), default='pending')
    price_per_ton = db.Column(db.Float, nullable=False)
    issue_date = db.Column(db.DateTime, default=datetime.utcnow)
    retirement_date = db.Column(db.DateTime)
    blockchain_hash = db.Column(db.String(255))
    
class ComplianceAlert(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    alert_id = db.Column(db.String(100), unique=True, nullable=False)
    data_source = db.Column(db.String(100), nullable=False)
    alert_type = db.Column(db.String(50), nullable=False)  # exceedance, trend, anomaly
    severity = db.Column(db.String(20), default='medium')  # low, medium, high, critical
    message = db.Column(db.Text, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    resolved = db.Column(db.Boolean, default=False)
    
class AuditTrail(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    action = db.Column(db.String(100), nullable=False)
    resource = db.Column(db.String(100), nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    details = db.Column(db.Text)

# Initialize ML Models
class TrueCostModel:
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.scaler = StandardScaler()
        self.is_trained = False
        
    def train_model(self, training_data=None):
        """Train the True Cost calculation model"""
        if training_data is None:
            # Generate synthetic training data for demo
            np.random.seed(42)
            n_samples = 1000
            
            # Features: energy_cost, water_usage, waste_generation, carbon_emissions, risk_score
            X = np.random.rand(n_samples, 5) * [10000, 1000, 500, 100, 10]
            
            # True cost calculation (simplified)
            y = (X[:, 0] * 1.2 +  # financial cost multiplier
                 X[:, 1] * 0.5 +  # water cost
                 X[:, 2] * 2.0 +  # waste cost
                 X[:, 3] * 50 +   # carbon cost
                 X[:, 4] * 1000)  # risk cost
            
            X_scaled = self.scaler.fit_transform(X)
            self.model.fit(X_scaled, y)
            self.is_trained = True
            
    def calculate_true_cost(self, financial_cost, water_usage, waste_gen, carbon_emissions, risk_score):
        """Calculate True Cost using the trained model"""
        if not self.is_trained:
            self.train_model()
            
        features = np.array([[financial_cost, water_usage, waste_gen, carbon_emissions, risk_score]])
        features_scaled = self.scaler.transform(features)
        true_cost = self.model.predict(features_scaled)[0]
        
        return {
            'total_true_cost': float(true_cost),
            'financial_cost': float(financial_cost),
            'environmental_cost': float(water_usage * 0.5 + waste_gen * 2.0 + carbon_emissions * 50),
            'risk_cost': float(risk_score * 1000),
            'breakdown': {
                'water_impact': float(water_usage * 0.5),
                'waste_impact': float(waste_gen * 2.0),
                'carbon_impact': float(carbon_emissions * 50),
                'risk_impact': float(risk_score * 1000)
            }
        }

# Initialize models
true_cost_model = TrueCostModel()

# Helper Functions
def create_audit_log(user_id, action, resource, details=None):
    """Create an audit log entry"""
    audit = AuditTrail(
        user_id=user_id,
        action=action,
        resource=resource,
        details=details
    )
    db.session.add(audit)
    db.session.commit()

def check_compliance_thresholds(data_type, value):
    """Check if environmental data exceeds compliance thresholds"""
    thresholds = {
        'air_quality': 50,  # PM2.5 µg/m³
        'water_ph': 8.5,
        'noise_level': 70,  # dB
        'co2_ppm': 400,
        'temperature': 35   # °C
    }
    
    threshold = thresholds.get(data_type)
    if threshold and value > threshold:
        return False, threshold
    return True, threshold

def generate_compliance_alert(data_source, alert_type, message, severity='medium'):
    """Generate a compliance alert"""
    alert = ComplianceAlert(
        alert_id=str(uuid.uuid4()),
        data_source=data_source,
        alert_type=alert_type,
        severity=severity,
        message=message
    )
    db.session.add(alert)
    db.session.commit()
    return alert

# API Routes

@app.route('/api/register', methods=['POST'])
def register():
    """User registration"""
    data = request.get_json()
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already registered'}), 400
    
    user = User(
        email=data['email'],
        password_hash=generate_password_hash(data['password']),
        role=data.get('role', 'user')
    )
    
    db.session.add(user)
    db.session.commit()
    
    return jsonify({'message': 'User registered successfully'}), 201

@app.route('/api/login', methods=['POST'])
def login():
    """User login"""
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    
    if user and check_password_hash(user.password_hash, data['password']):
        access_token = create_access_token(identity=user.id)
        return jsonify({
            'access_token': access_token,
            'user': {
                'id': user.id,
                'email': user.email,
                'role': user.role
            }
        })
    
    return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/api/environmental-data', methods=['POST'])
@jwt_required()
def submit_environmental_data():
    """Submit environmental monitoring data"""
    data = request.get_json()
    user_id = get_jwt_identity()
    
    # Check compliance
    is_compliant, threshold = check_compliance_thresholds(data['data_type'], data['value'])
    
    env_data = EnvironmentalData(
        station_id=data['station_id'],
        data_type=data['data_type'],
        value=data['value'],
        unit=data['unit'],
        coordinates=data.get('coordinates'),
        is_compliant=is_compliant,
        threshold_value=threshold
    )
    
    db.session.add(env_data)
    
    # Generate alert if non-compliant
    if not is_compliant:
        alert_message = f"Environmental exceedance detected: {data['data_type']} value {data['value']} {data['unit']} exceeds threshold {threshold} {data['unit']}"
        generate_compliance_alert(
            data_source=data['station_id'],
            alert_type='exceedance',
            message=alert_message,
            severity='high'
        )
    
    db.session.commit()
    create_audit_log(user_id, 'CREATE', 'environmental_data', f"Station: {data['station_id']}")
    
    return jsonify({
        'message': 'Environmental data submitted successfully',
        'is_compliant': is_compliant,
        'threshold_exceeded': not is_compliant
    }), 201

@app.route('/api/environmental-data', methods=['GET'])
@jwt_required()
def get_environmental_data():
    """Get environmental monitoring data"""
    station_id = request.args.get('station_id')
    data_type = request.args.get('data_type')
    start_date = request.args.get('start_date')
    end_date = request.args.get('end_date')
    
    query = EnvironmentalData.query
    
    if station_id:
        query = query.filter_by(station_id=station_id)
    if data_type:
        query = query.filter_by(data_type=data_type)
    if start_date:
        query = query.filter(EnvironmentalData.timestamp >= datetime.fromisoformat(start_date))
    if end_date:
        query = query.filter(EnvironmentalData.timestamp <= datetime.fromisoformat(end_date))
    
    data = query.order_by(EnvironmentalData.timestamp.desc()).limit(100).all()
    
    return jsonify([{
        'id': d.id,
        'station_id': d.station_id,
        'timestamp': d.timestamp.isoformat(),
        'data_type': d.data_type,
        'value': d.value,
        'unit': d.unit,
        'coordinates': d.coordinates,
        'is_compliant': d.is_compliant,
        'threshold_value': d.threshold_value
    } for d in data])

@app.route('/api/true-cost/calculate', methods=['POST'])
@jwt_required()
def calculate_true_cost():
    """Calculate True Cost for a project or asset"""
    data = request.get_json()
    user_id = get_jwt_identity()
    
    # Extract parameters
    financial_cost = data.get('financial_cost', 0)
    water_usage = data.get('water_usage', 0)
    waste_generation = data.get('waste_generation', 0)
    carbon_emissions = data.get('carbon_emissions', 0)
    risk_score = data.get('risk_score', 0)
    
    # Calculate True Cost
    result = true_cost_model.calculate_true_cost(
        financial_cost, water_usage, waste_generation, carbon_emissions, risk_score
    )
    
    # Calculate carbon footprint by scope
    scope1 = carbon_emissions * 0.4  # Direct emissions
    scope2 = carbon_emissions * 0.3  # Energy indirect
    scope3 = carbon_emissions * 0.3  # Other indirect
    
    # Save calculation
    calculation = TrueCostCalculation(
        calculation_id=str(uuid.uuid4()),
        user_id=user_id,
        financial_cost=result['financial_cost'],
        environmental_cost=result['environmental_cost'],
        risk_cost=result['risk_cost'],
        total_true_cost=result['total_true_cost'],
        carbon_footprint_scope1=scope1,
        carbon_footprint_scope2=scope2,
        carbon_footprint_scope3=scope3,
        parameters=json.dumps(data)
    )
    
    db.session.add(calculation)
    db.session.commit()
    
    create_audit_log(user_id, 'CREATE', 'true_cost_calculation', f"Calculation ID: {calculation.calculation_id}")
    
    result.update({
        'calculation_id': calculation.calculation_id,
        'carbon_footprint': {
            'scope1': scope1,
            'scope2': scope2,
            'scope3': scope3,
            'total': scope1 + scope2 + scope3
        }
    })
    
    return jsonify(result)

@app.route('/api/true-cost/predictions', methods=['POST'])
@jwt_required()
def predict_true_cost_trends():
    """Generate predictive analytics for True Cost trends"""
    data = request.get_json()
    
    # Generate sample predictions (in real implementation, use time series models)
    periods = data.get('periods', 12)  # months
    base_cost = data.get('base_true_cost', 100000)
    
    predictions = []
    for i in range(periods):
        # Simulate trend with some noise
        trend_factor = 1 + (i * 0.02)  # 2% monthly increase
        noise = np.random.normal(0, 0.05)  # 5% noise
        predicted_cost = base_cost * trend_factor * (1 + noise)
        
        predictions.append({
            'period': i + 1,
            'predicted_true_cost': float(predicted_cost),
            'confidence_interval': [
                float(predicted_cost * 0.9),
                float(predicted_cost * 1.1)
            ]
        })
    
    return jsonify({
        'predictions': predictions,
        'trends': {
            'direction': 'increasing',
            'rate': '2% monthly',
            'key_drivers': ['inflation', 'environmental_regulations', 'resource_scarcity']
        }
    })

@app.route('/api/carbon-credits', methods=['POST'])
@jwt_required()
def create_carbon_credit():
    """Create a new carbon credit"""
    data = request.get_json()
    user_id = get_jwt_identity()
    
    credit = CarbonCredit(
        credit_id=str(uuid.uuid4()),
        issuer=data['issuer'],
        project_type=data['project_type'],
        tons_co2=data['tons_co2'],
        price_per_ton=data['price_per_ton'],
        verification_status='pending'
    )
    
    db.session.add(credit)
    db.session.commit()
    
    create_audit_log(user_id, 'CREATE', 'carbon_credit', f"Credit ID: {credit.credit_id}")
    
    return jsonify({
        'credit_id': credit.credit_id,
        'message': 'Carbon credit created successfully'
    }), 201

@app.route('/api/carbon-credits', methods=['GET'])
@jwt_required()
def get_carbon_credits():
    """Get carbon credits"""
    credits = CarbonCredit.query.all()
    
    return jsonify([{
        'credit_id': c.credit_id,
        'issuer': c.issuer,
        'project_type': c.project_type,
        'tons_co2': c.tons_co2,
        'verification_status': c.verification_status,
        'price_per_ton': c.price_per_ton,
        'issue_date': c.issue_date.isoformat(),
        'retirement_date': c.retirement_date.isoformat() if c.retirement_date else None
    } for c in credits])

@app.route('/api/compliance/alerts', methods=['GET'])
@jwt_required()
def get_compliance_alerts():
    """Get compliance alerts"""
    alerts = ComplianceAlert.query.filter_by(resolved=False).order_by(ComplianceAlert.timestamp.desc()).all()
    
    return jsonify([{
        'alert_id': a.alert_id,
        'data_source': a.data_source,
        'alert_type': a.alert_type,
        'severity': a.severity,
        'message': a.message,
        'timestamp': a.timestamp.isoformat(),
        'resolved': a.resolved
    } for a in alerts])

@app.route('/api/compliance/alerts/<alert_id>/resolve', methods=['PUT'])
@jwt_required()
def resolve_alert(alert_id):
    """Resolve a compliance alert"""
    user_id = get_jwt_identity()
    alert = ComplianceAlert.query.filter_by(alert_id=alert_id).first()
    
    if not alert:
        return jsonify({'error': 'Alert not found'}), 404
    
    alert.resolved = True
    db.session.commit()
    
    create_audit_log(user_id, 'UPDATE', 'compliance_alert', f"Resolved alert: {alert_id}")
    
    return jsonify({'message': 'Alert resolved successfully'})

@app.route('/api/reports/environmental', methods=['GET'])
@jwt_required()
def generate_environmental_report():
    """Generate comprehensive environmental report"""
    start_date = request.args.get('start_date', (datetime.now() - timedelta(days=30)).isoformat())
    end_date = request.args.get('end_date', datetime.now().isoformat())
    
    # Get environmental data
    data = EnvironmentalData.query.filter(
        EnvironmentalData.timestamp.between(start_date, end_date)
    ).all()
    
    # Calculate statistics
    df = pd.DataFrame([{
        'data_type': d.data_type,
        'value': d.value,
        'is_compliant': d.is_compliant,
        'timestamp': d.timestamp
    } for d in data])
    
    if not df.empty:
        stats = df.groupby('data_type').agg({
            'value': ['mean', 'min', 'max', 'std'],
            'is_compliant': 'sum'
        }).round(2)
        
        compliance_rate = (df['is_compliant'].sum() / len(df)) * 100
    else:
        stats = {}
        compliance_rate = 100
    
    # Get compliance alerts
    alerts = ComplianceAlert.query.filter(
        ComplianceAlert.timestamp.between(start_date, end_date)
    ).all()
    
    alert_summary = {}
    for alert in alerts:
        severity = alert.severity
        alert_summary[severity] = alert_summary.get(severity, 0) + 1
    
    return jsonify({
        'report_period': {
            'start_date': start_date,
            'end_date': end_date
        },
        'data_points_collected': len(data),
        'compliance_rate': compliance_rate,
        'environmental_statistics': stats.to_dict() if not df.empty else {},
        'alert_summary': alert_summary,
        'recommendations': [
            'Increase monitoring frequency for air quality measurements',
            'Implement preventive measures for water pH control',
            'Regular calibration of environmental sensors recommended'
        ]
    })

@app.route('/api/reports/dashboard', methods=['GET'])
@jwt_required()
def get_dashboard_data():
    """Get real-time dashboard data"""
    
    # Recent environmental data
    recent_data = EnvironmentalData.query.filter(
        EnvironmentalData.timestamp >= datetime.now() - timedelta(hours=24)
    ).all()
    
    # Recent True Cost calculations
    recent_calculations = TrueCostCalculation.query.filter(
        TrueCostCalculation.calculation_date >= datetime.now() - timedelta(days=7)
    ).all()
    
    # Active alerts
    active_alerts = ComplianceAlert.query.filter_by(resolved=False).count()
    
    # Carbon credits
    total_credits = CarbonCredit.query.filter_by(verification_status='verified').count()
    
    return jsonify({
        'real_time_metrics': {
            'environmental_data_points_24h': len(recent_data),
            'compliance_rate_24h': (sum(1 for d in recent_data if d.is_compliant) / len(recent_data) * 100) if recent_data else 100,
            'active_alerts': active_alerts,
            'total_verified_credits': total_credits
        },
        'recent_calculations': [{
            'calculation_id': c.calculation_id,
            'total_true_cost': c.total_true_cost,
            'calculation_date': c.calculation_date.isoformat()
        } for c in recent_calculations[:5]],
        'trend_indicators': {
            'cost_trend': 'increasing',
            'compliance_trend': 'stable',
            'carbon_reduction': '5.2% this month'
        }
    })

@app.route('/api/scenario-modeling', methods=['POST'])
@jwt_required()
def run_scenario_modeling():
    """Run scenario modeling for sustainability strategies"""
    data = request.get_json()
    
    scenarios = data.get('scenarios', [])
    results = []
    
    for scenario in scenarios:
        # Simulate scenario impact
        baseline_cost = scenario.get('baseline_true_cost', 100000)
        strategy = scenario.get('strategy', {})
        
        # Calculate impact based on strategy
        cost_reduction = 0
        if strategy.get('renewable_energy'):
            cost_reduction += 0.15  # 15% reduction
        if strategy.get('waste_reduction'):
            cost_reduction += 0.10  # 10% reduction
        if strategy.get('water_conservation'):
            cost_reduction += 0.08  # 8% reduction
        
        projected_cost = baseline_cost * (1 - cost_reduction)
        carbon_reduction = cost_reduction * 100 * 2  # Simplified carbon impact
        
        results.append({
            'scenario_name': scenario.get('name', 'Unnamed Scenario'),
            'baseline_true_cost': baseline_cost,
            'projected_true_cost': projected_cost,
            'cost_savings': baseline_cost - projected_cost,
            'carbon_reduction_tons': carbon_reduction,
            'implementation_timeline': scenario.get('timeline', '12 months'),
            'feasibility_score': np.random.uniform(0.6, 0.95)  # Simplified feasibility
        })
    
    return jsonify({
        'scenario_results': results,
        'recommendations': [
            'Prioritize renewable energy transition for maximum impact',
            'Implement waste reduction strategies as quick wins',
            'Consider phased approach for large-scale changes'
        ]
    })

# Initialize database
@app.before_first_request
def create_tables():
    db.create_all()
    
    # Create default admin user if not exists
    if not User.query.filter_by(email='admin@terratrust.com').first():
        admin = User(
            email='admin@terratrust.com',
            password_hash=generate_password_hash('admin123'),
            role='admin'
        )
        db.session.add(admin)
        db.session.commit()

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        
        # Create default admin user if not exists
        if not User.query.filter_by(email='admin@terratrust.com').first():
            admin = User(
                email='admin@terratrust.com',
                password_hash=generate_password_hash('admin123'),
                role='admin'
            )
            db.session.add(admin)
            db.session.commit()
            print("Created default admin user: admin@terratrust.com / admin123")
    
    app.run(debug=True, host='0.0.0.0', port=5000)

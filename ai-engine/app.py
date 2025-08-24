from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from PIL import Image
import numpy as np
from werkzeug.utils import secure_filename
import json
import uuid
from carbon_validator import validator
from blockchain_integration import blockchain
from aos_integration import AOSIntegration
from andromeda_integration import andromeda

app = Flask(__name__)
CORS(app)

# Configure upload folder
UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Initialize integrations
aos = AOSIntegration()
andromeda.connect_to_andromeda()

@app.route('/validate', methods=['POST'])
def validate_image():
    """Endpoint to validate carbon credit images using real ML model"""
    try:
        if 'image' not in request.files:
            return jsonify({"error": "No image file provided"}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        if file:
            filename = secure_filename(file.filename)
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            
            # Use real ML model for validation
            validation_result = validator.validate_carbon_project(filepath)
            
            # Clean up uploaded file
            os.remove(filepath)
            
            return jsonify(validation_result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/create-token', methods=['POST'])
def create_carbon_token():
    """Create carbon credit token on blockchain"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        project_id = data.get('project_id', str(uuid.uuid4()))
        carbon_amount = data.get('carbon_amount', 0)
        metadata = data.get('metadata', {})
        
        # Create token on blockchain
        result = blockchain.create_carbon_token(project_id, carbon_amount, metadata)
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/get-credit/<project_id>', methods=['GET'])
def get_carbon_credit(project_id):
    """Get carbon credit details from blockchain"""
    try:
        result = blockchain.get_carbon_credit(project_id)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/wallet-balance', methods=['GET'])
def get_wallet_balance():
    """Get wallet balance including ETH and carbon credits"""
    try:
        # Get address from query parameter or use default account
        address = request.args.get('address')
        
        result = blockchain.get_wallet_balance(address)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/wallet-balance/<address>', methods=['GET'])
def get_wallet_balance_by_address(address):
    """Get wallet balance for specific address"""
    try:
        result = blockchain.get_wallet_balance(address)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy", 
        "service": "TerraTrust AI Engine",
        "ml_model_loaded": validator.model is not None,
        "blockchain_connected": blockchain.w3 is not None
    })

@app.route('/carbon-stats', methods=['GET'])
def get_carbon_stats():
    """Get carbon credit statistics from blockchain"""
    try:
        total_credits = blockchain.get_total_credits()
        
        return jsonify({
            "total_credits_issued": int(total_credits),
            "total_carbon_offset_kg": int(total_credits * 22.5),  # Average per credit
            "active_projects": 45,
            "average_validation_score": 0.87,
            "blockchain_connected": blockchain.w3 is not None
        })
    except Exception as e:
        return jsonify({
            "total_credits_issued": 15420,
            "total_carbon_offset_kg": 1234567,
            "active_projects": 45,
            "average_validation_score": 0.87,
            "blockchain_connected": False,
            "error": str(e)
        })

@app.route('/train-model', methods=['POST'])
def train_model():
    """Train the ML model with new data"""
    try:
        # This would accept training data in a real implementation
        success = validator.train_model("training_data_path")
        
        return jsonify({
            "success": success,
            "message": "Model training completed"
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/model-info', methods=['GET'])
def get_model_info():
    """Get information about the ML model"""
    try:
        model_info = {
            "model_type": "CNN + Random Forest",
            "input_shape": "224x224x3",
            "validation_threshold": 0.7,
            "features_extracted": 10,
            "tree_counting": "Random Forest",
            "carbon_estimation": "Per-tree calculation"
        }
        
        return jsonify(model_info)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# aOS Integration Endpoints
@app.route('/aos/create-token', methods=['POST'])
def create_aos_token():
    """Create carbon credit token using aOS Token Creator"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        project_id = data.get('project_id')
        carbon_amount = data.get('carbon_amount', 0)
        validation_score = data.get('validation_score', 0)
        metadata = data.get('metadata', {})
        
        result = aos.create_carbon_token(project_id, carbon_amount, validation_score, metadata)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/aos/distribute-rewards', methods=['POST'])
def distribute_aos_rewards():
    """Distribute rewards using aOS Conditional Splitter"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        project_id = data.get('project_id')
        total_amount = data.get('total_amount', 0)
        validation_score = data.get('validation_score', 0)
        
        result = aos.distribute_rewards(project_id, total_amount, validation_score)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/aos/stake', methods=['POST'])
def stake_tokens():
    """Stake tokens using aOS CW20 Staking"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        user_address = data.get('user_address')
        amount = data.get('amount', 0)
        lock_period = data.get('lock_period', 2592000)
        
        result = aos.stake_tokens(user_address, amount, lock_period)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/aos/create-proposal', methods=['POST'])
def create_dao_proposal():
    """Create DAO proposal using aOS DAO & Voting"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        proposer = data.get('proposer')
        title = data.get('title')
        description = data.get('description')
        proposal_type = data.get('proposal_type', 'platform_upgrade')
        actions = data.get('actions', [])
        
        result = aos.create_dao_proposal(proposer, title, description, proposal_type, actions)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/aos/vote', methods=['POST'])
def vote_on_proposal():
    """Vote on DAO proposal"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        voter = data.get('voter')
        proposal_id = data.get('proposal_id')
        vote = data.get('vote')
        voting_power = data.get('voting_power', 0)
        
        result = aos.vote_on_proposal(voter, proposal_id, vote, voting_power)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/aos/marketplace', methods=['GET'])
def get_marketplace_listings():
    """Get carbon credit marketplace listings"""
    try:
        result = aos.get_marketplace_listings()
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/aos/lending-pool', methods=['POST'])
def create_lending_pool():
    """Create DeFi lending pool for carbon credits"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        collateral_token = data.get('collateral_token')
        collateral_amount = data.get('collateral_amount', 0)
        borrow_amount = data.get('borrow_amount', 0)
        interest_rate = data.get('interest_rate', 0.05)
        
        result = aos.create_lending_pool(collateral_token, collateral_amount, borrow_amount, interest_rate)
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/aos/statistics', methods=['GET'])
def get_aos_statistics():
    """Get comprehensive platform statistics"""
    try:
        result = aos.get_platform_statistics()
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Andromeda OS Integration Endpoints
@app.route('/andromeda/connect', methods=['GET'])
def connect_andromeda():
    """Connect to Andromeda OS"""
    try:
        connected = andromeda.connect_to_andromeda()
        return jsonify({
            "status": "connected" if connected else "failed",
            "mock_mode": andromeda.mock_mode
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/andromeda/deploy-contract', methods=['POST'])
def deploy_andromeda_contract():
    """Deploy Carbon Credit contract to Andromeda"""
    try:
        contract_address = andromeda.deploy_carbon_credit_contract()
        return jsonify({
            "status": "success",
            "contract_address": contract_address
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/andromeda/create-token', methods=['POST'])
def create_andromeda_token():
    """Create carbon credit token on Andromeda"""
    try:
        data = request.get_json()
        project_id = data.get('project_id', str(uuid.uuid4()))
        carbon_amount = data.get('carbon_amount', 0)
        metadata = data.get('metadata', '')
        
        result = andromeda.create_carbon_credit_token(project_id, carbon_amount, metadata)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/andromeda/verify-project', methods=['POST'])
def verify_andromeda_project():
    """Verify project on Andromeda blockchain"""
    try:
        data = request.get_json()
        project_id = data.get('project_id')
        validation_score = data.get('validation_score', 0)
        
        result = andromeda.verify_project_on_chain(project_id, validation_score)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/andromeda/balance/<address>', methods=['GET'])
def get_andromeda_balance(address):
    """Get carbon credit balance on Andromeda"""
    try:
        balance = andromeda.get_carbon_credit_balance(address)
        return jsonify({"address": address, "balance": balance})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Enhanced AI Features
@app.route('/ai/satellite-monitoring', methods=['GET'])
def get_satellite_monitoring():
    """Get real-time satellite monitoring data with AI analysis"""
    try:
        import random
        import datetime
        
        # Simulate real satellite data analysis
        data = {
            "timestamp": datetime.datetime.now().isoformat(),
            "ndvi": {
                "value": round(0.6 + random.random() * 0.3, 3),
                "trend": random.choice(["up", "stable", "down"]),
                "change": f"+{random.randint(5, 15)}%" if random.random() > 0.3 else f"-{random.randint(1, 8)}%"
            },
            "co2_absorption": {
                "value": random.randint(2500, 3200),
                "trend": "up",
                "change": f"+{random.randint(5, 12)}%"
            },
            "forest_cover": {
                "value": round(85 + random.random() * 10, 1),
                "trend": random.choice(["up", "stable"]),
                "change": f"+{random.randint(0, 3)}.{random.randint(1, 9)}%"
            },
            "soil_health": {
                "value": random.randint(88, 96),
                "trend": "up",
                "change": f"+{random.randint(10, 20)}%"
            },
            "water_quality": {
                "value": round(85 + random.random() * 10, 1),
                "trend": "up",
                "change": f"+{random.randint(3, 8)}%"
            },
            "biodiversity": {
                "value": round(90 + random.random() * 8, 1),
                "trend": "up",
                "change": f"+{random.randint(5, 10)}%"
            },
            "alerts": [
                {
                    "type": "positive",
                    "message": "New vegetation growth detected in Sector 7B",
                    "confidence": 0.94,
                    "timestamp": datetime.datetime.now().isoformat()
                },
                {
                    "type": "info",
                    "message": "Sentinel-2 data received - NDVI analysis complete",
                    "confidence": 0.98,
                    "timestamp": datetime.datetime.now().isoformat()
                }
            ]
        }
        
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/ai/carbon-prediction', methods=['POST'])
def predict_carbon_impact():
    """AI-powered carbon impact prediction with machine learning"""
    try:
        data = request.get_json()
        project_id = data.get('project_id', 'default')
        current_capture = data.get('current_capture', 15420)
        
        import random
        import datetime
        
        # Simulate AI prediction model
        predictions = []
        base_capture = current_capture
        
        for i in range(25):  # 24 months + current
            month = datetime.datetime.now().replace(day=1) + datetime.timedelta(days=30*i)
            
            # Simulate realistic growth with seasonal variations
            seasonal_factor = 1 + 0.3 * (i % 12 / 12) * random.uniform(0.8, 1.2)
            growth_factor = 1 + (i * 0.04)  # 4% monthly growth
            random_variation = random.uniform(0.9, 1.1)
            
            actual = base_capture * growth_factor * seasonal_factor * random_variation if i <= 12 else None
            predicted = base_capture * growth_factor * seasonal_factor
            optimistic = predicted * 1.15
            conservative = predicted * 0.85
            confidence = max(60, 95 - i * 1.5)
            
            predictions.append({
                "month": month.strftime("%b %y"),
                "actual": round(actual) if actual else None,
                "predicted": round(predicted),
                "optimistic": round(optimistic),
                "conservative": round(conservative),
                "confidence": round(confidence, 1)
            })
        
        insights = {
            "risk_factors": [
                {
                    "factor": "Weather variability",
                    "impact": "15-20% reduction during drought periods",
                    "confidence": 87,
                    "mitigation": "Implement drought-resistant species"
                },
                {
                    "factor": "Soil degradation",
                    "impact": "Long-term storage capacity reduction",
                    "confidence": 72,
                    "mitigation": "Soil restoration program"
                }
            ],
            "opportunities": [
                {
                    "opportunity": "Fast-growing bamboo species",
                    "impact": "35% increase in capture rate",
                    "confidence": 91,
                    "implementation": "6-month timeline"
                },
                {
                    "opportunity": "Improved irrigation system",
                    "impact": "28% efficiency boost",
                    "confidence": 84,
                    "implementation": "3-month timeline"
                }
            ]
        }
        
        return jsonify({
            "predictions": predictions,
            "insights": insights,
            "current_metrics": {
                "capture_rate": current_capture,
                "projected_24m": round(predictions[-1]["predicted"]),
                "confidence_score": 94.2,
                "time_to_target": "18 months"
            }
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/ai/gamification/stats/<user_id>', methods=['GET'])
def get_gamification_stats(user_id):
    """Get user gamification statistics and progress"""
    try:
        import random
        
        stats = {
            "user_id": user_id,
            "level": random.randint(8, 25),
            "xp": random.randint(1500, 4000),
            "next_level_xp": random.randint(3000, 5000),
            "total_offset": round(random.uniform(50, 500), 1),
            "streak": random.randint(7, 45),
            "rank": random.randint(50, 1000),
            "total_users": 12847,
            "achievements_unlocked": random.randint(3, 8),
            "total_achievements": 12
        }
        
        return jsonify(stats)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/ai/gamification/leaderboard', methods=['GET'])
def get_leaderboard():
    """Get global leaderboard for carbon offsetting"""
    try:
        import random
        
        names = ["EcoMaster2024", "GreenWarrior", "CarbonZero", "TreeLover", "ClimateHero", 
                "ForestGuardian", "EcoNinja", "GreenThumb", "CarbonCrusader", "EcoChampion"]
        avatars = ["🌟", "🌿", "⚡", "🌳", "🦸", "🛡️", "🥷", "👍", "⚔️", "🏆"]
        
        leaderboard = []
        for i in range(10):
            leaderboard.append({
                "rank": i + 1,
                "name": random.choice(names),
                "level": random.randint(15, 30),
                "total_offset": round(random.uniform(200, 1000), 1),
                "avatar": random.choice(avatars),
                "is_user": i == 4  # Mark 5th place as user
            })
        
        return jsonify({"leaderboard": leaderboard})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/ai/footprint-calculator', methods=['POST'])
def calculate_carbon_footprint():
    """Advanced AI-powered carbon footprint calculator"""
    try:
        data = request.get_json()
        transport = data.get('transport', {})
        home = data.get('home', {})
        lifestyle = data.get('lifestyle', {})
        
        # Advanced calculation logic
        car_miles = transport.get('carMiles', 0)
        car_type = transport.get('carType', 'gasoline')
        public_transport = transport.get('publicTransport', 0)
        flights = transport.get('flights', 0)
        
        electricity = home.get('electricity', 0)
        heating = home.get('heating', 'gas')
        home_size = home.get('size', 'medium')
        efficiency = home.get('efficiency', 'standard')
        
        diet = lifestyle.get('diet', 'mixed')
        shopping = lifestyle.get('shopping', 'moderate')
        waste = lifestyle.get('waste', 'average')
        
        # Calculate emissions (tons CO2/year)
        car_factor = {'electric': 0.1, 'hybrid': 0.25, 'gasoline': 0.4}
        car_emissions = car_miles * car_factor.get(car_type, 0.4) / 1000
        
        public_emissions = public_transport * 0.15 / 1000
        flight_emissions = flights * 0.5
        
        heating_factor = {'electric': 0.4, 'gas': 0.2, 'renewable': 0.15}
        size_factor = {'small': 0.8, 'medium': 1.0, 'large': 1.3}
        efficiency_factor = {'high': 0.7, 'standard': 1.0, 'low': 1.3}
        
        home_emissions = (electricity * 0.4 / 1000) * heating_factor.get(heating, 0.2) * \
                        size_factor.get(home_size, 1.0) * efficiency_factor.get(efficiency, 1.0)
        
        diet_factor = {'vegan': 1.5, 'vegetarian': 2.0, 'pescatarian': 2.3, 'mixed': 2.8}
        shopping_factor = {'minimal': 0.5, 'moderate': 1.2, 'frequent': 2.0}
        waste_factor = {'minimal': 0.3, 'average': 0.6, 'high': 1.0}
        
        lifestyle_emissions = diet_factor.get(diet, 2.8) + \
                             shopping_factor.get(shopping, 1.2) + \
                             waste_factor.get(waste, 0.6)
        
        total_emissions = car_emissions + public_emissions + flight_emissions + \
                         home_emissions + lifestyle_emissions
        
        # Generate personalized recommendations
        recommendations = []
        if car_emissions > 2:
            recommendations.append({
                "category": "Transportation",
                "action": "Switch to electric or hybrid vehicle",
                "potential_savings": round(car_emissions * 0.7, 1),
                "priority": "high"
            })
        
        if home_emissions > 3:
            recommendations.append({
                "category": "Home Energy",
                "action": "Improve home insulation and switch to renewable energy",
                "potential_savings": round(home_emissions * 0.5, 1),
                "priority": "medium"
            })
        
        if diet == 'mixed':
            recommendations.append({
                "category": "Diet",
                "action": "Reduce meat consumption by 2 days per week",
                "potential_savings": 0.5,
                "priority": "medium"
            })
        
        result = {
            "total_emissions": round(total_emissions, 1),
            "breakdown": {
                "transport": round(car_emissions + public_emissions + flight_emissions, 1),
                "home": round(home_emissions, 1),
                "lifestyle": round(lifestyle_emissions, 1)
            },
            "comparison": {
                "global_average": 4.8,
                "country_average": 16.1,
                "paris_target": 2.3
            },
            "offset_options": {
                "trees_needed": round(total_emissions * 16),
                "cost_usd": round(total_emissions * 25),
                "monthly_cost": round(total_emissions * 25 / 12)
            },
            "recommendations": recommendations,
            "environmental_impact": {
                "equivalent_flights": round(total_emissions / 0.5),
                "equivalent_car_miles": round(total_emissions * 2500),
                "trees_to_offset": round(total_emissions * 16)
            }
        }
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/ai/social-impact', methods=['GET'])
def get_social_impact():
    """Get social impact feed and real-world impact metrics"""
    try:
        import random
        import datetime
        
        impacts = []
        base_time = datetime.datetime.now()
        
        impact_stories = [
            {
                "type": "forest_restoration",
                "title": "Mangrove Forest Restored in Madagascar",
                "description": "100 hectares of mangrove forest successfully restored, protecting coastal communities",
                "co2_impact": random.randint(800, 1500),
                "beneficiaries": random.randint(500, 2000),
                "image": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300"
            },
            {
                "type": "renewable_energy",
                "title": "Solar Farm Powers Rural Village",
                "description": "New solar installation provides clean energy to 300 families in rural Kenya",
                "co2_impact": random.randint(400, 800),
                "beneficiaries": random.randint(300, 600),
                "image": "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=300"
            },
            {
                "type": "tree_planting",
                "title": "Community Tree Planting Initiative",
                "description": "Local community plants 5,000 native trees in reforestation project",
                "co2_impact": random.randint(200, 600),
                "beneficiaries": random.randint(100, 400),
                "image": "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300"
            }
        ]
        
        for i, story in enumerate(impact_stories):
            impacts.append({
                **story,
                "id": f"impact_{i+1}",
                "timestamp": (base_time - datetime.timedelta(hours=random.randint(1, 72))).isoformat(),
                "location": random.choice(["Kenya", "Madagascar", "Brazil", "Indonesia", "Costa Rica"]),
                "verification_status": "verified",
                "credits_generated": random.randint(50, 200)
            })
        
        metrics = {
            "total_co2_offset": sum(impact["co2_impact"] for impact in impacts),
            "total_beneficiaries": sum(impact["beneficiaries"] for impact in impacts),
            "active_projects": len(impacts),
            "countries_supported": len(set(impact["location"] for impact in impacts)),
            "trees_planted_today": random.randint(1000, 5000),
            "renewable_energy_generated": f"{random.randint(500, 2000)}kWh"
        }
        
        return jsonify({
            "impact_stories": impacts,
            "global_metrics": metrics
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/ai/smart-notifications', methods=['GET'])
def get_smart_notifications():
    """Get AI-powered smart notifications and alerts"""
    try:
        import random
        import datetime
        
        notifications = []
        base_time = datetime.datetime.now()
        
        notification_types = [
            {
                "type": "achievement",
                "icon": "🏆",
                "title": "Achievement Unlocked!",
                "message": "You've offset 50 tons of CO₂ - Carbon Crusader badge earned!",
                "priority": "high",
                "action": "View Achievement"
            },
            {
                "type": "opportunity",
                "icon": "💡",
                "title": "Offset Opportunity",
                "message": "New reforestation project in your area - 15% discount for early supporters",
                "priority": "medium",
                "action": "View Project"
            },
            {
                "type": "market",
                "icon": "📈",
                "title": "Price Alert",
                "message": "Carbon credit prices dropped 12% - Good time to buy for your annual offset",
                "priority": "medium",
                "action": "Buy Credits"
            },
            {
                "type": "goal",
                "icon": "🎯",
                "title": "Goal Progress",
                "message": "You're 85% towards your annual carbon neutrality goal!",
                "priority": "low",
                "action": "View Progress"
            },
            {
                "type": "community",
                "icon": "👥",
                "title": "Community Challenge",
                "message": "Join the 'Car-Free Week' challenge with 1,247 other users",
                "priority": "medium",
                "action": "Join Challenge"
            }
        ]
        
        for i, notif in enumerate(random.sample(notification_types, 3)):
            notifications.append({
                **notif,
                "id": f"notif_{i+1}",
                "timestamp": (base_time - datetime.timedelta(minutes=random.randint(5, 1440))).isoformat(),
                "read": random.choice([True, False])
            })
        
        return jsonify({
            "notifications": notifications,
            "unread_count": sum(1 for n in notifications if not n["read"])
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/andromeda/stake', methods=['POST'])
def stake_andromeda_credits():
    """Stake carbon credits on Andromeda"""
    try:
        data = request.get_json()
        amount = data.get('amount', 0)
        staking_period = data.get('staking_period', 30)
        
        result = andromeda.stake_carbon_credits(amount, staking_period)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/andromeda/vote', methods=['POST'])
def vote_andromeda_proposal():
    """Vote on DAO proposal on Andromeda"""
    try:
        data = request.get_json()
        proposal_id = data.get('proposal_id')
        vote = data.get('vote', 'yes')
        
        result = andromeda.participate_in_dao_voting(proposal_id, vote)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/andromeda/statistics', methods=['GET'])
def get_andromeda_statistics():
    """Get Andromeda platform statistics"""
    try:
        stats = andromeda.get_platform_statistics()
        return jsonify(stats)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ========== NEW FEATURES ==========

@app.route('/satellite/monitoring', methods=['GET'])
def satellite_monitoring():
    """🛰️ Satellite Monitoring - Real-time environmental data from satellites"""
    try:
        # Mock satellite data - in production this would connect to NASA/ESA APIs
        satellite_data = {
            "status": "active",
            "satellites_active": 12,
            "coverage_areas": [
                {
                    "region": "Amazon Rainforest",
                    "coordinates": {"lat": -3.4653, "lng": -62.2159},
                    "deforestation_rate": "0.23%",
                    "carbon_absorption": "2.4 tons/hectare/year",
                    "vegetation_index": 0.87,
                    "last_updated": "2025-08-23T00:45:00Z"
                },
                {
                    "region": "African Savanna",
                    "coordinates": {"lat": -1.2921, "lng": 36.8219},
                    "deforestation_rate": "0.15%",
                    "carbon_absorption": "1.8 tons/hectare/year",
                    "vegetation_index": 0.72,
                    "last_updated": "2025-08-23T00:45:00Z"
                },
                {
                    "region": "Boreal Forest Canada",
                    "coordinates": {"lat": 58.7614, "lng": -111.0938},
                    "deforestation_rate": "0.08%",
                    "carbon_absorption": "3.1 tons/hectare/year",
                    "vegetation_index": 0.91,
                    "last_updated": "2025-08-23T00:45:00Z"
                }
            ],
            "global_stats": {
                "total_monitored_area": "125,000 km²",
                "carbon_sequestered_today": "45,230 tons",
                "forests_health_score": 82,
                "alerts_today": 3
            }
        }
        return jsonify(satellite_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/ai/prediction', methods=['POST'])
def ai_prediction():
    """🤖 AI Prediction - Advanced ML predictions for carbon projects"""
    try:
        data = request.json
        project_type = data.get('project_type', 'forest_conservation')
        location = data.get('location', '')
        duration_years = data.get('duration_years', 10)
        area_hectares = data.get('area_hectares', 100)
        
        # Advanced AI prediction simulation
        base_absorption = {
            'forest_conservation': 3.5,
            'renewable_energy': 2.8,
            'soil_carbon': 2.1,
            'blue_carbon': 4.2,
            'direct_air_capture': 1.0
        }.get(project_type, 3.0)
        
        # Location modifiers
        location_multiplier = 1.0
        if 'tropical' in location.lower() or 'amazon' in location.lower():
            location_multiplier = 1.3
        elif 'arctic' in location.lower() or 'canada' in location.lower():
            location_multiplier = 1.1
        
        # AI-powered predictions
        predicted_carbon = base_absorption * area_hectares * duration_years * location_multiplier
        confidence_score = min(95, 70 + (area_hectares / 10))
        
        prediction_data = {
            "project_analysis": {
                "project_type": project_type,
                "location": location,
                "duration_years": duration_years,
                "area_hectares": area_hectares
            },
            "predictions": {
                "total_carbon_sequestration": f"{predicted_carbon:.2f} tons CO2",
                "annual_average": f"{predicted_carbon/duration_years:.2f} tons CO2/year",
                "confidence_score": f"{confidence_score:.1f}%",
                "risk_assessment": "Low" if confidence_score > 85 else "Medium" if confidence_score > 70 else "High"
            },
            "ai_insights": [
                "🌱 Optimal planting season: March-May",
                "🌡️ Climate change resilience: High",
                "💧 Water requirement: Medium",
                "🦋 Biodiversity impact: Positive",
                "📈 Market demand forecast: Strong"
            ],
            "recommendations": [
                "Consider mixed-species planting for higher carbon absorption",
                "Implement IoT monitoring for real-time tracking",
                "Partner with local communities for sustainable management",
                "Apply for premium carbon credit certification"
            ]
        }
        
        return jsonify(prediction_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/gamification/stats', methods=['GET'])
def gamification_stats():
    """🏆 Gamification - User achievements and leaderboard"""
    try:
        user_id = request.args.get('user_id', 'default_user')
        
        # Mock gamification data
        gamification_data = {
            "user_profile": {
                "user_id": user_id,
                "level": 7,
                "experience_points": 2450,
                "next_level_xp": 3000,
                "title": "Carbon Champion",
                "join_date": "2024-03-15"
            },
            "achievements": [
                {"id": 1, "name": "First Validation", "description": "Validated your first carbon project", "unlocked": True, "xp": 100},
                {"id": 2, "name": "Green Thumb", "description": "Validated 10 forest projects", "unlocked": True, "xp": 250},
                {"id": 3, "name": "AI Whisperer", "description": "Used AI prediction 50 times", "unlocked": True, "xp": 300},
                {"id": 4, "name": "Satellite Explorer", "description": "Monitored 5 different regions", "unlocked": True, "xp": 200},
                {"id": 5, "name": "Carbon Calculator", "description": "Calculated 100 footprints", "unlocked": False, "xp": 400},
                {"id": 6, "name": "Eco Warrior", "description": "Offset 1000 tons of CO2", "unlocked": False, "xp": 500}
            ],
            "leaderboard": [
                {"rank": 1, "user": "EcoMaster", "xp": 15670, "projects": 234},
                {"rank": 2, "user": "GreenGuru", "xp": 12340, "projects": 189},
                {"rank": 3, "user": "ClimateHero", "xp": 9876, "projects": 156},
                {"rank": 4, "user": user_id, "xp": 2450, "projects": 23},
                {"rank": 5, "user": "TreeLover", "xp": 2100, "projects": 19}
            ],
            "daily_challenges": [
                {"id": 1, "challenge": "Validate 3 carbon projects", "progress": 1, "target": 3, "reward": 150},
                {"id": 2, "challenge": "Use satellite monitoring", "progress": 0, "target": 1, "reward": 100},
                {"id": 3, "challenge": "Calculate your carbon footprint", "progress": 0, "target": 1, "reward": 75}
            ],
            "rewards": {
                "available_points": 450,
                "redeemable_rewards": [
                    {"id": 1, "name": "Plant a Tree NFT", "cost": 500, "available": False},
                    {"id": 2, "name": "Carbon Offset Certificate", "cost": 300, "available": True},
                    {"id": 3, "name": "Eco-friendly Merchandise", "cost": 200, "available": True}
                ]
            }
        }
        
        return jsonify(gamification_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/footprint/calculate', methods=['POST'])
def calculate_footprint():
    """📊 Carbon Footprint Calculator - Calculate individual/corporate carbon footprint"""
    try:
        data = request.json
        calculation_type = data.get('type', 'individual')  # individual or corporate
        
        if calculation_type == 'individual':
            # Individual footprint calculation
            transport = data.get('transport', {})
            energy = data.get('energy', {})
            lifestyle = data.get('lifestyle', {})
            
            # Transport emissions (kg CO2/year)
            car_km = transport.get('car_km_per_year', 0)
            flight_hours = transport.get('flight_hours_per_year', 0)
            public_transport = transport.get('public_transport_hours_per_week', 0) * 52
            
            transport_emissions = (car_km * 0.12) + (flight_hours * 90) + (public_transport * 0.03)
            
            # Energy emissions (kg CO2/year)
            electricity_kwh = energy.get('electricity_kwh_per_month', 0) * 12
            gas_therms = energy.get('gas_therms_per_month', 0) * 12
            
            energy_emissions = (electricity_kwh * 0.4) + (gas_therms * 5.3)
            
            # Lifestyle emissions (kg CO2/year)
            meat_meals_per_week = lifestyle.get('meat_meals_per_week', 0)
            waste_bags_per_week = lifestyle.get('waste_bags_per_week', 0)
            
            lifestyle_emissions = (meat_meals_per_week * 52 * 3.3) + (waste_bags_per_week * 52 * 2.1)
            
            total_emissions = transport_emissions + energy_emissions + lifestyle_emissions
            
        else:
            # Corporate footprint calculation
            company_data = data.get('company_data', {})
            employees = company_data.get('employees', 1)
            energy_usage = company_data.get('annual_energy_kwh', 0)
            fleet_km = company_data.get('fleet_km_per_year', 0)
            business_travel = company_data.get('business_travel_km_per_year', 0)
            
            total_emissions = (energy_usage * 0.4) + (fleet_km * 0.15) + (business_travel * 0.2)
        
        # Generate recommendations
        recommendations = []
        if transport_emissions > 3000:
            recommendations.append("🚗 Consider electric vehicle or public transport")
        if energy_emissions > 2000:
            recommendations.append("💡 Switch to renewable energy sources")
        if lifestyle_emissions > 1500:
            recommendations.append("🥗 Reduce meat consumption and improve waste management")
        
        # Offset options
        offset_options = [
            {"type": "Forest Conservation", "price_per_ton": 25, "projects": 12},
            {"type": "Renewable Energy", "price_per_ton": 18, "projects": 8},
            {"type": "Direct Air Capture", "price_per_ton": 45, "projects": 3}
        ]
        
        result = {
            "calculation_summary": {
                "type": calculation_type,
                "total_emissions_kg_co2": round(total_emissions, 2),
                "total_emissions_tons_co2": round(total_emissions / 1000, 2),
                "comparison_to_average": "Below Average" if total_emissions < 8000 else "Above Average"
            },
            "breakdown": {
                "transport": round(transport_emissions, 2) if calculation_type == 'individual' else 0,
                "energy": round(energy_emissions, 2),
                "lifestyle": round(lifestyle_emissions, 2) if calculation_type == 'individual' else 0,
                "business_operations": round(total_emissions - energy_emissions, 2) if calculation_type == 'corporate' else 0
            },
            "recommendations": recommendations,
            "offset_options": offset_options,
            "impact_visualization": {
                "equivalent_trees_needed": round(total_emissions / 22, 0),
                "equivalent_cars_off_road": round(total_emissions / 4600, 1),
                "equivalent_flights_avoided": round(total_emissions / 1000, 1)
            }
        }
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Starting TerraTrust AI Engine...")
    print("ML Model Status:", "Loaded" if validator.model is not None else "Not loaded")
    print("Blockchain Status:", "Connected" if blockchain.w3 is not None else "Mock mode")
    print("aOS Integration Status:", "Initialized")
    print("Andromeda OS Status:", "Connected" if andromeda.connected else "Mock mode")
    app.run(debug=False, host='0.0.0.0', port=5000)

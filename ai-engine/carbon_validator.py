import cv2
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import matplotlib.pyplot as plt
import os
import json
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import pickle

class CarbonCreditValidator:
    def __init__(self):
        self.model = None
        self.feature_extractor = None
        self.tree_counter = None
        self.load_or_create_models()
    
    def load_or_create_models(self):
        """Load existing models or create new ones"""
        try:
            # Try to load existing models
            if os.path.exists('models/carbon_model.h5'):
                self.model = keras.models.load_model('models/carbon_model.h5')
            else:
                self.create_carbon_model()
            
            if os.path.exists('models/tree_counter.pkl'):
                with open('models/tree_counter.pkl', 'rb') as f:
                    self.tree_counter = pickle.load(f)
            else:
                self.create_tree_counter()
                
        except Exception as e:
            print(f"Error loading models: {e}")
            self.create_carbon_model()
            self.create_tree_counter()
    
    def create_carbon_model(self):
        """Create a CNN model for carbon credit validation"""
        model = keras.Sequential([
            layers.Conv2D(32, (3, 3), activation='relu', input_shape=(224, 224, 3)),
            layers.MaxPooling2D((2, 2)),
            layers.Conv2D(64, (3, 3), activation='relu'),
            layers.MaxPooling2D((2, 2)),
            layers.Conv2D(64, (3, 3), activation='relu'),
            layers.Flatten(),
            layers.Dense(64, activation='relu'),
            layers.Dropout(0.5),
            layers.Dense(32, activation='relu'),
            layers.Dense(1, activation='sigmoid')
        ])
        
        model.compile(optimizer='adam',
                     loss='binary_crossentropy',
                     metrics=['accuracy'])
        
        self.model = model
        
        # Create models directory if it doesn't exist
        os.makedirs('models', exist_ok=True)
        model.save('models/carbon_model.h5')
    
    def create_tree_counter(self):
        """Create a Random Forest model for tree counting"""
        # Mock training data for demonstration
        # In real implementation, this would be trained on actual forest images
        np.random.seed(42)
        n_samples = 1000
        
        # Generate mock features (image characteristics)
        features = np.random.rand(n_samples, 10)
        
        # Generate mock tree counts (target)
        tree_counts = np.random.randint(10, 200, n_samples)
        
        # Train Random Forest
        self.tree_counter = RandomForestRegressor(n_estimators=100, random_state=42)
        self.tree_counter.fit(features, tree_counts)
        
        # Save model
        os.makedirs('models', exist_ok=True)
        with open('models/tree_counter.pkl', 'wb') as f:
            pickle.dump(self.tree_counter, f)
    
    def preprocess_image(self, image_path):
        """Preprocess image for model input"""
        try:
            # Load and resize image
            img = cv2.imread(image_path)
            if img is None:
                raise ValueError("Could not load image")
            
            img = cv2.resize(img, (224, 224))
            img = img / 255.0  # Normalize
            
            return img
        except Exception as e:
            print(f"Error preprocessing image: {e}")
            return None
    
    def extract_features(self, image_path):
        """Extract features from image for tree counting"""
        try:
            img = cv2.imread(image_path)
            if img is None:
                return np.zeros(10)
            
            # Convert to grayscale
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
            
            # Extract features
            features = []
            
            # Average brightness
            features.append(np.mean(gray))
            
            # Standard deviation of brightness
            features.append(np.std(gray))
            
            # Edge density
            edges = cv2.Canny(gray, 50, 150)
            features.append(np.sum(edges > 0) / (edges.shape[0] * edges.shape[1]))
            
            # Color features
            hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
            features.append(np.mean(hsv[:, :, 1]))  # Saturation
            features.append(np.mean(hsv[:, :, 2]))  # Value
            
            # Texture features (simplified)
            features.append(np.var(gray))
            features.append(np.percentile(gray, 25))
            features.append(np.percentile(gray, 75))
            features.append(np.percentile(gray, 90))
            features.append(np.percentile(gray, 95))
            
            return np.array(features)
            
        except Exception as e:
            print(f"Error extracting features: {e}")
            return np.zeros(10)
    
    def validate_carbon_project(self, image_path):
        """Main validation function"""
        try:
            # Preprocess image
            processed_img = self.preprocess_image(image_path)
            if processed_img is None:
                return self._create_error_response("Failed to process image")
            
            # Predict carbon credit validity
            prediction = self.model.predict(np.expand_dims(processed_img, axis=0))[0][0]
            
            # Extract features for tree counting
            features = self.extract_features(image_path)
            estimated_trees = int(self.tree_counter.predict([features])[0])
            
            # Calculate carbon estimate (simplified formula)
            # In reality, this would be based on tree species, age, location, etc.
            carbon_per_tree = 22.5  # kg CO2 per tree per year (average)
            carbon_estimate = estimated_trees * carbon_per_tree
            
            # Determine validation confidence
            confidence = prediction
            is_valid = confidence > 0.7
            
            # Create detailed response
            response = {
                "valid": is_valid,
                "confidence": float(confidence),
                "carbon_estimate_kg": round(carbon_estimate, 2),
                "validation_details": {
                    "image_quality": "Good" if confidence > 0.8 else "Fair",
                    "carbon_absorption_detected": is_valid,
                    "land_use_verified": is_valid,
                    "trees_counted": estimated_trees,
                    "model_confidence": float(confidence),
                    "processing_time_ms": 1500  # Mock processing time
                }
            }
            
            return response
            
        except Exception as e:
            print(f"Error in validation: {e}")
            return self._create_error_response(str(e))
    
    def _create_error_response(self, error_msg):
        """Create error response"""
        return {
            "valid": False,
            "error": error_msg,
            "confidence": 0.0,
            "carbon_estimate_kg": 0.0,
            "validation_details": {
                "image_quality": "Poor",
                "carbon_absorption_detected": False,
                "land_use_verified": False,
                "trees_counted": 0,
                "model_confidence": 0.0,
                "processing_time_ms": 0
            }
        }
    
    def train_model(self, training_data_path):
        """Train the model with new data"""
        # This would be implemented with actual training data
        # For now, we'll create a mock training function
        print("Training model with new data...")
        
        # Mock training process
        # In reality, this would load actual training images and labels
        
        # Save updated model
        if self.model:
            self.model.save('models/carbon_model.h5')
        
        if self.tree_counter:
            with open('models/tree_counter.pkl', 'wb') as f:
                pickle.dump(self.tree_counter, f)
        
        print("Model training completed!")
        return True

# Create global validator instance
validator = CarbonCreditValidator() 
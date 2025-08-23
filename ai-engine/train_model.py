import numpy as np
import cv2
import os
import json
from carbon_validator import CarbonCreditValidator
import matplotlib.pyplot as plt
import tensorflow as tf

# Enable eager execution
tf.config.run_functions_eagerly(True)

def generate_synthetic_data(n_samples=1000):
    """Generate synthetic training data for carbon credit validation"""
    print(f"Generating {n_samples} synthetic training samples...")
    
    # Create data directory
    os.makedirs('training_data', exist_ok=True)
    os.makedirs('training_data/valid', exist_ok=True)
    os.makedirs('training_data/invalid', exist_ok=True)
    
    # Generate valid forest images (carbon credit worthy)
    for i in range(n_samples // 2):
        # Create synthetic forest image
        img = np.random.randint(0, 255, (224, 224, 3), dtype=np.uint8)
        
        # Add green vegetation patterns
        img[:, :, 1] = np.random.randint(100, 200, (224, 224))  # Green channel
        
        # Add some texture to simulate trees
        for _ in range(50):
            x = np.random.randint(0, 224)
            y = np.random.randint(0, 224)
            cv2.circle(img, (x, y), np.random.randint(2, 8), (0, 150, 0), -1)
        
        # Save valid image
        cv2.imwrite(f'training_data/valid/forest_{i:04d}.jpg', img)
    
    # Generate invalid images (not carbon credit worthy)
    for i in range(n_samples // 2):
        # Create synthetic non-forest image
        img = np.random.randint(0, 255, (224, 224, 3), dtype=np.uint8)
        
        # Add urban/industrial patterns
        img[:, :, 0] = np.random.randint(150, 255, (224, 224))  # Red channel
        img[:, :, 2] = np.random.randint(150, 255, (224, 224))  # Blue channel
        
        # Add rectangular patterns to simulate buildings
        for _ in range(20):
            x1 = np.random.randint(0, 200)
            y1 = np.random.randint(0, 200)
            x2 = x1 + np.random.randint(20, 50)
            y2 = y1 + np.random.randint(20, 50)
            cv2.rectangle(img, (x1, y1), (x2, y2), (100, 100, 100), -1)
        
        # Save invalid image
        cv2.imwrite(f'training_data/invalid/urban_{i:04d}.jpg', img)
    
    print("Synthetic data generation completed!")

def train_carbon_model():
    """Train the carbon credit validation model"""
    print("Starting model training...")
    
    # Initialize validator
    validator = CarbonCreditValidator()
    
    # Generate synthetic data if it doesn't exist
    if not os.path.exists('training_data'):
        generate_synthetic_data()
    
    # Load training data
    valid_images = []
    invalid_images = []
    
    # Load valid images
    valid_dir = 'training_data/valid'
    for filename in os.listdir(valid_dir):
        if filename.endswith('.jpg'):
            img_path = os.path.join(valid_dir, filename)
            img = cv2.imread(img_path)
            if img is not None:
                img = cv2.resize(img, (224, 224))
                img = img / 255.0
                valid_images.append(img)
    
    # Load invalid images
    invalid_dir = 'training_data/invalid'
    for filename in os.listdir(invalid_dir):
        if filename.endswith('.jpg'):
            img_path = os.path.join(invalid_dir, filename)
            img = cv2.imread(img_path)
            if img is not None:
                img = cv2.resize(img, (224, 224))
                img = img / 255.0
                invalid_images.append(img)
    
    print(f"Loaded {len(valid_images)} valid images and {len(invalid_images)} invalid images")
    
    # Prepare training data
    X = np.array(valid_images + invalid_images)
    y = np.array([1] * len(valid_images) + [0] * len(invalid_images))
    
    # Shuffle data
    indices = np.arange(len(X))
    np.random.shuffle(indices)
    X = X[indices]
    y = y[indices]
    
    # Split into train/validation
    split_idx = int(0.8 * len(X))
    X_train, X_val = X[:split_idx], X[split_idx:]
    y_train, y_val = y[:split_idx], y[split_idx:]
    
    print(f"Training set: {len(X_train)} samples")
    print(f"Validation set: {len(X_val)} samples")
    
    # Train the model
    print("Training CNN model...")
    history = validator.model.fit(
        X_train, y_train,
        validation_data=(X_val, y_val),
        epochs=5,  # Reduced epochs for faster training
        batch_size=32,
        verbose=1
    )
    
    # Evaluate model
    val_loss, val_accuracy = validator.model.evaluate(X_val, y_val, verbose=0)
    print(f"Validation accuracy: {val_accuracy:.4f}")
    
    # Save trained model
    validator.model.save('models/carbon_model.h5')
    print("Model saved successfully!")
    
    # Plot training history
    plt.figure(figsize=(12, 4))
    
    plt.subplot(1, 2, 1)
    plt.plot(history.history['accuracy'], label='Training Accuracy')
    plt.plot(history.history['val_accuracy'], label='Validation Accuracy')
    plt.title('Model Accuracy')
    plt.xlabel('Epoch')
    plt.ylabel('Accuracy')
    plt.legend()
    
    plt.subplot(1, 2, 2)
    plt.plot(history.history['loss'], label='Training Loss')
    plt.plot(history.history['val_loss'], label='Validation Loss')
    plt.title('Model Loss')
    plt.xlabel('Epoch')
    plt.ylabel('Loss')
    plt.legend()
    
    plt.tight_layout()
    plt.savefig('training_history.png')
    plt.show()
    
    return val_accuracy

def test_model():
    """Test the trained model with sample images"""
    print("Testing trained model...")
    
    validator = CarbonCreditValidator()
    
    # Test with a few sample images
    test_images = [
        'training_data/valid/forest_0000.jpg',
        'training_data/invalid/urban_0000.jpg'
    ]
    
    for img_path in test_images:
        if os.path.exists(img_path):
            result = validator.validate_carbon_project(img_path)
            print(f"\nTest image: {img_path}")
            print(f"Valid: {result['valid']}")
            print(f"Confidence: {result['confidence']:.4f}")
            print(f"Carbon estimate: {result['carbon_estimate_kg']} kg")

if __name__ == "__main__":
    print("=== TerraTrust ML Model Training ===")
    
    # Train the model
    accuracy = train_carbon_model()
    
    print(f"\nTraining completed with {accuracy:.4f} validation accuracy!")
    
    # Test the model
    test_model()
    
    print("\nModel training and testing completed!") 
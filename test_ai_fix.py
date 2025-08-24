import requests
import json

# Test the improved AI validation
def test_ai_validation():
    url = "http://localhost:5000/validate"
    
    # Test with a forest image (should be valid)
    forest_image_path = "d:/aOS Global Buildathon/TerraTrust/ai-engine/training_data/valid/forest_0053.jpg"
    
    try:
        with open(forest_image_path, 'rb') as f:
            files = {'image': ('forest_0053.jpg', f, 'image/jpeg')}
            response = requests.post(url, files=files)
            
        if response.status_code == 200:
            result = response.json()
            print("✅ AI Validation Test Results:")
            print(f"📁 File: forest_0053.jpg")
            print(f"✅ Valid: {result.get('valid')}")
            print(f"🎯 Confidence: {result.get('confidence', 0):.2f}")
            print(f"🌿 Carbon Estimate: {result.get('carbon_estimate_kg', 0)} kg CO2")
            print(f"🌳 Trees Counted: {result.get('validation_details', {}).get('trees_counted', 0)}")
            print(f"⚡ Processing Time: {result.get('validation_details', {}).get('processing_time_ms', 0)}ms")
            
            if result.get('valid') and result.get('confidence', 0) > 0.7:
                print("🎉 AI Model is working correctly!")
            else:
                print("❌ AI Model still has issues")
        else:
            print(f"❌ API Error: {response.status_code}")
            print(response.text)
            
    except Exception as e:
        print(f"❌ Test Error: {e}")

if __name__ == "__main__":
    test_ai_validation()

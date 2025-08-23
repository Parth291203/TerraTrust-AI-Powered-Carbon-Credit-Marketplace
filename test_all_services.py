#!/usr/bin/env python3
"""
TerraTrust Comprehensive Service Test
Tests all components: Frontend, AI Engine, Blockchain, Andromeda OS
"""

import requests
import json
import time
import os
from datetime import datetime

class TerraTrustTester:
    def __init__(self):
        self.frontend_url = "http://localhost:5173"
        self.ai_engine_url = "http://localhost:5000"
        self.blockchain_url = "http://localhost:8545"
        self.test_results = []
        
    def log_test(self, test_name, status, details=""):
        """Log test results"""
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        result = {
            "test": test_name,
            "status": status,
            "details": details,
            "timestamp": timestamp
        }
        self.test_results.append(result)
        
        status_icon = "✅" if status == "PASS" else "❌"
        print(f"{status_icon} {test_name}: {details}")
        
    def test_frontend(self):
        """Test frontend service"""
        try:
            response = requests.get(self.frontend_url, timeout=10)
            if response.status_code == 200:
                self.log_test("Frontend Service", "PASS", f"Running on {self.frontend_url}")
            else:
                self.log_test("Frontend Service", "FAIL", f"Status code: {response.status_code}")
        except Exception as e:
            self.log_test("Frontend Service", "FAIL", f"Connection error: {str(e)}")
            
    def test_ai_engine(self):
        """Test AI engine service"""
        try:
            # Test health endpoint
            response = requests.get(f"{self.ai_engine_url}/health", timeout=10)
            if response.status_code == 200:
                health_data = response.json()
                self.log_test("AI Engine Health", "PASS", f"Status: {health_data.get('status', 'unknown')}")
            else:
                self.log_test("AI Engine Health", "FAIL", f"Status code: {response.status_code}")
                
            # Test model info
            response = requests.get(f"{self.ai_engine_url}/model-info", timeout=10)
            if response.status_code == 200:
                model_data = response.json()
                self.log_test("AI Model Info", "PASS", f"Model loaded: {model_data.get('model_loaded', False)}")
            else:
                self.log_test("AI Model Info", "FAIL", f"Status code: {response.status_code}")
                
        except Exception as e:
            self.log_test("AI Engine Service", "FAIL", f"Connection error: {str(e)}")
            
    def test_blockchain(self):
        """Test blockchain service"""
        try:
            # Test if Hardhat node is running
            response = requests.post(self.blockchain_url, 
                                  json={"jsonrpc": "2.0", "method": "eth_blockNumber", "params": [], "id": 1},
                                  timeout=10)
            if response.status_code == 200:
                data = response.json()
                if "result" in data:
                    self.log_test("Blockchain Service", "PASS", f"Block number: {data['result']}")
                else:
                    self.log_test("Blockchain Service", "FAIL", f"Invalid response: {data}")
            else:
                self.log_test("Blockchain Service", "FAIL", f"Status code: {response.status_code}")
                
        except Exception as e:
            self.log_test("Blockchain Service", "FAIL", f"Connection error: {str(e)}")
            
    def test_andromeda_integration(self):
        """Test Andromeda OS integration"""
        try:
            # Test Andromeda connection
            response = requests.get(f"{self.ai_engine_url}/andromeda/connect", timeout=10)
            if response.status_code == 200:
                data = response.json()
                status = data.get("status", "unknown")
                mock_mode = data.get("mock_mode", True)
                self.log_test("Andromeda Connection", "PASS", f"Status: {status}, Mock: {mock_mode}")
            else:
                self.log_test("Andromeda Connection", "FAIL", f"Status code: {response.status_code}")
                
            # Test Andromeda statistics
            response = requests.get(f"{self.ai_engine_url}/andromeda/statistics", timeout=10)
            if response.status_code == 200:
                stats = response.json()
                total_credits = stats.get("total_carbon_credits", 0)
                total_projects = stats.get("total_projects", 0)
                self.log_test("Andromeda Statistics", "PASS", f"Credits: {total_credits}, Projects: {total_projects}")
            else:
                self.log_test("Andromeda Statistics", "FAIL", f"Status code: {response.status_code}")
                
            # Test Andromeda token creation
            test_data = {
                "project_id": "test_project_001",
                "carbon_amount": 1000,
                "metadata": "Test carbon project"
            }
            response = requests.post(f"{self.ai_engine_url}/andromeda/create-token", 
                                  json=test_data, timeout=10)
            if response.status_code == 200:
                data = response.json()
                token_address = data.get("token_address", "unknown")
                self.log_test("Andromeda Token Creation", "PASS", f"Token: {token_address}")
            else:
                self.log_test("Andromeda Token Creation", "FAIL", f"Status code: {response.status_code}")
                
        except Exception as e:
            self.log_test("Andromeda Integration", "FAIL", f"Connection error: {str(e)}")
            
    def test_aos_integration(self):
        """Test aOS integration"""
        try:
            # Test aOS statistics
            response = requests.get(f"{self.ai_engine_url}/aos/statistics", timeout=10)
            if response.status_code == 200:
                stats = response.json()
                self.log_test("aOS Statistics", "PASS", f"Platform stats retrieved")
            else:
                self.log_test("aOS Statistics", "FAIL", f"Status code: {response.status_code}")
                
            # Test aOS marketplace
            response = requests.get(f"{self.ai_engine_url}/aos/marketplace", timeout=10)
            if response.status_code == 200:
                marketplace = response.json()
                self.log_test("aOS Marketplace", "PASS", f"Marketplace data retrieved")
            else:
                self.log_test("aOS Marketplace", "FAIL", f"Status code: {response.status_code}")
                
        except Exception as e:
            self.log_test("aOS Integration", "FAIL", f"Connection error: {str(e)}")
            
    def test_carbon_validation(self):
        """Test carbon credit validation"""
        try:
            # Create a test image (this would be a real image in production)
            test_data = {
                "project_id": "test_validation_001",
                "carbon_amount": 500,
                "metadata": "Test validation project"
            }
            
            # Test validation endpoint
            response = requests.post(f"{self.ai_engine_url}/validate", 
                                  data=test_data, timeout=10)
            if response.status_code == 200:
                validation = response.json()
                self.log_test("Carbon Validation", "PASS", f"Validation completed")
            else:
                self.log_test("Carbon Validation", "FAIL", f"Status code: {response.status_code}")
                
        except Exception as e:
            self.log_test("Carbon Validation", "FAIL", f"Error: {str(e)}")
            
    def test_cosmwasm_contract(self):
        """Test CosmWasm contract functionality"""
        try:
            # This would test the actual contract deployment
            # For now, we'll test the contract file exists
            contract_file = "blockchain/carbon_credit_contract.rs"
            if os.path.exists(contract_file):
                self.log_test("CosmWasm Contract", "PASS", f"Contract file exists: {contract_file}")
            else:
                self.log_test("CosmWasm Contract", "FAIL", f"Contract file not found: {contract_file}")
                
            # Test Cargo.toml
            cargo_file = "blockchain/Cargo.toml"
            if os.path.exists(cargo_file):
                self.log_test("Cargo Configuration", "PASS", f"Cargo.toml exists: {cargo_file}")
            else:
                self.log_test("Cargo Configuration", "FAIL", f"Cargo.toml not found: {cargo_file}")
                
        except Exception as e:
            self.log_test("CosmWasm Contract", "FAIL", f"Error: {str(e)}")
            
    def run_all_tests(self):
        """Run all tests"""
        print("🚀 Starting TerraTrust Comprehensive Service Test")
        print("=" * 60)
        
        # Test all services
        self.test_frontend()
        self.test_ai_engine()
        self.test_blockchain()
        self.test_andromeda_integration()
        self.test_aos_integration()
        self.test_carbon_validation()
        self.test_cosmwasm_contract()
        
        # Generate summary
        self.generate_summary()
        
    def generate_summary(self):
        """Generate test summary"""
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = len([r for r in self.test_results if r["status"] == "PASS"])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print("\n❌ Failed Tests:")
            for result in self.test_results:
                if result["status"] == "FAIL":
                    print(f"  - {result['test']}: {result['details']}")
        
        # Save results to file
        with open("test_results.json", "w") as f:
            json.dump(self.test_results, f, indent=2)
            
        print(f"\n📄 Detailed results saved to: test_results.json")
        
        if failed_tests == 0:
            print("\n🎉 All tests passed! TerraTrust is ready to use.")
        else:
            print(f"\n⚠️  {failed_tests} test(s) failed. Please check the services.")

if __name__ == "__main__":
    tester = TerraTrustTester()
    tester.run_all_tests() 
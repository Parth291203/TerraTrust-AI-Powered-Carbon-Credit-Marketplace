from web3 import Web3
from eth_account import Account
import json
import os
from dotenv import load_dotenv

load_dotenv()

class CarbonCreditBlockchain:
    def __init__(self):
        self.w3 = None
        self.contract = None
        self.account = None
        self.setup_blockchain()
    
    def setup_blockchain(self):
        """Setup blockchain connection and contracts"""
        try:
            # Connect to local Hardhat node
            provider_url = os.getenv('WEB3_PROVIDER_URI', 'http://127.0.0.1:8545')
            self.w3 = Web3(Web3.HTTPProvider(provider_url))
            
            # Check connection with timeout
            try:
                is_connected = self.w3.is_connected()
                if is_connected:
                    print("Connected to local blockchain")
                    print(f"Latest block: {self.w3.eth.block_number}")
                else:
                    raise Exception("Connection failed")
            except:
                print("Warning: Could not connect to local blockchain.")
                print("Make sure Hardhat node is running: npx hardhat node")
                print("Using enhanced mock mode for development")
                self.w3 = None
                return
            
            print("Connected to local blockchain")
            print(f"Latest block: {self.w3.eth.block_number}")
            
            # Load account
            private_key = os.getenv('PRIVATE_KEY')
            if private_key:
                self.account = Account.from_key(private_key)
                print(f"Account loaded: {self.account.address}")
            else:
                print("No private key found. Using mock mode.")
            
            # Load smart contract
            self.load_smart_contract()
            
        except Exception as e:
            print(f"Blockchain setup error: {e}")
            print("Falling back to enhanced mock mode")
            self.w3 = None
    
    def load_smart_contract(self):
        """Load the carbon credit smart contract"""
        try:
            # Contract ABI and address
            contract_address = os.getenv('CONTRACT_ADDRESS')
            if not contract_address:
                print("No contract address found. Using mock mode.")
                return
            
            # Simplified ABI for carbon credit contract
            abi = [
                {
                    "inputs": [
                        {"name": "projectId", "type": "string"},
                        {"name": "carbonAmount", "type": "uint256"},
                        {"name": "metadata", "type": "string"}
                    ],
                    "name": "mintCarbonCredit",
                    "outputs": [{"name": "", "type": "bool"}],
                    "stateMutability": "nonpayable",
                    "type": "function"
                },
                {
                    "inputs": [{"name": "projectId", "type": "string"}],
                    "name": "getCarbonCredit",
                    "outputs": [
                        {"name": "carbonAmount", "type": "uint256"},
                        {"name": "metadata", "type": "string"},
                        {"name": "timestamp", "type": "uint256"}
                    ],
                    "stateMutability": "view",
                    "type": "function"
                },
                {
                    "inputs": [],
                    "name": "getTotalCarbonCredits",
                    "outputs": [{"name": "", "type": "uint256"}],
                    "stateMutability": "view",
                    "type": "function"
                }
            ]
            
            self.contract = self.w3.eth.contract(
                address=contract_address,
                abi=abi
            )
            
        except Exception as e:
            print(f"Contract loading error: {e}")
            self.contract = None
    
    def is_connected(self):
        """Check if blockchain is actually connected and responsive"""
        if not self.w3:
            return False
        try:
            # Try to get the latest block to verify connection
            self.w3.eth.block_number
            return True
        except:
            return False
    
    def get_connection_status(self):
        """Get detailed connection status"""
        if not self.w3:
            return {
                "connected": False,
                "mode": "enhanced_mock",
                "message": "Using enhanced mock mode for development"
            }
        try:
            block_num = self.w3.eth.block_number
            return {
                "connected": True,
                "mode": "live_blockchain",
                "block_number": block_num,
                "account": self.account.address if self.account else None,
                "contract": self.contract.address if self.contract else None
            }
        except:
            return {
                "connected": False,
                "mode": "enhanced_mock", 
                "message": "Blockchain node not responding"
            }
    
    def get_wallet_balance(self, address=None):
        """Get comprehensive wallet balance including ETH and carbon credits"""
        try:
            if not address:
                address = self.account.address if self.account else "0x0000000000000000000000000000000000000000"
            
            if not self.w3:
                return self._mock_wallet_balance(address)
            
            # Get ETH balance
            eth_balance = self.w3.eth.get_balance(address)
            eth_balance_formatted = self.w3.from_wei(eth_balance, 'ether')
            
            # Get transaction count (nonce)
            transaction_count = self.w3.eth.get_transaction_count(address)
            
            # Get carbon credits owned by this address
            carbon_credits = self._get_user_carbon_credits(address)
            
            return {
                "address": address,
                "eth_balance": float(eth_balance_formatted),
                "carbon_credits": carbon_credits,
                "transaction_count": transaction_count,
                "network": "Hardhat Local Network",
                "chain_id": self.w3.eth.chain_id if hasattr(self.w3.eth, 'chain_id') else 31337,
                "block_number": self.w3.eth.block_number
            }
            
        except Exception as e:
            print(f"Wallet balance error: {e}")
            return self._mock_wallet_balance(address)
    
    def _get_user_carbon_credits(self, address):
        """Get carbon credits owned by a specific address"""
        try:
            if not self.contract:
                return self._mock_user_carbon_credits()
            
            # In a real implementation, you'd query the contract for tokens owned by this address
            # For now, we'll return mock data
            return self._mock_user_carbon_credits()
            
        except Exception as e:
            print(f"Carbon credits query error: {e}")
            return self._mock_user_carbon_credits()
    
    def _mock_wallet_balance(self, address):
        """Mock wallet balance for development"""
        import random
        return {
            "address": address,
            "eth_balance": 9999.875,  # Hardhat default balance
            "carbon_credits": self._mock_user_carbon_credits(),
            "transaction_count": random.randint(0, 10),
            "network": "Hardhat Local Network (Mock Mode)",
            "chain_id": 31337,
            "block_number": random.randint(100, 1000)
        }
    
    def _mock_user_carbon_credits(self):
        """Mock carbon credits data"""
        import random
        import time
        
        credits = []
        for i in range(random.randint(2, 5)):
            credits.append({
                "token_id": f"CC-{random.randint(1000, 9999)}",
                "carbon_amount": round(random.uniform(50, 500), 2),
                "project_type": random.choice(["Reforestation", "Solar Energy", "Wind Power", "Ocean Conservation"]),
                "verification_score": round(random.uniform(0.75, 0.98), 2),
                "created_date": time.time() - random.randint(86400, 2592000),  # Last 30 days
                "status": random.choice(["Active", "Pending", "Verified"])
            })
        
        return {
            "total_credits": sum(credit["carbon_amount"] for credit in credits),
            "total_tokens": len(credits),
            "credits": credits,
            "portfolio_value": round(sum(credit["carbon_amount"] * 25.5 for credit in credits), 2)  # $25.5 per ton
        }

    def create_carbon_token(self, project_id, carbon_amount, metadata):
        try:
            if not self.w3 or not self.contract or not self.account:
                return self._mock_create_token(project_id, carbon_amount, metadata)
            
            # Prepare transaction
            nonce = self.w3.eth.get_transaction_count(self.account.address)
            
            # Build transaction
            transaction = self.contract.functions.mintCarbonCredit(
                project_id,
                int(carbon_amount * 100),  # Convert to smallest unit
                json.dumps(metadata)
            ).build_transaction({
                'from': self.account.address,
                'nonce': nonce,
                'gas': 2000000,
                'gasPrice': self.w3.eth.gas_price
            })
            
            # Sign and send transaction
            signed_txn = self.w3.eth.account.sign_transaction(
                transaction, self.account.key
            )
            tx_hash = self.w3.eth.send_raw_transaction(signed_txn.rawTransaction)
            
            # Wait for transaction receipt
            tx_receipt = self.w3.eth.wait_for_transaction_receipt(tx_hash)
            
            return {
                "success": True,
                "transaction_hash": tx_hash.hex(),
                "block_number": tx_receipt.blockNumber,
                "project_id": project_id,
                "carbon_amount": carbon_amount,
                "metadata": metadata
            }
            
        except Exception as e:
            print(f"Token creation error: {e}")
            return self._mock_create_token(project_id, carbon_amount, metadata)
    
    def _mock_create_token(self, project_id, carbon_amount, metadata):
        """Mock token creation for development"""
        import time
        return {
            "success": True,
            "transaction_hash": f"0x{project_id[:64]}",
            "block_number": int(time.time()),
            "project_id": project_id,
            "carbon_amount": carbon_amount,
            "metadata": metadata,
            "mock": True
        }
    
    def get_carbon_credit(self, project_id):
        """Get carbon credit details from blockchain"""
        try:
            if not self.w3 or not self.contract:
                return self._mock_get_credit(project_id)
            
            result = self.contract.functions.getCarbonCredit(project_id).call()
            
            return {
                "carbon_amount": result[0] / 100,  # Convert from smallest unit
                "metadata": json.loads(result[1]),
                "timestamp": result[2]
            }
            
        except Exception as e:
            print(f"Get credit error: {e}")
            return self._mock_get_credit(project_id)
    
    def _mock_get_credit(self, project_id):
        """Mock credit retrieval"""
        import time
        return {
            "carbon_amount": 150.5,
            "metadata": {
                "project_type": "reforestation",
                "location": "Amazon Rainforest",
                "validation_score": 0.85
            },
            "timestamp": int(time.time()),
            "mock": True
        }
    
    def get_total_credits(self):
        """Get total carbon credits on blockchain"""
        try:
            if not self.w3 or not self.contract:
                return 15420  # Mock total
            
            total = self.contract.functions.getTotalCarbonCredits().call()
            return total / 100  # Convert from smallest unit
            
        except Exception as e:
            print(f"Get total credits error: {e}")
            return 15420  # Mock total

# Create global blockchain instance
blockchain = CarbonCreditBlockchain() 
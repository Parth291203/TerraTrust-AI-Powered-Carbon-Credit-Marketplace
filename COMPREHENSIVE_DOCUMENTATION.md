# 📚 TerraTrust Platform - Comprehensive Documentation

## 🏆 Project Overview

**TerraTrust** is an advanced AI-powered blockchain platform for carbon credit tokenization, validation, and trading. It combines machine learning, blockchain technology, and a modern web interface to create a transparent, efficient carbon credit marketplace.

---

## 📋 Table of Contents

1. [System Architecture](#-system-architecture)
2. [Service Components](#-service-components)
3. [Technology Stack](#-technology-stack)
4. [Installation & Setup](#-installation--setup)
5. [API Documentation](#-api-documentation)
6. [Frontend Features](#-frontend-features)
7. [AI/ML Capabilities](#-aiml-capabilities)
8. [Blockchain Integration](#-blockchain-integration)
9. [Process Flows](#-process-flows)
10. [Troubleshooting](#-troubleshooting)
11. [Development Workflow](#-development-workflow)
12. [Performance Metrics](#-performance-metrics)

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     TERRATRUST ECOSYSTEM                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐ │
│  │    FRONTEND     │    │   AI ENGINE     │    │   BLOCKCHAIN    │ │
│  │   React + Vite  │◄──►│ Flask + ML/AI   │◄──►│ Hardhat + ETH   │ │
│  │  Port: 3000     │    │  Port: 5000     │    │  Port: 8545     │ │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘ │
│           │                       │                       │         │
│           │                       │                       │         │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐ │
│  │ WALLET CONTEXT  │    │   ML MODELS     │    │ SMART CONTRACTS │ │
│  │ Global State    │    │ TensorFlow      │    │ Carbon Credits  │ │
│  │ Real-time Sync  │    │ Image Analysis  │    │ ERC-20 Tokens   │ │
│  └─────────────────┘    └─────────────────┘    └─────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### 🔄 Data Flow Architecture

```
┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│    USER      │───►│   FRONTEND   │───►│  AI ENGINE   │───►│  BLOCKCHAIN  │
│  Interaction │    │ React UI     │    │ ML Analysis  │    │ Smart        │
│              │    │ Wallet State │    │ Validation   │    │ Contracts    │
└──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘
       ▲                     ▲                     ▲                     │
       │                     │                     │                     │
       └─────────────────────┼─────────────────────┼─────────────────────┘
                             │                     │
                    Real-time Updates      API Responses
                    Wallet Balance         Transaction Status
```

---

## 🔧 Service Components

### 1. **Frontend Service** (React + Vite)
```
📂 client/
├── 🎨 src/components/
│   ├── Navbar.jsx           # Navigation with wallet display
│   ├── Marketplace.jsx      # Carbon credit trading
│   ├── WalletDisplay.jsx    # Real-time balance widget
│   ├── Gamification.jsx     # Achievement system
│   └── ...
├── 🌐 src/pages/
│   ├── Home.jsx            # Landing page
│   ├── Dashboard.jsx       # Analytics dashboard
│   ├── Tokenize.jsx        # Carbon credit creation
│   └── Wallet.jsx          # Wallet management
├── 🔄 src/contexts/
│   └── WalletContext.jsx   # Global state management
└── ⚙️ Configuration
    ├── vite.config.js      # Build configuration
    └── package.json        # Dependencies
```

### 2. **AI Engine Service** (Flask + TensorFlow)
```
📂 ai-engine/
├── 🧠 ML Models/
│   ├── carbon_model.h5     # Carbon credit validation
│   ├── tree_counter.pkl    # Tree counting algorithm
│   └── ...
├── 🔬 Core Modules/
│   ├── app.py              # Main Flask application
│   ├── carbon_validator.py # ML validation logic
│   ├── blockchain_integration.py # Web3 connectivity
│   └── andromeda_integration.py  # Cosmos integration
├── 📊 Training Data/
│   ├── valid/              # Valid carbon project images
│   ├── invalid/            # Invalid samples
│   └── ...
└── 🛠️ Utilities/
    ├── train_model.py      # Model training scripts
    └── validator.py        # Validation utilities
```

### 3. **Blockchain Service** (Hardhat + Ethereum)
```
📂 blockchain/
├── 📜 Smart Contracts/
│   ├── CarbonCreditToken.sol   # ERC-20 token contract
│   ├── Lock.sol               # Security contract
│   └── ...
├── 🚀 Deployment/
│   ├── scripts/deploy.js      # Contract deployment
│   ├── hardhat.config.js      # Network configuration
│   └── ...
├── 🧪 Testing/
│   ├── test/Lock.js          # Contract tests
│   └── ...
└── 🔧 Configuration/
    ├── package.json          # Node.js dependencies
    └── .env                  # Environment variables
```

---

## 💻 Technology Stack

### **Frontend Technologies**
```
React 18+          ┃ Modern UI framework
Vite 7.0.6         ┃ Fast build tool & dev server
Tailwind CSS       ┃ Utility-first styling
React Router       ┃ Client-side routing
React Context API  ┃ Global state management
Framer Motion      ┃ Animations & transitions
```

### **Backend Technologies**
```
Flask 2.3+         ┃ Python web framework
TensorFlow 2.15+   ┃ Machine learning models
OpenCV             ┃ Image processing
NumPy & Pandas     ┃ Data manipulation
Web3.py            ┃ Blockchain connectivity
CosmPy             ┃ Cosmos SDK integration
```

### **Blockchain Technologies**
```
Hardhat 2.19+      ┃ Ethereum development environment
Solidity 0.8+      ┃ Smart contract language
OpenZeppelin       ┃ Secure contract libraries
Web3.js            ┃ Blockchain interaction
MetaMask           ┃ Wallet integration
```

---

## 🚀 Installation & Setup

### **Prerequisites**
```bash
# Required Software
Node.js 18+        # JavaScript runtime
Python 3.11+       # Python interpreter
Git                # Version control
VS Code            # Recommended editor
```

### **Step 1: Clone Repository**
```bash
git clone <repository-url>
cd TerraTrust
```

### **Step 2: Install Dependencies**
```bash
# Install root dependencies
npm install

# Install AI engine dependencies
cd ai-engine
pip install -r requirements.txt
cd ..

# Install blockchain dependencies
cd blockchain
npm install
cd ..

# Install frontend dependencies
cd client
npm install
cd ..
```

### **Step 3: Start All Services**
```bash
# Method 1: Start all services at once (Recommended)
npm run start:all

# Method 2: Start services individually
npm run start:frontend  # Port 3000
npm run start:ai        # Port 5000
npm run start:blockchain # Port 8545
```

### **Step 4: Verify Installation**
```bash
# Check service status
curl http://localhost:5000/wallet-balance  # AI Engine
curl http://localhost:8545                 # Blockchain
open http://localhost:3000                 # Frontend
```

---

## 📡 API Documentation

### **AI Engine Endpoints** (Port 5000)

#### **Wallet Operations**
```http
GET /wallet-balance
Response: {"eth_balance": 1000.0, "carbon_credits": 250}

POST /wallet/add-credits
Body: {"amount": 100}
Response: {"success": true, "new_balance": 350}
```

#### **Carbon Credit Validation**
```http
POST /validate
Content-Type: multipart/form-data
Body: image file
Response: {
  "valid": true,
  "confidence": 0.95,
  "tree_count": 150,
  "carbon_estimate": 75.5
}
```

#### **Tokenization**
```http
POST /tokenize
Body: {
  "project_name": "Amazon Reforestation",
  "location": "Brazil",
  "area": 1000,
  "image": "base64_encoded_image"
}
Response: {
  "token_id": "TERR_001",
  "carbon_credits": 500,
  "transaction_hash": "0x..."
}
```

#### **Statistics & Analytics**
```http
GET /carbon-stats
Response: {
  "total_projects": 25,
  "total_tokens": 12500,
  "average_validation_score": 0.89,
  "active_validators": 8
}
```

### **Blockchain Endpoints** (Port 8545)

#### **Standard JSON-RPC Methods**
```http
POST /
Body: {"jsonrpc": "2.0", "method": "eth_getBalance", "params": [...]}

Common Methods:
- eth_getBalance      # Get account balance
- eth_sendTransaction # Send transaction
- eth_getTransactionReceipt # Get transaction status
- eth_blockNumber     # Get latest block
```

---

## 🎨 Frontend Features

### **Global Wallet Integration**
```jsx
// WalletContext provides global state
const { wallet, updateBalance, addCarbonTokens } = useWallet();

// Real-time balance display in navbar
<WalletDisplay 
  ethBalance={wallet.ethBalance}
  carbonCredits={wallet.carbonCredits}
/>

// Automatic updates on transactions
const handlePurchase = async (credits) => {
  const result = await purchaseCarbonCredits(credits);
  updateBalance(result.newBalance);
};
```

### **Component Architecture**
```
📱 App.jsx
├── 🧭 Navbar (with WalletDisplay)
├── 🌐 Router
│   ├── 🏠 Home
│   ├── 📊 Dashboard
│   ├── 🪙 Tokenize
│   ├── 💰 Wallet
│   ├── 🛒 Marketplace
│   ├── 🏦 LendingPool
│   ├── 🛰️ SatelliteMonitoring
│   ├── 🤖 AIPrediction
│   ├── 🎮 Gamification
│   └── 👣 FootprintCalculator
└── 🔄 WalletProvider (Context)
```

### **Key UI Features**
- **Responsive Design**: Mobile and desktop optimized
- **Dark Theme**: Professional glassmorphism effects
- **Real-time Updates**: Live wallet and market data
- **Interactive Charts**: Carbon statistics visualization
- **Smooth Animations**: Framer Motion transitions
- **Error Handling**: User-friendly error messages

---

## 🧠 AI/ML Capabilities

### **Carbon Credit Validation Model**
```python
# Model Architecture
Input: Satellite/Project Images (224x224x3)
├── Convolutional Layers
│   ├── Conv2D(32, 3x3) + ReLU + MaxPool
│   ├── Conv2D(64, 3x3) + ReLU + MaxPool
│   └── Conv2D(128, 3x3) + ReLU + MaxPool
├── Flatten Layer
├── Dense Layers
│   ├── Dense(512) + Dropout(0.5)
│   └── Dense(256) + Dropout(0.3)
└── Output: Dense(1) + Sigmoid
Result: Validation Score (0.0 - 1.0)
```

### **Tree Counting Algorithm**
```python
# Random Forest Implementation
Features Extracted:
├── Image Statistics (mean, std, variance)
├── Color Histograms (RGB distribution)
├── Texture Features (Local Binary Patterns)
├── Edge Detection Results
└── Vegetation Indices (NDVI estimation)

Model: RandomForestRegressor(n_estimators=100)
Output: Estimated tree count per hectare
```

### **Training Data Structure**
```
📂 training_data/
├── ✅ valid/           # Verified carbon projects
│   ├── forest_001.jpg  # Amazon reforestation
│   ├── forest_002.jpg  # Mangrove restoration
│   └── ...             # 100+ verified images
└── ❌ invalid/         # Non-carbon projects
    ├── urban_001.jpg   # Urban developments
    ├── desert_001.jpg  # Barren landscapes
    └── ...             # 100+ negative samples
```

---

## ⛓️ Blockchain Integration

### **Smart Contract Architecture**
```solidity
// CarbonCreditToken.sol
contract CarbonCreditToken is ERC20, Ownable {
    struct CarbonProject {
        string projectId;
        string location;
        uint256 totalCredits;
        uint256 verificationScore;
        bool isActive;
    }
    
    mapping(string => CarbonProject) public projects;
    mapping(address => uint256) public carbonBalances;
    
    function createProject(string memory _projectId, ...) public;
    function mintCredits(address _to, uint256 _amount) public;
    function transferCredits(address _to, uint256 _amount) public;
}
```

### **Transaction Flow**
```
1. User Creates Carbon Project
   ├── Frontend sends project data
   ├── AI Engine validates images
   ├── Smart contract stores project
   └── Tokens minted to user wallet

2. Marketplace Trading
   ├── User lists credits for sale
   ├── Buyer initiates purchase
   ├── Smart contract transfers tokens
   └── Frontend updates balances

3. Staking & Rewards
   ├── User stakes carbon credits
   ├── Smart contract locks tokens
   ├── Rewards calculated over time
   └── Unstaking returns principal + rewards
```

### **Test Network Configuration**
```javascript
// hardhat.config.js
networks: {
  localhost: {
    url: "http://127.0.0.1:8545",
    accounts: [
      // 20 pre-funded accounts with 10,000 ETH each
      "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
      // ... more accounts
    ]
  }
}
```

---

## 🔄 Process Flows

### **Carbon Credit Creation Flow**
```mermaid
graph TD
    A[User Uploads Project Images] --> B[Frontend Validation]
    B --> C[Send to AI Engine]
    C --> D[ML Model Analysis]
    D --> E{Validation Score > 0.8?}
    E -->|Yes| F[Create Blockchain Transaction]
    E -->|No| G[Reject with Feedback]
    F --> H[Mint Carbon Tokens]
    H --> I[Update User Wallet]
    I --> J[Send Confirmation]
    G --> K[Display Error Message]
```

### **Marketplace Transaction Flow**
```mermaid
graph TD
    A[User Views Marketplace] --> B[Select Credits to Buy]
    B --> C[Check Wallet Balance]
    C --> D{Sufficient Funds?}
    D -->|Yes| E[Initiate Transaction]
    D -->|No| F[Show Insufficient Funds]
    E --> G[Smart Contract Transfer]
    G --> H[Update Both Wallets]
    H --> I[Emit Transfer Event]
    I --> J[Frontend Updates UI]
    F --> K[Suggest Top-up Options]
```

### **Wallet State Management Flow**
```mermaid
graph TD
    A[WalletContext Initialize] --> B[Load Initial Balances]
    B --> C[Subscribe to Updates]
    C --> D[User Action Triggered]
    D --> E[API Call to Backend]
    E --> F[Blockchain Transaction]
    F --> G[Transaction Confirmed]
    G --> H[Update Global State]
    H --> I[Notify All Components]
    I --> J[UI Re-renders]
```

---

## 🔧 Troubleshooting

### **Common Issues & Solutions**

#### **1. Services Won't Start**
```bash
# Problem: Port already in use
Error: EADDRINUSE: address already in use

# Solution: Kill existing processes
Get-Process | Where-Object {$_.ProcessName -like "*node*" -or $_.ProcessName -like "*python*"} | Stop-Process -Force
npm run start:all
```

#### **2. AI Engine Unicode Errors**
```bash
# Problem: UnicodeEncodeError on Windows
UnicodeEncodeError: 'charmap' codec can't encode character

# Solution: Fixed in current version
# Emojis replaced with plain text for Windows compatibility
```

#### **3. Frontend Build Issues**
```bash
# Problem: Vite HMR connection failed
WebSocket connection failed

# Solution: Check vite.config.js HMR settings
server: {
  hmr: {
    port: 3001,
    clientPort: 3001
  }
}
```

#### **4. Blockchain Connection Issues**
```bash
# Problem: Cannot connect to local blockchain
Error: connection refused localhost:8545

# Solution: Ensure Hardhat node is running
cd blockchain
npx hardhat node
```

### **Service Health Checks**
```bash
# Quick status check script
curl -s http://localhost:5000/wallet-balance > /dev/null && echo "✅ AI Engine: OK" || echo "❌ AI Engine: DOWN"
curl -s http://localhost:3000 > /dev/null && echo "✅ Frontend: OK" || echo "❌ Frontend: DOWN"
curl -s http://localhost:8545 -X POST -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' > /dev/null && echo "✅ Blockchain: OK" || echo "❌ Blockchain: DOWN"
```

---

## 👩‍💻 Development Workflow

### **Git Workflow**
```bash
# Feature development
git checkout -b feature/new-component
# ... make changes ...
git add .
git commit -m "feat: add new component"
git push origin feature/new-component

# Stable versions
git tag -a "MostStableVersion_S3" -m "Version description"
git push origin --tags
```

### **Code Quality Standards**
```javascript
// ESLint configuration (client/.eslintrc.js)
rules: {
  "no-unused-vars": "error",
  "react-hooks/exhaustive-deps": "warn",
  "prefer-const": "error"
}

// Python standards (ai-engine/)
# Black formatting
# Pylint compliance
# Type hints encouraged
```

### **Testing Strategy**
```bash
# Frontend tests
cd client
npm run test

# AI Engine tests
cd ai-engine
python -m pytest tests/

# Smart contract tests
cd blockchain
npx hardhat test
```

---

## 📊 Performance Metrics

### **Service Performance**
```
Frontend (React + Vite):
├── Build Time: ~2-5 seconds
├── Hot Reload: <500ms
├── Bundle Size: ~2MB gzipped
└── Lighthouse Score: 90+/100

AI Engine (Flask + ML):
├── Startup Time: ~10-15 seconds
├── Image Processing: 2-5 seconds
├── API Response: <1 second
└── Memory Usage: ~2GB (with models)

Blockchain (Hardhat):
├── Block Time: 2 seconds
├── Transaction Throughput: 1000+ TPS
├── Gas Limit: 30M per block
└── Account Pre-funding: 10,000 ETH each
```

### **System Requirements**
```
Minimum Requirements:
├── RAM: 8GB
├── Storage: 5GB free space
├── CPU: 4 cores, 2.5GHz+
└── Network: Broadband internet

Recommended:
├── RAM: 16GB+
├── Storage: 10GB+ SSD
├── CPU: 8 cores, 3.0GHz+
└── GPU: Optional (for ML training)
```

---

## 🎯 Future Roadmap

### **Phase 1: Current (Completed)**
- ✅ Core platform development
- ✅ AI-powered validation
- ✅ Blockchain integration
- ✅ Wallet functionality
- ✅ Marketplace operations

### **Phase 2: Enhancement (Next)**
- 🔄 Mobile app development
- 🔄 Advanced ML models
- 🔄 Multi-chain support
- 🔄 DAO governance
- 🔄 Regulatory compliance

### **Phase 3: Scale (Future)**
- 📋 Enterprise partnerships
- 📋 Global marketplace
- 📋 Carbon offset tracking
- 📋 Satellite integration
- 📋 Impact measurement

---

## 📞 Support & Contact

### **Documentation Updates**
This documentation is maintained alongside the codebase. For the latest version, always refer to the project repository.

### **Issue Reporting**
Report bugs and feature requests through the project's issue tracking system.

### **Community**
Join our community for discussions, updates, and collaboration opportunities.

---

**Last Updated:** August 24, 2025  
**Version:** MostStableVersion_S2+  
**Status:** Production Ready ✅

---

*TerraTrust Platform - Revolutionizing Carbon Credit Markets through AI and Blockchain Technology* 🌱💚

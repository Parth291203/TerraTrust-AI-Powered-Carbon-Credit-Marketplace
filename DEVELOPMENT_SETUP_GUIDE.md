# 🚀 TerraTrust Development Setup Guide

## 📋 Quick Start Checklist

### ✅ **Prerequisites Installation**
```bash
# 1. Node.js 18+ (JavaScript Runtime)
https://nodejs.org/en/download/
Verify: node --version && npm --version

# 2. Python 3.11+ (AI Engine Runtime)
https://www.python.org/downloads/
Verify: python --version && pip --version

# 3. Git (Version Control)
https://git-scm.com/downloads
Verify: git --version

# 4. VS Code (Recommended Editor)
https://code.visualstudio.com/
Extensions: Python, JavaScript, ES7+ React snippets
```

### ✅ **Project Setup**
```bash
# Clone Repository
git clone <repository-url>
cd TerraTrust

# Install All Dependencies
npm install                    # Root dependencies
cd ai-engine && pip install -r requirements.txt && cd ..
cd blockchain && npm install && cd ..
cd client && npm install && cd ..
```

### ✅ **Environment Configuration**
```bash
# Create environment files
echo "# AI Engine Environment" > ai-engine/.env
echo "# Blockchain Environment" > blockchain/.env
echo "# Frontend Environment" > client/.env
```

### ✅ **Start Development**
```bash
# Start All Services (Recommended)
npm run start:all

# Verify Services
curl http://localhost:5000/wallet-balance  # AI Engine
curl http://localhost:8545                 # Blockchain
open http://localhost:3000                 # Frontend
```

---

## 🔧 Detailed Setup Instructions

### **Step 1: System Requirements Check**

#### **Windows Setup**
```powershell
# Check Windows version (Windows 10/11 recommended)
Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion

# Install Windows Subsystem for Linux (Optional but recommended)
wsl --install

# Install Git for Windows
winget install Git.Git

# Install Node.js
winget install OpenJS.NodeJS

# Install Python
winget install Python.Python.3.11
```

#### **macOS Setup**
```bash
# Install Homebrew (Package Manager)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install required software
brew install node python@3.11 git

# Verify installations
node --version && python3 --version && git --version
```

#### **Linux (Ubuntu/Debian) Setup**
```bash
# Update package manager
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Python 3.11
sudo apt install python3.11 python3.11-pip python3.11-venv

# Install Git
sudo apt install git

# Verify installations
node --version && python3.11 --version && git --version
```

### **Step 2: Project Structure Overview**

```
📁 TerraTrust/
├── 📂 ai-engine/           # Python Flask + TensorFlow
│   ├── app.py              # Main application
│   ├── requirements.txt    # Python dependencies
│   ├── models/             # ML models
│   └── training_data/      # Training datasets
├── 📂 blockchain/          # Hardhat + Ethereum
│   ├── contracts/          # Solidity smart contracts
│   ├── scripts/            # Deployment scripts
│   ├── test/              # Contract tests
│   └── hardhat.config.js   # Network configuration
├── 📂 client/             # React + Vite frontend
│   ├── src/               # Source code
│   ├── public/            # Static assets
│   ├── package.json       # Node dependencies
│   └── vite.config.js     # Build configuration
├── 📂 docs/               # Documentation
├── package.json           # Root dependencies
└── README.md              # Project overview
```

### **Step 3: Dependency Installation**

#### **Root Dependencies**
```bash
cd TerraTrust
npm install

# Dependencies installed:
# - concurrently: Run multiple scripts simultaneously
# - Development scripts and configuration
```

#### **AI Engine Dependencies**
```bash
cd ai-engine
pip install -r requirements.txt

# Key packages installed:
# - Flask 2.3+          # Web framework
# - TensorFlow 2.15+     # Machine learning
# - OpenCV 4.8+          # Image processing
# - NumPy 1.24+          # Numerical computing
# - Pandas 2.0+          # Data manipulation
# - Web3 6.0+            # Blockchain connectivity
# - CosmPy 0.7+          # Cosmos SDK
```

#### **Blockchain Dependencies**
```bash
cd blockchain
npm install

# Key packages installed:
# - hardhat              # Ethereum development environment
# - @openzeppelin/contracts # Secure smart contract library
# - ethers               # Ethereum library
# - solidity-coverage    # Code coverage
```

#### **Frontend Dependencies**
```bash
cd client
npm install

# Key packages installed:
# - react ^18.0          # UI framework
# - vite ^7.0            # Build tool
# - react-router-dom     # Routing
# - tailwindcss          # CSS framework
# - framer-motion        # Animations
# - @heroicons/react     # Icon library
```

### **Step 4: Service Configuration**

#### **AI Engine Configuration**
```python
# ai-engine/.env
FLASK_ENV=development
FLASK_DEBUG=True
TF_CPP_MIN_LOG_LEVEL=2
AOS_RPC_URL=http://localhost:26657
ANDROMEDA_RPC_URL=https://rpc.andromeda-1.andromeda.io:443
```

#### **Blockchain Configuration**
```javascript
// blockchain/hardhat.config.js
module.exports = {
  solidity: "0.8.19",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545",
      accounts: [/* pre-funded accounts */]
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};
```

#### **Frontend Configuration**
```javascript
// client/vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    hmr: {
      port: 3001,
      clientPort: 3001
    }
  }
});
```

### **Step 5: Development Scripts**

#### **NPM Scripts Available**
```json
{
  "scripts": {
    "start:all": "concurrently \"npm run start:ai\" \"npm run start:blockchain\" \"npm run start:frontend\"",
    "start:frontend": "cd client && npm run dev",
    "start:ai": "cd ai-engine && python app.py",
    "start:blockchain": "cd blockchain && npx hardhat node",
    "test:all": "npm run test:frontend && npm run test:ai && npm run test:blockchain",
    "test:frontend": "cd client && npm run test",
    "test:ai": "cd ai-engine && python -m pytest",
    "test:blockchain": "cd blockchain && npx hardhat test",
    "build": "cd client && npm run build",
    "deploy:local": "cd blockchain && npx hardhat run scripts/deploy.js --network localhost"
  }
}
```

#### **Individual Service Commands**
```bash
# Frontend Development
cd client
npm run dev                 # Start development server
npm run build               # Build for production
npm run preview             # Preview production build
npm run test                # Run tests

# AI Engine Development
cd ai-engine
python app.py               # Start Flask server
python train_model.py       # Train ML models
python -m pytest           # Run tests
pip freeze > requirements.txt  # Update dependencies

# Blockchain Development
cd blockchain
npx hardhat node            # Start local blockchain
npx hardhat compile         # Compile contracts
npx hardhat test            # Run contract tests
npx hardhat run scripts/deploy.js --network localhost  # Deploy contracts
```

---

## 🐛 Troubleshooting Guide

### **Common Issues & Solutions**

#### **Issue 1: Port Already in Use**
```bash
# Problem
Error: listen EADDRINUSE: address already in use :::3000

# Solution
# Kill processes using the port
netstat -ano | findstr :3000          # Windows
lsof -ti:3000 | xargs kill -9         # macOS/Linux

# Or use different ports
npm run dev -- --port 3001
```

#### **Issue 2: Python Module Not Found**
```bash
# Problem
ModuleNotFoundError: No module named 'tensorflow'

# Solution
# Ensure you're in the right directory and virtual environment
cd ai-engine
pip install -r requirements.txt

# For virtual environment (recommended)
python -m venv venv
source venv/bin/activate    # Linux/macOS
venv\Scripts\activate       # Windows
pip install -r requirements.txt
```

#### **Issue 3: Blockchain Connection Failed**
```bash
# Problem
Error: connection refused localhost:8545

# Solution
# Ensure Hardhat node is running
cd blockchain
npx hardhat node

# Check if process is running
netstat -an | findstr :8545   # Windows
netstat -an | grep :8545      # Linux/macOS
```

#### **Issue 4: Frontend Build Errors**
```bash
# Problem
Module not found or build failures

# Solution
# Clear cache and reinstall
cd client
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
npx vite --force
```

#### **Issue 5: Git Issues**
```bash
# Problem
Permission denied or authentication errors

# Solution
# Configure Git credentials
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# For HTTPS authentication
git config --global credential.helper store

# For SSH authentication
ssh-keygen -t rsa -b 4096 -C "your.email@example.com"
```

### **Performance Optimization**

#### **Development Environment**
```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"

# Enable parallel processing
npm config set jobs 2

# Use faster package manager (optional)
npm install -g pnpm
pnpm install  # Instead of npm install
```

#### **AI Engine Optimization**
```python
# Optimize TensorFlow for CPU
import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'

# Use GPU if available
import tensorflow as tf
print("GPU Available: ", tf.config.list_physical_devices('GPU'))
```

---

## 📊 Development Workflow

### **Daily Development Routine**

#### **1. Start Development Session**
```bash
# Pull latest changes
git pull origin main

# Check service status
npm run start:all

# Verify all services
curl http://localhost:5000/wallet-balance  # AI Engine
curl http://localhost:8545                 # Blockchain  
open http://localhost:3000                 # Frontend
```

#### **2. Development Process**
```bash
# Create feature branch
git checkout -b feature/new-component

# Make changes and test
# ... development work ...

# Run tests
npm run test:all

# Commit changes
git add .
git commit -m "feat: add new component"
git push origin feature/new-component
```

#### **3. Code Quality Checks**
```bash
# Frontend linting
cd client
npm run lint
npm run format

# Python code quality
cd ai-engine
black .                    # Code formatting
flake8 .                   # Linting
mypy .                     # Type checking

# Smart contract analysis
cd blockchain
npx hardhat check
npm run coverage
```

### **Release Process**

#### **Stable Version Creation**
```bash
# Ensure all tests pass
npm run test:all

# Create stable version
git add .
git commit -m "🏆 Stable Version: MostStableVersion_S3"
git tag -a "MostStableVersion_S3" -m "Production ready version"
git push origin --tags

# Update documentation
# Update STABLE_VERSION_GUIDE.md
# Update COMPREHENSIVE_DOCUMENTATION.md
```

#### **Rollback Procedure**
```bash
# List available stable versions
git tag -l

# Rollback to previous stable version
git checkout MostStableVersion_S2

# Create new branch from stable version
git checkout -b hotfix/critical-fix MostStableVersion_S2
```

---

## 🔍 Monitoring & Debugging

### **Development Tools**

#### **Browser DevTools**
```javascript
// Frontend debugging
console.log('Wallet State:', wallet);
console.error('API Error:', error);

// React DevTools
// Install React Developer Tools browser extension
// Components tab for component inspection
// Profiler tab for performance analysis
```

#### **Network Monitoring**
```bash
# Monitor API calls
curl -X GET http://localhost:5000/wallet-balance -v

# Monitor blockchain transactions
curl -X POST http://localhost:8545 \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'

# Frontend network tab
# Open browser DevTools > Network tab
# Monitor XHR/Fetch requests
```

#### **Log Monitoring**
```bash
# AI Engine logs
cd ai-engine
tail -f app.log

# Blockchain logs  
cd blockchain
npx hardhat node --verbose

# Frontend logs
# Check browser console
# Check terminal running Vite dev server
```

### **Performance Profiling**

#### **Frontend Performance**
```javascript
// React Profiler
import { Profiler } from 'react';

function onRenderCallback(id, phase, actualDuration) {
  console.log('Component:', id, 'Phase:', phase, 'Duration:', actualDuration);
}

<Profiler id="App" onRender={onRenderCallback}>
  <App />
</Profiler>
```

#### **AI Engine Profiling**
```python
# Memory profiling
import tracemalloc
tracemalloc.start()

# ... AI processing ...

current, peak = tracemalloc.get_traced_memory()
print(f"Current memory usage: {current / 1024 / 1024:.2f} MB")
print(f"Peak memory usage: {peak / 1024 / 1024:.2f} MB")
```

#### **Blockchain Profiling**
```bash
# Gas usage analysis
npx hardhat test --gas-reporter

# Transaction analysis
npx hardhat run scripts/analyze-transactions.js
```

---

## 📚 Learning Resources

### **Technology Documentation**
- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/
- **TensorFlow**: https://www.tensorflow.org/
- **Flask**: https://flask.palletsprojects.com/
- **Hardhat**: https://hardhat.org/
- **Solidity**: https://docs.soliditylang.org/

### **Best Practices**
- **React Patterns**: Component composition, hooks usage
- **Python Code Style**: PEP 8, type hints, docstrings
- **Smart Contract Security**: OpenZeppelin patterns, security audits
- **Git Workflow**: Feature branches, conventional commits

### **Community & Support**
- **GitHub Issues**: Project-specific issues and discussions
- **Stack Overflow**: Technical questions and answers
- **Discord/Telegram**: Real-time community support
- **Documentation**: This comprehensive guide and API docs

---

**🎯 This setup guide provides everything needed to get TerraTrust running in development mode, with comprehensive troubleshooting and workflow guidance.**

*Last Updated: August 24, 2025 | Version: MostStableVersion_S2+ | Status: Production Ready* ✅

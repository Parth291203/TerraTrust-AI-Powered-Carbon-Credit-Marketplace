# 🚀 TerraTrust - Setup Instructions for New Machine

## 📋 Prerequisites Installation

### **Step 1: Install Required Software**

#### **Windows Setup**
```bash
winget install OpenJS.NodeJS
winget install Python.Python.3.11
winget install Git.Git

node --version
npm --version
python --version
pip --version
git --version
```

#### **macOS Setup**
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

brew install node python@3.11 git

node --version && npm --version
python3 --version && pip3 --version
git --version
```

#### **Linux (Ubuntu/Debian) Setup**
```bash
sudo apt update && sudo apt upgrade -y

curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

sudo apt install python3.11 python3.11-pip python3.11-venv

sudo apt install git

node --version && npm --version
python3.11 --version && pip3 --version
git --version
```

---

## 📥 Project Setup

### **Step 2: Clone the Repository**
```bash
cd Desktop

git clone https://github.com/sujaykhond/TerraTrust.git
cd TerraTrust

ls -la
```

### **Step 3: Install Dependencies**

#### **Install Root Dependencies**
```bash
npm install
```

#### **Install AI Engine Dependencies**
```bash
cd ai-engine

python -m venv venv

# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt

cd ..
```

#### **Install Blockchain Dependencies**
```bash
cd blockchain

npm install

cd ..
```

#### **Install Frontend Dependencies**
```bash
cd client

npm install

cd ..
```

---

## ⚙️ Environment Configuration

### **Step 4: Create Environment Files**

#### **AI Engine Environment**
```bash
cd ai-engine
echo "FLASK_ENV=development
FLASK_DEBUG=True
TF_CPP_MIN_LOG_LEVEL=2" > .env
cd ..
```

#### **Blockchain Environment**
```bash
cd blockchain
touch .env
cd ..
```

#### **Frontend Environment**
```bash
cd client
touch .env
cd ..
```

---

## 🏃‍♂️ Running the Project

### **Step 5: Start All Services**

#### **Method 1: Start All Services at Once (Recommended)**
```bash
npm run start:all
```

#### **Method 2: Start Services Individually**

**Terminal 1 - Frontend:**
```bash
cd client
npm run dev
```

**Terminal 2 - AI Engine:**
```bash
cd ai-engine
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
python app.py
```

**Terminal 3 - Blockchain:**
```bash
cd blockchain
npx hardhat node
```

---

## ✅ Verification & Testing

### **Step 6: Verify Installation**

```bash
curl http://localhost:5000/wallet-balance

curl http://localhost:8545
```

**Open in browser:** http://localhost:3000

---

## 🐛 Troubleshooting

### **Port Already in Use**
```bash
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

### **Python Module Not Found**
```bash
cd ai-engine
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
pip install -r requirements.txt
```

### **Node Modules Issues**
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm cache clean --force
```

### **Virtual Environment Issues**
```bash
cd ai-engine
rm -rf venv
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
pip install -r requirements.txt
```

### **Git LFS Issues (If Large Files)**
```bash
git lfs install
git lfs pull
```

---

## 📊 Available NPM Scripts

```bash
npm run start:all        # Start all services
npm run start:frontend   # Start only frontend
npm run start:ai        # Start only AI engine
npm run start:blockchain # Start only blockchain

cd client && npm run dev     # Frontend development
cd client && npm run build   # Build for production
cd blockchain && npx hardhat test  # Run blockchain tests
```

---

## 🎯 Service URLs

- **Frontend:** http://localhost:3000
- **AI Engine:** http://localhost:5000  
- **Blockchain:** http://localhost:8545

---

## 📞 Quick Commands Summary

```bash
# Clone and setup
git clone https://github.com/sujaykhond/TerraTrust.git
cd TerraTrust
npm install

# Setup AI Engine
cd ai-engine
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
pip install -r requirements.txt
cd ..

# Setup Blockchain
cd blockchain && npm install && cd ..

# Setup Frontend  
cd client && npm install && cd ..

# Start everything
npm run start:all
```

---

## 🔧 Development Workflow

### **Daily Development Process**
```bash
# 1. Navigate to project directory
cd TerraTrust

# 2. Pull latest changes (if working in team)
git pull origin main

# 3. Activate Python environment (if using AI features)
cd ai-engine
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
cd ..

# 4. Start all services
npm run start:all

# 5. Open development URLs:
# Frontend: http://localhost:3000
# AI Engine: http://localhost:5000
# Blockchain: http://localhost:8545
```

---

## 🎯 Project Structure

```
TerraTrust/
├── ai-engine/          # Python Flask AI service
│   ├── app.py         # Main Flask application
│   ├── requirements.txt
│   └── models/        # AI models directory
├── blockchain/         # Ethereum blockchain service
│   ├── contracts/     # Smart contracts
│   ├── scripts/       # Deployment scripts
│   └── hardhat.config.js
├── client/            # React frontend
│   ├── src/           # React source code
│   ├── public/        # Static assets
│   └── package.json
└── package.json       # Root package.json
```

---

## 🌟 Features to Test

### **After Successful Setup**
1. **Frontend Interface** - Navigate to http://localhost:3000
2. **Wallet Display** - Check ETH and Carbon Credit balances
3. **AI Validation** - Upload images in Tokenize section
4. **Marketplace** - Browse available carbon credits
5. **Responsive Design** - Test on different screen sizes

### **Core Functionality**
- ✅ **Project Registration** - Submit carbon projects
- ✅ **AI-Powered Validation** - Automated project assessment  
- ✅ **Token Minting** - Create carbon credit tokens
- ✅ **Marketplace Trading** - Buy/sell carbon credits
- ✅ **Wallet Management** - Real-time balance tracking

---

## 🆘 Common Error Solutions

### **Error: Cannot find module**
```bash
rm -rf node_modules package-lock.json
npm install
```

### **Error: Python module not found**
```bash
cd ai-engine
pip install -r requirements.txt
```

### **Error: Port 3000 is already in use**
```bash
# Kill the process or use different port
npm run dev -- --port 3001
```

### **Error: Permission denied**
```bash
# On Windows, run as Administrator
# On macOS/Linux, check file permissions
chmod +x script-name
```

---

## 💡 Tips for Success

1. **Always activate Python virtual environment** before running AI engine
2. **Use separate terminals** for each service when debugging
3. **Check all three services are running** before testing functionality
4. **Clear browser cache** if frontend doesn't update
5. **Restart services** after making configuration changes

---

## 🎉 System Requirements

### **Minimum Requirements**
- **OS:** Windows 10+, macOS 10.15+, Ubuntu 18.04+
- **RAM:** 4GB minimum, 8GB recommended
- **Storage:** 2GB free space
- **Network:** Internet connection for dependencies

### **Recommended Setup**
- **RAM:** 8GB+ for smooth development
- **Storage:** 5GB+ for dependencies and models
- **CPU:** Multi-core processor for faster builds
- **Browser:** Chrome/Firefox/Safari latest versions

---

**🎉 You're now ready to run TerraTrust locally and contribute to the future of carbon credit markets!** 🌱💚

---

## 📋 Checklist

- [ ] Node.js 18+ installed
- [ ] Python 3.11+ installed  
- [ ] Git installed
- [ ] Repository cloned
- [ ] All dependencies installed
- [ ] Environment files created
- [ ] All services running
- [ ] Frontend accessible at localhost:3000
- [ ] AI Engine responding at localhost:5000
- [ ] Blockchain running at localhost:8545

**Happy coding! 🚀**

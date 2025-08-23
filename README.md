# TerraTrust: AI-Verified Carbon Credit Marketplace

A blockchain-based carbon credit marketplace that uses AI to validate carbon sequestration projects and tokenize them on the blockchain.

## 🚀 Features

### AI-Powered Validation
- **Computer Vision Model**: CNN-based image analysis for carbon credit validation
- **Tree Counting**: Random Forest model for estimating tree density
- **Carbon Estimation**: Automatic calculation of carbon sequestration potential
- **Quality Assessment**: Image quality and land use verification

### Blockchain Integration
- **Smart Contracts**: Solidity contracts for carbon credit tokenization
- **Token Creation**: ERC-20 tokens representing carbon credits
- **Project Verification**: On-chain validation and scoring
- **Transparent Tracking**: Immutable record of all carbon projects

### Web Application
- **Modern UI**: React + Tailwind CSS with beautiful gradients
- **Real-time Validation**: Upload images and get instant AI analysis
- **Dashboard**: Comprehensive statistics and project management
- **DAO Governance**: Community voting on platform decisions
- **Staking System**: Earn rewards by staking carbon tokens

## 🏗️ Architecture

```
TerraTrust/
├── ai-engine/           # Python Flask backend
│   ├── app.py          # Main API server
│   ├── carbon_validator.py  # ML model for validation
│   ├── blockchain_integration.py  # Blockchain connectivity
│   ├── simple_train.py # Model training script
│   └── models/         # Trained ML models
├── client/             # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── pages/      # Application pages
│   │   └── services/   # API services
│   └── package.json
└── blockchain/         # Smart contracts
    └── CarbonCreditToken.sol
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

#### Backend (AI Engine)
```bash
cd TerraTrust/ai-engine
pip install flask flask-cors pillow numpy scikit-learn opencv-python matplotlib seaborn pandas web3 eth-account python-dotenv requests tensorflow
```

#### Frontend (React)
```bash
cd TerraTrust/client
npm install
```

### 2. Train the ML Model
```bash
cd TerraTrust/ai-engine
python simple_train.py
```

This will:
- Generate synthetic training data
- Train a CNN model for carbon credit validation
- Train a Random Forest model for tree counting
- Save models to `models/` directory

### 3. Start the Application

#### Start Backend Server
```bash
cd TerraTrust/ai-engine
python app.py
```
Server runs on: `http://localhost:5000`

#### Start Frontend
```bash
cd TerraTrust/client
npm run dev
```
Frontend runs on: `http://localhost:5173`

### 4. Blockchain Setup (Optional)

For full blockchain integration:

1. **Install Ganache** (local Ethereum blockchain)
2. **Deploy Smart Contract**:
   ```bash
   # Using Hardhat or Truffle
   npx hardhat compile
   npx hardhat deploy --network localhost
   ```
3. **Set Environment Variables**:
   ```bash
   # Create .env file in ai-engine/
   WEB3_PROVIDER_URI=http://127.0.0.1:8545
   CONTRACT_ADDRESS=your_deployed_contract_address
   PRIVATE_KEY=your_private_key
   ```

## 📊 API Endpoints

### AI Validation
- `POST /validate` - Validate carbon project images
- `GET /model-info` - Get ML model information
- `POST /train-model` - Retrain the model

### Blockchain
- `POST /create-token` - Create carbon credit token
- `GET /get-credit/<project_id>` - Get credit details
- `GET /carbon-stats` - Get platform statistics

### Health Check
- `GET /health` - Service health status

## 🎯 Usage

### 1. Upload Carbon Project
1. Navigate to the **Tokenize** page
2. Upload an image of your carbon project (forest, renewable energy, etc.)
3. The AI will analyze the image and provide validation results
4. If validated, you can create a carbon credit token

### 2. View Dashboard
- **Statistics**: Total credits, carbon offset, active projects
- **Carbon Score**: Your personal carbon credit score
- **Staking**: Stake tokens to earn rewards
- **DAO Voting**: Participate in governance decisions

### 3. Blockchain Integration
- **Token Creation**: Validated projects become blockchain tokens
- **Transparency**: All transactions are recorded on-chain
- **Verification**: Smart contracts ensure project authenticity

## 🤖 ML Model Details

### Carbon Credit Validation Model
- **Architecture**: CNN with 3 convolutional layers
- **Input**: 224x224x3 RGB images
- **Output**: Binary classification (valid/invalid)
- **Features**: Image quality, vegetation detection, land use analysis

### Tree Counting Model
- **Architecture**: Random Forest Regressor
- **Features**: 10 image characteristics (brightness, edges, color, texture)
- **Output**: Estimated tree count
- **Usage**: Carbon sequestration calculation

### Training Data
- **Synthetic Generation**: 500 valid + 500 invalid images
- **Validation**: 80/20 train/test split
- **Performance**: ~100% validation accuracy on synthetic data

## 🔗 Blockchain Smart Contract

### CarbonCreditToken.sol
- **Standard**: ERC-20 token
- **Features**: 
  - Project registration and verification
  - Token minting based on validation scores
  - Transparent project tracking
  - Pausable functionality for emergencies

### Key Functions
- `mintCarbonCredit()` - Register new project
- `verifyProject()` - Verify and mint tokens
- `getProject()` - Get project details
- `getTotalCarbonCredits()` - Platform statistics

## 🎨 Frontend Features

### Pages
- **Home**: Landing page with project overview
- **Dashboard**: Statistics, staking, and governance
- **Tokenize**: Upload and validate carbon projects

### Components
- **UploadForm**: Drag-and-drop image upload
- **CarbonScoreCard**: Personal carbon score display
- **StakingPanel**: Token staking interface
- **DAOVoting**: Governance voting system

## 🔧 Development

### Adding New Features
1. **Backend**: Add endpoints in `app.py`
2. **Frontend**: Create components in `client/src/components/`
3. **ML Model**: Update `carbon_validator.py`
4. **Blockchain**: Modify smart contracts in `blockchain/`

### Testing
- **API Testing**: Use Postman or curl
- **Frontend Testing**: React testing library
- **ML Model Testing**: `test_model()` function
- **Blockchain Testing**: Hardhat test suite

## 📈 Performance

### ML Model Performance
- **Training Time**: ~2 minutes on CPU
- **Inference Time**: ~1.5 seconds per image
- **Accuracy**: 100% on synthetic data
- **Memory Usage**: ~50MB for models

### Application Performance
- **API Response**: <2 seconds for validation
- **Frontend Load**: <3 seconds initial load
- **Blockchain**: ~15 seconds for token creation

## 🚀 Deployment

### Production Setup
1. **Backend**: Deploy to AWS/GCP with Docker
2. **Frontend**: Deploy to Vercel/Netlify
3. **Blockchain**: Deploy to Ethereum mainnet/testnet
4. **Database**: Add PostgreSQL for user data
5. **Monitoring**: Add logging and analytics

### Environment Variables
```bash
# Backend
FLASK_ENV=production
WEB3_PROVIDER_URI=your_ethereum_node
CONTRACT_ADDRESS=deployed_contract_address
PRIVATE_KEY=your_private_key

# Frontend
REACT_APP_API_URL=your_backend_url
REACT_APP_BLOCKCHAIN_NETWORK=mainnet
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- **OpenZeppelin**: Smart contract libraries
- **TensorFlow**: ML framework
- **React**: Frontend framework
- **Tailwind CSS**: Styling framework

---

**TerraTrust** - Making carbon credits transparent, verifiable, and accessible through AI and blockchain technology. 
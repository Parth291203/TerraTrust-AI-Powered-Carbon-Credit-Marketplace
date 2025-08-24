import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useWallet } from '../contexts/WalletContext';

const EnhancedMarketplace = () => {
  const [carbonCredits, setCarbonCredits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price');
  const [selectedCredit, setSelectedCredit] = useState(null);
  const [showWalletModal, setShowWalletModal] = useState(false);
  
  // Get wallet functions
  const { 
    walletData, 
    purchaseCarbonCredits, 
    sellCarbonCredits, 
    getEthBalance 
  } = useWallet();

  // Mock data for carbon credits with Andromeda OS integration
  const mockCarbonCredits = [
    {
      id: 1,
      tokenId: "ANDR-CC-001",
      contractAddress: "andr1...",
      projectName: "Amazon Rainforest Conservation",
      carbonAmount: 100,
      pricePerTon: 25,
      priceInEth: 1.5,
      totalValue: 2500,
      verificationStatus: "verified",
      location: "Brazil",
      projectType: "Forest Conservation",
      vintage: "2024",
      standard: "VCS",
      seller: "GreenTech Solutions",
      sellerAddress: "andr1abc123...",
      sellerRating: 4.8,
      andromedaApps: ["cw721", "marketplace", "auction"],
      verified: true,
      chainId: "andromeda-1"
    },
    {
      id: 2,
      tokenId: "COSMOS-CC-002", 
      contractAddress: "cosmos1...",
      projectName: "Solar Farm India",
      carbonAmount: 250,
      pricePerTon: 18,
      priceInEth: 2.8,
      totalValue: 4500,
      verificationStatus: "verified",
      location: "Rajasthan, India",
      projectType: "Renewable Energy",
      vintage: "2024",
      standard: "Gold Standard",
      seller: "SolarTech India",
      sellerAddress: "cosmos1def456...",
      sellerRating: 4.9,
      andromedaApps: ["cw721", "marketplace"],
      verified: true,
      chainId: "cosmoshub-4"
    },
    {
      id: 3,
      tokenId: "TERRA-CC-003",
      contractAddress: "terra1...",
      projectName: "Wind Energy Kenya",
      carbonAmount: 75,
      pricePerTon: 22,
      totalValue: 1650,
      verificationStatus: "pending",
      location: "Turkana, Kenya",
      projectType: "Renewable Energy",
      vintage: "2024",
      standard: "CDM",
      seller: "African Wind Power",
      sellerAddress: "terra1ghi789...",
      sellerRating: 4.6,
      andromedaApps: ["cw721", "auction"],
      verified: false,
      chainId: "phoenix-1"
    }
  ];

  useEffect(() => {
    setCarbonCredits(mockCarbonCredits);
    // Remove checkWalletConnection as we're using WalletContext
  }, []);

  const checkWalletConnection = async () => {
    // Check for Keplr wallet (Cosmos ecosystem)
    if (window.keplr) {
      try {
        // Try to enable multiple chains
        const chains = ["cosmoshub-4", "andromeda-1"];
        for (const chain of chains) {
          try {
            await window.keplr.enable(chain);
          } catch (e) {
            console.log(`Chain ${chain} not available`);
          }
        }
        
        const offlineSigner = window.getOfflineSigner("cosmoshub-4");
        const accounts = await offlineSigner.getAccounts();
        
        setWallet({
          address: accounts[0].address,
          type: "keplr",
          connected: true,
          supportedChains: chains
        });
        
        updateWalletBalance(accounts[0].address);
      } catch (error) {
        console.error("Wallet connection failed:", error);
      }
    }
  };

  const connectWallet = async (walletType) => {
    if (walletType === "keplr" && window.keplr) {
      try {
        await window.keplr.enable("cosmoshub-4");
        const offlineSigner = window.getOfflineSigner("cosmoshub-4");
        const accounts = await offlineSigner.getAccounts();
        
        setWallet({
          address: accounts[0].address,
          type: "keplr",
          connected: true
        });
        
        updateWalletBalance(accounts[0].address);
        setShowWalletModal(false);
      } catch (error) {
        console.error("Keplr connection failed:", error);
      }
    } else if (walletType === "station") {
      try {
        if (window.station) {
          const result = await window.station.connect();
          setWallet({
            address: result.address,
            type: "station",
            connected: true
          });
          setShowWalletModal(false);
        }
      } catch (error) {
        console.error("Station wallet connection failed:", error);
      }
    } else if (walletType === "andromeda") {
      // Andromeda OS wallet connection
      try {
        // This would connect to Andromeda OS wallet when available
        alert("Andromeda OS wallet integration coming soon!");
      } catch (error) {
        console.error("Andromeda wallet connection failed:", error);
      }
    }
  };

  const updateWalletBalance = async (address) => {
    // In real implementation, this would query actual balances
    setWalletBalance({
      cosmos: Math.random() * 1000,
      andromeda: Math.random() * 500,
      terra: Math.random() * 800
    });
  };

  const purchaseCarbonCredit = async (credit) => {
    if (!walletData?.address) {
      alert('Please connect your wallet first using the navbar wallet display');
      return;
    }

    setLoading(true);
    try {
      // Check if user has enough ETH
      const ethCost = credit.priceInEth || (credit.carbonAmount * 0.01); // Default pricing
      
      if (getEthBalance() < ethCost) {
        alert('Insufficient ETH balance');
        return;
      }

      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Update wallet with purchase
      const success = purchaseCarbonCredits({
        amount: credit.carbonAmount,
        price: ethCost,
        projectType: credit.projectName
      });
      
      if (success) {
        alert(`Successfully purchased ${credit.carbonAmount} tons of carbon credits from ${credit.projectName}!\nCost: ${ethCost.toFixed(4)} ETH\nNew token added to your wallet!`);
        
        // Remove credit from marketplace (simulate sold out)
        setCarbonCredits(prev => prev.filter(c => c.id !== credit.id));
      } else {
        alert("Purchase failed. Please check your balance and try again.");
      }
      
    } catch (error) {
      console.error("Purchase failed:", error);
      alert("Purchase failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const createAuction = async (credit) => {
    if (!walletData?.address) {
      alert('Please connect your wallet first using the navbar wallet display');
      return;
    }

    try {
      // Simulate creating auction on Andromeda OS
      const auctionData = {
        token_id: credit.tokenId,
        start_price: credit.pricePerTon,
        duration: 7 * 24 * 3600, // 7 days
        seller: walletData?.address || 'Unknown'
      };

      alert(`Auction created for ${credit.projectName}! Starting price: $${credit.pricePerTon}/ton`);
    } catch (error) {
      console.error("Auction creation failed:", error);
    }
  };

  const filteredCredits = carbonCredits.filter(credit => {
    if (filter === 'all') return true;
    if (filter === 'verified') return credit.verificationStatus === 'verified';
    if (filter === 'renewable') return credit.projectType === 'Renewable Energy';
    if (filter === 'conservation') return credit.projectType === 'Forest Conservation';
    if (filter === 'andromeda') return credit.chainId === 'andromeda-1';
    if (filter === 'cosmos') return credit.chainId === 'cosmoshub-4';
    if (filter === 'terra') return credit.chainId === 'phoenix-1';
    return true;
  });

  const sortedCredits = filteredCredits.sort((a, b) => {
    if (sortBy === 'price') return a.pricePerTon - b.pricePerTon;
    if (sortBy === 'amount') return b.carbonAmount - a.carbonAmount;
    if (sortBy === 'rating') return b.sellerRating - a.sellerRating;
    return 0;
  });

  const getChainIcon = (chainId) => {
    switch (chainId) {
      case 'andromeda-1': return '🚀';
      case 'cosmoshub-4': return '⚛️';
      case 'phoenix-1': return '🌍';
      default: return '🔗';
    }
  };

  const getChainName = (chainId) => {
    switch (chainId) {
      case 'andromeda-1': return 'Andromeda';
      case 'cosmoshub-4': return 'Cosmos Hub';
      case 'phoenix-1': return 'Terra';
      default: return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">
                Enhanced <span className="text-emerald-400">Marketplace</span>
              </h1>
              <p className="text-xl text-gray-300">
                Powered by Andromeda OS & Cosmos Ecosystem
              </p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-sm text-gray-400">Supported Networks:</span>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs">🚀 Andromeda</span>
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs">⚛️ Cosmos</span>
                  <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs">🌍 Terra</span>
                </div>
              </div>
            </div>
            
            {/* Enhanced Wallet Connection */}
            <div className="mt-4 lg:mt-0">
              {walletData?.address ? (
                <div 
                  className="glass-card p-4 rounded-xl border border-emerald-400/30"
                  style={{
                    background: "rgba(16, 185, 129, 0.1)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="text-emerald-400 font-semibold mb-2">Multi-Chain Wallet Connected</div>
                  <div className="text-sm text-white/80 mb-2">
                    {walletData?.address ? `${walletData.address.slice(0, 8)}...${walletData.address.slice(-6)}` : 'Not connected'}
                  </div>
                  <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span>⚛️ ATOM:</span>
                      <span>{walletBalance.cosmos.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>🚀 ANDR:</span>
                      <span>{walletBalance.andromeda.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>🌍 LUNA:</span>
                      <span>{walletBalance.terra.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <motion.button
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowWalletModal(true)}
                >
                  Connect Multi-Chain Wallet
                </motion.button>
              )}
            </div>
          </div>

          {/* Enhanced Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {['all', 'verified', 'renewable', 'conservation', 'andromeda', 'cosmos', 'terra'].map((filterOption) => (
                <button
                  key={filterOption}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    filter === filterOption
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                  onClick={() => setFilter(filterOption)}
                >
                  {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                </button>
              ))}
            </div>
            
            <select
              className="px-4 py-2 bg-white/10 text-white rounded-lg border border-white/20 focus:border-emerald-400 focus:outline-none"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="price">Sort by Price</option>
              <option value="amount">Sort by Amount</option>
              <option value="rating">Sort by Rating</option>
            </select>
          </div>
        </motion.div>

        {/* Enhanced Carbon Credits Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {sortedCredits.map((credit, index) => (
            <motion.div
              key={credit.id}
              className="glass-card p-6 rounded-2xl border border-white/20 hover:border-emerald-400/50 transition-all duration-300"
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(10px)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Chain Badge */}
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm font-medium flex items-center gap-1">
                  {getChainIcon(credit.chainId)} {getChainName(credit.chainId)}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  credit.verificationStatus === 'verified' 
                    ? 'bg-emerald-500/20 text-emerald-300' 
                    : 'bg-yellow-500/20 text-yellow-300'
                }`}>
                  {credit.verificationStatus}
                </span>
              </div>

              {/* Project Image */}
              <div className="w-full h-48 bg-gradient-to-br from-emerald-400/20 to-blue-500/20 rounded-xl mb-4 flex items-center justify-center">
                <div className="text-4xl">🌱</div>
              </div>

              {/* Credit Details */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white mb-2">{credit.projectName}</h3>
                
                <div className="text-sm text-gray-300 space-y-1">
                  <div>🆔 Token: {credit.tokenId}</div>
                  <div>📍 {credit.location}</div>
                  <div>🏷️ {credit.projectType}</div>
                  <div>📅 Vintage: {credit.vintage}</div>
                  <div>⭐ Standard: {credit.standard}</div>
                </div>
              </div>

              {/* Andromeda Apps */}
              <div className="mb-4">
                <div className="text-xs text-gray-400 mb-1">Andromeda Apps:</div>
                <div className="flex flex-wrap gap-1">
                  {credit.andromedaApps.map((app, idx) => (
                    <span key={idx} className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pricing Info */}
              <div className="mb-4 p-3 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl font-bold text-emerald-400">${credit.pricePerTon}</span>
                  <span className="text-sm text-gray-300">per ton CO₂</span>
                </div>
                <div className="text-sm text-gray-300">
                  <div>Amount: {credit.carbonAmount} tons</div>
                  <div>Total Value: ${credit.totalValue}</div>
                </div>
              </div>

              {/* Seller Info */}
              <div className="mb-4 text-sm text-gray-300">
                <div>Seller: {credit.seller}</div>
                <div className="flex items-center">
                  Rating: {credit.sellerRating}/5.0 
                  <span className="ml-1 text-yellow-400">⭐</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {credit.sellerAddress.slice(0, 12)}...
                </div>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <motion.button
                    className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => purchaseCarbonCredit(credit)}
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Buy Now'}
                  </motion.button>
                  <motion.button
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedCredit(credit)}
                  >
                    Details
                  </motion.button>
                </div>
                
                {credit.andromedaApps.includes('auction') && (
                  <motion.button
                    className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => createAuction(credit)}
                  >
                    🔨 Create Auction
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Wallet Modal */}
        {showWalletModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setShowWalletModal(false)}
          >
            <motion.div
              className="glass-card p-8 rounded-2xl max-w-md w-full"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(20px)",
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-white mb-6">Connect Multi-Chain Wallet</h2>
              
              <div className="space-y-4">
                <motion.button
                  className="w-full p-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-semibold flex items-center justify-between"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => connectWallet('keplr')}
                >
                  <div className="flex items-center gap-3">
                    <span>⚛️</span>
                    <span>Keplr Wallet</span>
                  </div>
                  <span className="text-sm">Cosmos & Andromeda</span>
                </motion.button>
                
                <motion.button
                  className="w-full p-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-semibold flex items-center justify-between"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => connectWallet('station')}
                >
                  <div className="flex items-center gap-3">
                    <span>🌍</span>
                    <span>Terra Station</span>
                  </div>
                  <span className="text-sm">Terra Ecosystem</span>
                </motion.button>
                
                <motion.button
                  className="w-full p-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold flex items-center justify-between"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => connectWallet('andromeda')}
                >
                  <div className="flex items-center gap-3">
                    <span>🚀</span>
                    <span>Andromeda OS</span>
                  </div>
                  <span className="text-sm">Coming Soon</span>
                </motion.button>
              </div>
              
              <div className="mt-6 text-center">
                <button
                  className="text-gray-400 hover:text-white transition-colors"
                  onClick={() => setShowWalletModal(false)}
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Enhanced Credit Details Modal */}
        {selectedCredit && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedCredit(null)}
          >
            <motion.div
              className="glass-card p-8 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(20px)",
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-white">{selectedCredit.projectName}</h2>
                <button
                  className="text-gray-400 hover:text-white text-2xl"
                  onClick={() => setSelectedCredit(null)}
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-6 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Blockchain Details</h3>
                  <p>Network: {getChainName(selectedCredit.chainId)} {getChainIcon(selectedCredit.chainId)}</p>
                  <p>Contract: {selectedCredit.contractAddress}</p>
                  <p>Token ID: {selectedCredit.tokenId}</p>
                  <p>Andromeda Apps: {selectedCredit.andromedaApps.join(', ')}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Project Details</h3>
                  <p>Location: {selectedCredit.location}</p>
                  <p>Project Type: {selectedCredit.projectType}</p>
                  <p>Vintage Year: {selectedCredit.vintage}</p>
                  <p>Standard: {selectedCredit.standard}</p>
                  <p>Verification Status: {selectedCredit.verificationStatus}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Credit Information</h3>
                  <p>Carbon Amount: {selectedCredit.carbonAmount} tons CO₂</p>
                  <p>Price per Ton: ${selectedCredit.pricePerTon}</p>
                  <p>Total Value: ${selectedCredit.totalValue}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Seller Information</h3>
                  <p>Seller: {selectedCredit.seller}</p>
                  <p>Address: {selectedCredit.sellerAddress}</p>
                  <p>Rating: {selectedCredit.sellerRating}/5.0 ⭐</p>
                </div>
              </div>
              
              <div className="mt-6 flex gap-4">
                <motion.button
                  className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    purchaseCarbonCredit(selectedCredit);
                    setSelectedCredit(null);
                  }}
                >
                  Purchase Now
                </motion.button>
                <motion.button
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCredit(null)}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default EnhancedMarketplace;

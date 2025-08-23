import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaLeaf } from "react-icons/fa";

const Marketplace = () => {
  const [carbonCredits, setCarbonCredits] = useState([]);
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price');
  const [selectedCredit, setSelectedCredit] = useState(null);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [walletBalance, setWalletBalance] = useState({ cosmos: 0, andromeda: 0 });
  const [buyAmount, setBuyAmount] = useState('');
  const [selectedListing, setSelectedListing] = useState(null);

  // Mock data for carbon credits
  const mockCarbonCredits = [
    {
      id: 1,
      tokenId: "CC-001",
      projectName: "Amazon Rainforest Conservation",
      carbonAmount: 100,
      pricePerTon: 25,
      totalValue: 2500,
      verificationStatus: "verified",
      location: "Brazil",
      projectType: "Forest Conservation",
      vintage: "2024",
      standard: "VCS",
      seller: "GreenTech Solutions",
      sellerRating: 4.8,
      image: "/api/placeholder/300/200"
    },
    {
      id: 2,
      tokenId: "CC-002", 
      projectName: "Solar Farm India",
      carbonAmount: 250,
      pricePerTon: 18,
      totalValue: 4500,
      verificationStatus: "verified",
      location: "Rajasthan, India",
      projectType: "Renewable Energy",
      vintage: "2024",
      standard: "Gold Standard",
      seller: "SolarTech India",
      sellerRating: 4.9,
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      tokenId: "CC-003",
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
      sellerRating: 4.6,
      image: "/api/placeholder/300/200"
    }
  ];

  useEffect(() => {
    setCarbonCredits(mockCarbonCredits);
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    // Check for Keplr wallet (Cosmos ecosystem)
    if (window.keplr) {
      try {
        // Connect to Cosmos Hub
        await window.keplr.enable("cosmoshub-4");
        const offlineSigner = window.getOfflineSigner("cosmoshub-4");
        const accounts = await offlineSigner.getAccounts();
        
        setWallet({
          address: accounts[0].address,
          type: "keplr",
          connected: true
        });
        
        // Get wallet balance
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
      // Terra Station wallet connection
      try {
        const stationWallet = window.station;
        if (stationWallet) {
          const result = await stationWallet.connect();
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
    }
  };

  const updateWalletBalance = async (address) => {
    // Mock balance update - in real implementation, query blockchain
    setWalletBalance({
      cosmos: Math.random() * 1000,
      andromeda: Math.random() * 500
    });
  };

  const purchaseCarbonCredit = async (credit) => {
    if (!wallet?.connected) {
      setShowWalletModal(true);
      return;
    }

    setLoading(true);
    try {
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update UI
      alert(`Successfully purchased ${credit.carbonAmount} tons of carbon credits from ${credit.projectName}!`);
      
      // Update wallet balance
      updateWalletBalance(wallet.address);
    } catch (error) {
      console.error("Purchase failed:", error);
      alert("Purchase failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (listing, buyAmount) => {
    if (!buyAmount || buyAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    try {
      // Simulate purchase transaction
      const purchaseData = {
        listing_id: listing.id,
        buyer_address: '0x1234...', // User's wallet address
        amount: parseInt(buyAmount),
        total_price: listing.pricePerTon * parseInt(buyAmount)
      };

      // In a real implementation, this would interact with the blockchain
      console.log('Purchase transaction:', purchaseData);
      
      alert(`Successfully purchased ${buyAmount} tokens for ${purchaseData.total_price} USD`);
      
      // Refresh listings (using mock data for now)
      // fetchMarketplaceListings();
    } catch (error) {
      console.error('Error purchasing tokens:', error);
      alert('Error purchasing tokens. Please try again.');
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'high': return '🌳';
      case 'medium': return '🌿';
      case 'low': return '🌱';
      default: return '🌍';
    }
  };

  const filteredListings = carbonCredits.filter(listing => {
    if (filter === 'all') return true;
    return listing.environmental_impact === filter;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Carbon Credit Marketplace
        </h1>
        <p className="text-gray-600">
          Trade AI-verified carbon credits backed by real environmental impact
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaChartLine className="text-green-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Listings</p>
              <p className="text-2xl font-bold text-gray-900">{carbonCredits.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaLeaf className="text-green-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Carbon Offset</p>
              <p className="text-2xl font-bold text-gray-900">
                {carbonCredits.reduce((sum, listing) => sum + listing.carbonAmount, 0)} kg
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaCoins className="text-green-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">
                ${carbonCredits.reduce((sum, listing) => sum + listing.totalValue, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaShoppingCart className="text-green-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Avg. Price</p>
              <p className="text-2xl font-bold text-gray-900">
                ${(carbonCredits.reduce((sum, listing) => sum + listing.pricePerTon, 0) / carbonCredits.length || 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Listings
          </button>
          <button
            onClick={() => setFilter('high')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === 'high'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            🌳 High Impact
          </button>
          <button
            onClick={() => setFilter('medium')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === 'medium'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            🌿 Medium Impact
          </button>
          <button
            onClick={() => setFilter('low')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === 'low'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            🌱 Low Impact
          </button>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((listing) => (
          <div key={listing.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-2xl mr-2">{getImpactIcon(listing.environmental_impact)}</span>
                  <span className={`font-semibold ${getImpactColor(listing.environmental_impact)}`}>
                    {listing.environmental_impact.charAt(0).toUpperCase() + listing.environmental_impact.slice(1)} Impact
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">${listing.pricePerTon}</p>
                  <p className="text-sm text-gray-500">per token</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Project ID:</span>
                  <span className="font-medium">{listing.project_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Available:</span>
                  <span className="font-medium">{listing.amount.toLocaleString()} tokens</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Carbon Offset:</span>
                  <span className="font-medium">{listing.carbonAmount} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Validation Score:</span>
                  <span className="font-medium">{(listing.validation_score * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Price:</span>
                  <span className="font-medium text-green-600">${listing.total_price.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedListing(listing)}
                  className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
                >
                  Buy Now
                </button>
                <button
                  onClick={() => {
                    // Add to watchlist functionality
                    alert('Added to watchlist!');
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Watch
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Buy Modal */}
      {selectedListing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Purchase Carbon Credits</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount to Buy (tokens)
                </label>
                <input
                  type="number"
                  value={buyAmount}
                  onChange={(e) => setBuyAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter amount"
                  min="1"
                  max={selectedListing.amount}
                />
              </div>

              {buyAmount && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span>Price per token:</span>
                    <span>${selectedListing.pricePerTon}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>Total cost:</span>
                    <span className="font-bold text-green-600">
                      ${(selectedListing.pricePerTon * parseInt(buyAmount || 0)).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carbon offset:</span>
                    <span>{(selectedListing.carbonAmount * parseInt(buyAmount || 0) / 100).toFixed(1)} kg</span>
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => handlePurchase(selectedListing, buyAmount)}
                  className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
                  disabled={!buyAmount || buyAmount <= 0}
                >
                  Confirm Purchase
                </button>
                <button
                  onClick={() => {
                    setSelectedListing(null);
                    setBuyAmount('');
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace; 
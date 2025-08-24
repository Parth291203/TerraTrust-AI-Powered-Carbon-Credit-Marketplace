import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaLeaf } from "react-icons/fa";
import { useWallet } from '../contexts/WalletContext';

const Marketplace = () => {
  const [carbonCredits, setCarbonCredits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price');
  const [selectedCredit, setSelectedCredit] = useState(null);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [buyAmount, setBuyAmount] = useState('');
  const [selectedListing, setSelectedListing] = useState(null);

  // Get wallet functions
  const { 
    walletData, 
    purchaseCarbonCredits, 
    sellCarbonCredits, 
    getEthBalance 
  } = useWallet();

  // Mock data for carbon credits
  const mockCarbonCredits = [
    {
      id: 1,
      tokenId: "CC-001",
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
      sellerRating: 4.8,
      image: "/api/placeholder/300/200"
    },
    {
      id: 2,
      tokenId: "CC-002", 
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
      sellerRating: 4.9,
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      tokenId: "CC-003",
      projectName: "Wind Power Kenya",
      carbonAmount: 150,
      pricePerTon: 22,
      totalValue: 3300,
      verificationStatus: "verified",
      location: "Nairobi, Kenya",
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
    try {
      // Check for Keplr wallet (Cosmos ecosystem)
      if (window.keplr) {
        await window.keplr.enable("cosmoshub-4");
        const offlineSigner = window.getOfflineSigner("cosmoshub-4");
        const accounts = await offlineSigner.getAccounts();
        setWallet({
          connected: true,
          address: accounts[0].address,
          type: "keplr"
        });
        updateWalletBalance(accounts[0].address);
      }
    } catch (error) {
      console.log("Wallet not connected:", error);
    }
  };

  const purchaseCarbonCredit = async (credit) => {
    if (!walletData?.address) {
      setShowWalletModal(true);
      return;
    }

    setLoading(true);
    try {
      // Calculate ETH cost
      const ethCost = credit.priceInEth || (credit.carbonAmount * 0.01);
      
      if (getEthBalance() < ethCost) {
        alert('Insufficient ETH balance');
        setLoading(false);
        return;
      }

      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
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

  useEffect(() => {
    setCarbonCredits(mockCarbonCredits);
  }, []);

  const handlePurchase = async (listing, buyAmount) => {
    if (!walletData?.address) {
      alert('Please connect your wallet first using the navbar wallet display');
      return;
    }

    if (!buyAmount || buyAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      // Calculate ETH cost
      const ethCost = listing.priceInEth || (listing.carbonAmount * 0.01);
      
      if (getEthBalance() < ethCost) {
        alert('Insufficient ETH balance');
        setLoading(false);
        return;
      }

      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update wallet with purchase
      const success = purchaseCarbonCredits({
        amount: parseInt(buyAmount),
        price: ethCost,
        projectType: listing.projectName
      });
      
      if (success) {
        alert(`Successfully purchased ${buyAmount} tons of carbon credits from ${listing.projectName}!\nCost: ${ethCost.toFixed(4)} ETH\nNew token added to your wallet!`);
        
        // Remove credit from marketplace (simulate sold out)
        setCarbonCredits(prev => prev.filter(c => c.id !== listing.id));
      } else {
        alert("Purchase failed. Please check your balance and try again.");
      }
      
    } catch (error) {
      console.error('Error purchasing tokens:', error);
      alert('Error purchasing tokens. Please try again.');
    } finally {
      setLoading(false);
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
            <FaChartLine className="text-green-500 text-2xl mr-3" />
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
            <FaLeaf className="text-green-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Avg Price</p>
              <p className="text-2xl font-bold text-gray-900">
                ${(carbonCredits.reduce((sum, listing) => sum + listing.pricePerTon, 0) / carbonCredits.length || 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['all', 'high', 'medium', 'low'].map((filterType) => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType)}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === filterType
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {filterType === 'all' ? 'All Listings' : `${filterType.charAt(0).toUpperCase()}${filterType.slice(1)} Impact`}
          </button>
        ))}
      </div>

      {/* Credits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredListings.map((listing) => (
          <motion.div
            key={listing.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  {listing.verificationStatus}
                </span>
                <span className="text-lg font-bold text-gray-900">
                  {listing.tokenId}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {listing.projectName}
              </h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{listing.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium">{listing.projectType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Carbon:</span>
                  <span className="font-medium">{listing.carbonAmount} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Standard:</span>
                  <span className="font-medium">{listing.standard}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Price per ton</p>
                  <p className="text-2xl font-bold text-green-600">${listing.pricePerTon}</p>
                </div>
                <button
                  onClick={() => purchaseCarbonCredit(listing)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Purchase
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Wallet Modal */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Connect Wallet</h3>
            <div className="space-y-3">
              <p className="text-gray-600 mb-4">
                Please use the wallet display in the navigation bar to connect your wallet.
              </p>
              <button
                onClick={() => setShowWalletModal(false)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;

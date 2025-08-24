import React, { useState, useEffect } from 'react';
import { FaHandHoldingUsd, FaChartLine, FaShieldAlt, FaCalculator } from 'react-icons/fa';
import { useWallet } from '../contexts/WalletContext';

const LendingPool = () => {
  const [lendingPools, setLendingPools] = useState([]);
  const [userPools, setUserPools] = useState([]);
  const [selectedPool, setSelectedPool] = useState(null);
  const [action, setAction] = useState('deposit'); // deposit, borrow, repay
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Get wallet functions
  const { 
    walletData, 
    stakeTokens, 
    updateEthBalance, 
    getEthBalance,
    getTotalCarbonCredits 
  } = useWallet();

  useEffect(() => {
    fetchLendingPools();
  }, []);

  const fetchLendingPools = async () => {
    try {
      // Simulate fetching lending pools
      const mockPools = [
        {
          id: 'pool_1',
          name: 'Carbon Credit Lending Pool',
          collateral_token: 'TTCC',
          total_collateral: 5000000,
          total_borrowed: 2000000,
          utilization_rate: 0.4,
          interest_rate: 0.08,
          liquidation_threshold: 0.8,
          health_factor: 1.5,
          user_collateral: 100000,
          user_borrowed: 50000,
          status: 'active'
        },
        {
          id: 'pool_2',
          name: 'Environmental Impact Pool',
          collateral_token: 'TTCC',
          total_collateral: 3000000,
          total_borrowed: 1500000,
          utilization_rate: 0.5,
          interest_rate: 0.06,
          liquidation_threshold: 0.75,
          health_factor: 1.8,
          user_collateral: 0,
          user_borrowed: 0,
          status: 'active'
        }
      ];

      setLendingPools(mockPools);
      setUserPools(mockPools.filter(pool => pool.user_collateral > 0 || pool.user_borrowed > 0));
    } catch (error) {
      console.error('Error fetching lending pools:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async () => {
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (!selectedPool) {
      alert('Please select a lending pool');
      return;
    }

    try {
      const actionData = {
        pool_id: selectedPool.id,
        action: action,
        amount: parseInt(amount),
        user_address: '0x1234...' // User's wallet address
      };

      // In a real implementation, this would interact with the blockchain
      console.log('Lending action:', actionData);

      let message = '';
      switch (action) {
        case 'deposit':
          message = `Successfully deposited ${amount} TTCC as collateral`;
          break;
        case 'borrow':
          message = `Successfully borrowed ${amount} USD against your collateral`;
          break;
        case 'repay':
          message = `Successfully repaid ${amount} USD of your loan`;
          break;
        default:
          message = 'Action completed successfully';
      }

      alert(message);
      setAmount('');
      setSelectedPool(null);
      
      // Refresh pools
      fetchLendingPools();
    } catch (error) {
      console.error('Error performing lending action:', error);
      alert('Error performing action. Please try again.');
    }
  };

  const calculateBorrowLimit = (collateral, utilizationRate) => {
    return collateral * utilizationRate * 0.8; // 80% of collateral value
  };

  const calculateHealthFactor = (collateral, borrowed, liquidationThreshold) => {
    if (borrowed === 0) return 999;
    return (collateral * liquidationThreshold) / borrowed;
  };

  const getHealthFactorColor = (healthFactor) => {
    if (healthFactor >= 1.5) return 'text-green-400';
    if (healthFactor >= 1.2) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            DeFi Lending Pools
          </h1>
          <p className="text-gray-300">
            Use your carbon credits as collateral to borrow funds or earn interest
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-lg shadow p-6">
            <div className="flex items-center">
              <FaHandHoldingUsd className="text-green-400 text-2xl mr-3" />
              <div>
                <p className="text-sm text-gray-400">Total Collateral</p>
                <p className="text-2xl font-bold text-white">
                  {(lendingPools.reduce((sum, pool) => sum + pool.total_collateral, 0) / 1000000).toFixed(1)}M TTCC
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-lg shadow p-6">
            <div className="flex items-center">
              <FaChartLine className="text-green-400 text-2xl mr-3" />
              <div>
                <p className="text-sm text-gray-400">Total Borrowed</p>
                <p className="text-2xl font-bold text-white">
                  ${(lendingPools.reduce((sum, pool) => sum + pool.total_borrowed, 0) / 1000000).toFixed(1)}M
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-lg shadow p-6">
            <div className="flex items-center">
              <FaShieldAlt className="text-green-400 text-2xl mr-3" />
              <div>
                <p className="text-sm text-gray-400">Avg. Health Factor</p>
                <p className="text-2xl font-bold text-white">
                  {(lendingPools.reduce((sum, pool) => sum + pool.health_factor, 0) / lendingPools.length).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-lg shadow p-6">
            <div className="flex items-center">
              <FaCalculator className="text-green-400 text-2xl mr-3" />
              <div>
                <p className="text-sm text-gray-400">Avg. Interest Rate</p>
                <p className="text-2xl font-bold text-white">
                  {(lendingPools.reduce((sum, pool) => sum + pool.interest_rate, 0) / lendingPools.length * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Pool
              </label>
              <select
                value={selectedPool?.id || ''}
                onChange={(e) => {
                  const pool = lendingPools.find(p => p.id === e.target.value);
                  setSelectedPool(pool);
                }}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Choose a pool...</option>
                {lendingPools.map(pool => (
                  <option key={pool.id} value={pool.id}>
                    {pool.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Action
              </label>
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="deposit">Deposit Collateral</option>
                <option value="borrow">Borrow Funds</option>
                <option value="repay">Repay Loan</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Amount
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-gray-400"
                placeholder="Enter amount"
              />
            </div>
          </div>

          {selectedPool && (
            <div className="bg-gray-700/50 p-4 rounded-lg mb-4">
              <h3 className="font-semibold text-white mb-2">Pool Information</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Interest Rate:</span>
                  <span className="ml-2 font-medium text-white">{(selectedPool.interest_rate * 100).toFixed(2)}%</span>
                </div>
                <div>
                  <span className="text-gray-400">Liquidation Threshold:</span>
                  <span className="ml-2 font-medium text-white">{(selectedPool.liquidation_threshold * 100).toFixed(0)}%</span>
                </div>
                <div>
                  <span className="text-gray-400">Utilization Rate:</span>
                  <span className="ml-2 font-medium text-white">{(selectedPool.utilization_rate * 100).toFixed(1)}%</span>
                </div>
                <div>
                  <span className="text-gray-400">Health Factor:</span>
                  <span className={`ml-2 font-medium ${getHealthFactorColor(selectedPool.health_factor)}`}>
                    {selectedPool.health_factor.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleAction}
            disabled={!selectedPool || !amount || amount <= 0}
            className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-6 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {action === 'deposit' && 'Deposit Collateral'}
            {action === 'borrow' && 'Borrow Funds'}
            {action === 'repay' && 'Repay Loan'}
          </button>
        </div>

        {/* Lending Pools Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {lendingPools.map((pool) => (
            <div key={pool.id} className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-lg shadow-lg overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{pool.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    pool.status === 'active' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
                  }`}>
                    {pool.status}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Collateral Token:</span>
                    <span className="font-medium text-white">{pool.collateral_token}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Collateral:</span>
                    <span className="font-medium text-white">{(pool.total_collateral / 1000000).toFixed(1)}M TTCC</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Borrowed:</span>
                    <span className="font-medium text-white">${(pool.total_borrowed / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Interest Rate:</span>
                    <span className="font-medium text-green-400">{(pool.interest_rate * 100).toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Health Factor:</span>
                    <span className={`font-medium ${getHealthFactorColor(pool.health_factor)}`}>
                      {pool.health_factor.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Progress bars */}
                <div className="space-y-2 mb-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1 text-gray-300">
                      <span>Utilization Rate</span>
                      <span>{(pool.utilization_rate * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${pool.utilization_rate * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setSelectedPool(pool);
                      setAction('deposit');
                    }}
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all"
                  >
                    Deposit
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPool(pool);
                      setAction('borrow');
                    }}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all"
                  >
                    Borrow
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* User's Active Positions */}
        {userPools.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-white mb-4">Your Positions</h2>
            <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-lg shadow-lg overflow-hidden">
              <div className="p-6">
                {userPools.map((pool) => (
                  <div key={pool.id} className="border-b border-gray-700 last:border-b-0 py-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-white">{pool.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        calculateHealthFactor(pool.user_collateral, pool.user_borrowed, pool.liquidation_threshold) >= 1.5
                          ? 'bg-green-900/50 text-green-400'
                          : 'bg-red-900/50 text-red-400'
                      }`}>
                        {calculateHealthFactor(pool.user_collateral, pool.user_borrowed, pool.liquidation_threshold) >= 1.5 ? 'Safe' : 'At Risk'}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Your Collateral:</span>
                        <span className="ml-2 font-medium text-white">{(pool.user_collateral / 1000).toFixed(1)}K TTCC</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Your Borrowed:</span>
                        <span className="ml-2 font-medium text-white">${(pool.user_borrowed / 1000).toFixed(1)}K</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Borrow Limit:</span>
                        <span className="ml-2 font-medium text-white">${(calculateBorrowLimit(pool.user_collateral, pool.utilization_rate) / 1000).toFixed(1)}K</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Health Factor:</span>
                        <span className={`ml-2 font-medium ${getHealthFactorColor(calculateHealthFactor(pool.user_collateral, pool.user_borrowed, pool.liquidation_threshold))}`}>
                          {calculateHealthFactor(pool.user_collateral, pool.user_borrowed, pool.liquidation_threshold).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LendingPool; 
import React from 'react';
import { FaWallet, FaEthereum, FaLeaf, FaSync, FaExternalLinkAlt, FaChartLine } from 'react-icons/fa';
import { useWallet } from '../contexts/WalletContext';

const Wallet = () => {
  const { 
    walletData, 
    loading, 
    error, 
    refreshWallet 
  } = useWallet();

  const formatAddress = (address) => {
    if (!address) return 'No Address';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString();
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'verified': return 'text-green-400';
      case 'active': return 'text-blue-400';
      case 'pending': return 'text-yellow-400';
      case 'staked': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-blue-900 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-400 mx-auto mb-4"></div>
            <p className="text-white text-lg">Loading wallet data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-blue-900 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-20">
            <p className="text-red-400 text-lg mb-4">Error: {error}</p>
            <button
              onClick={refreshWallet}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-blue-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <FaWallet className="text-green-400" />
            My Wallet
          </h1>
          <p className="text-gray-300 text-lg">
            Manage your carbon credits and blockchain assets
          </p>
        </div>

        {/* Wallet Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* ETH Balance */}
          <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <FaEthereum className="text-blue-400" />
                ETH Balance
              </h3>
              <button
                onClick={refreshWallet}
                disabled={loading}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaSync className={loading ? 'animate-spin' : ''} />
              </button>
            </div>
            <p className="text-3xl font-bold text-blue-400 mb-2">
              {walletData?.eth_balance?.toFixed(4)} ETH
            </p>
            <p className="text-gray-400 text-sm">
              Network: {walletData?.network}
            </p>
          </div>

          {/* Carbon Credits */}
          <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <FaLeaf className="text-green-400" />
              Carbon Credits
            </h3>
            <p className="text-3xl font-bold text-green-400 mb-2">
              {walletData?.carbon_credits?.total_credits?.toFixed(2)} tons
            </p>
            <p className="text-gray-400 text-sm">
              {walletData?.carbon_credits?.total_tokens} tokens owned
            </p>
          </div>

          {/* Portfolio Value */}
          <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <FaChartLine className="text-purple-400" />
              Portfolio Value
            </h3>
            <p className="text-3xl font-bold text-purple-400 mb-2">
              ${walletData?.carbon_credits?.portfolio_value?.toLocaleString()}
            </p>
            <p className="text-gray-400 text-sm">
              @$25.50 per ton CO₂
            </p>
          </div>
        </div>

        {/* Account Details */}
        <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Account Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-gray-300">Address:</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-blue-400 font-mono">{formatAddress(walletData?.address)}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(walletData?.address)}
                  className="text-gray-400 hover:text-white"
                >
                  📋
                </button>
              </div>
            </div>
            <div>
              <span className="text-gray-300">Transactions:</span>
              <p className="text-white font-semibold mt-1">{walletData?.transaction_count}</p>
            </div>
            <div>
              <span className="text-gray-300">Chain ID:</span>
              <p className="text-white font-semibold mt-1">{walletData?.chain_id}</p>
            </div>
            <div>
              <span className="text-gray-300">Block Number:</span>
              <p className="text-white font-semibold mt-1">{walletData?.block_number?.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Carbon Credits Breakdown */}
        <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <h3 className="text-xl font-semibold text-white mb-6">Carbon Credits Portfolio</h3>
          
          {walletData?.carbon_credits?.credits?.length > 0 ? (
            <div className="space-y-4">
              {walletData.carbon_credits.credits.map((credit, index) => (
                <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-white/5">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-white font-semibold">{credit.token_id}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(credit.status)} bg-gray-700`}>
                          {credit.status}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm mb-1">{credit.project_type}</p>
                      <p className="text-gray-400 text-xs">Created: {formatDate(credit.created_date)}</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-green-400 font-bold text-lg">{credit.carbon_amount} tons</p>
                      <p className="text-gray-400 text-sm">Score: {(credit.verification_score * 100).toFixed(1)}%</p>
                      <p className="text-purple-400 text-sm">${(credit.carbon_amount * 25.5).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FaLeaf className="text-6xl text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No carbon credits found</p>
              <p className="text-gray-500 text-sm">Start by validating and tokenizing forest images</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
            <FaLeaf />
            Create New Token
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
            <FaExternalLinkAlt />
            View on Explorer
          </button>
          <button 
            onClick={refreshWallet}
            disabled={loading}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
          >
            <FaSync className={loading ? 'animate-spin' : ''} />
            Refresh Balance
          </button>
        </div>
      </div>
    </div>
  );
};

export default Wallet;

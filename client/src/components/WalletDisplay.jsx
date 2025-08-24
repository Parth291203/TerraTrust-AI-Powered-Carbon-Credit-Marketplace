import React from 'react';
import { FaWallet, FaEthereum, FaLeaf } from 'react-icons/fa';
import { useWallet } from '../contexts/WalletContext';

const WalletDisplay = ({ compact = false }) => {
  const { walletData, loading, getTotalCarbonCredits, getEthBalance } = useWallet();

  if (loading || !walletData) {
    return (
      <div className="flex items-center gap-2 text-gray-400">
        <FaWallet className="animate-pulse" />
        {!compact && <span className="text-sm">Loading...</span>}
      </div>
    );
  }

  if (compact) {
    return (
      <div className="flex items-center gap-3 text-sm">
        <div className="flex items-center gap-1 text-blue-400">
          <FaEthereum className="text-xs" />
          <span>{getEthBalance().toFixed(3)}</span>
        </div>
        <div className="flex items-center gap-1 text-green-400">
          <FaLeaf className="text-xs" />
          <span>{getTotalCarbonCredits().toFixed(0)}t</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black/20 backdrop-blur-lg rounded-lg p-3 border border-white/10">
      <div className="flex items-center gap-3">
        <FaWallet className="text-purple-400" />
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-sm">
            <FaEthereum className="text-blue-400" />
            <span className="text-white font-medium">{getEthBalance().toFixed(4)} ETH</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <FaLeaf className="text-green-400" />
            <span className="text-white font-medium">{getTotalCarbonCredits().toFixed(2)} tons CO₂</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletDisplay;

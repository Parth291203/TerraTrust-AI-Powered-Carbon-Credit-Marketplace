import React, { useState } from "react";

const StakingPanel = () => {
  const [stakeAmount, setStakeAmount] = useState("");
  const [isStaking, setIsStaking] = useState(false);

  const stakingStats = {
    totalStaked: 1250,
    userStaked: 150,
    apy: 12.5,
    rewards: 18.75
  };

  const handleStake = () => {
    if (!stakeAmount || stakeAmount <= 0) return;
    setIsStaking(true);
    // Simulate staking process
    setTimeout(() => {
      setIsStaking(false);
      setStakeAmount("");
    }, 2000);
  };

  const handleUnstake = () => {
    setIsStaking(true);
    // Simulate unstaking process
    setTimeout(() => {
      setIsStaking(false);
    }, 2000);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-4">Stake Carbon Tokens</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-sm text-gray-400 mb-1">Total Staked</h3>
          <p className="text-xl font-bold text-green-400">{stakingStats.totalStaked} tokens</p>
        </div>
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-sm text-gray-400 mb-1">Your Stake</h3>
          <p className="text-xl font-bold text-blue-400">{stakingStats.userStaked} tokens</p>
        </div>
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-sm text-gray-400 mb-1">APY</h3>
          <p className="text-xl font-bold text-yellow-400">{stakingStats.apy}%</p>
        </div>
        <div className="bg-gray-700 p-4 rounded-lg">
          <h3 className="text-sm text-gray-400 mb-1">Rewards Earned</h3>
          <p className="text-xl font-bold text-purple-400">{stakingStats.rewards} tokens</p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Stake Tokens</h3>
        <div className="flex gap-2">
          <input
            type="number"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
            placeholder="Amount to stake"
            className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-400 focus:outline-none"
          />
          <button
            onClick={handleStake}
            disabled={isStaking || !stakeAmount}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold"
          >
            {isStaking ? "Staking..." : "Stake"}
          </button>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleUnstake}
            disabled={isStaking}
            className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold"
          >
            {isStaking ? "Processing..." : "Unstake All"}
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold">
            Claim Rewards
          </button>
        </div>
      </div>

      <div className="bg-gray-700 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Staking Benefits</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Earn {stakingStats.apy}% APY on staked tokens</li>
          <li>• Participate in DAO governance</li>
          <li>• Get early access to new features</li>
          <li>• Reduced transaction fees</li>
        </ul>
      </div>
    </div>
  );
};

export default StakingPanel;

import React, { useState } from "react";

const DAOVoting = () => {
  const [selectedVote, setSelectedVote] = useState(null);
  const [isVoting, setIsVoting] = useState(false);

  const activeProposals = [
    {
      id: 1,
      title: "Increase Carbon Credit Validation Threshold",
      description: "Proposal to increase the minimum validation score from 80% to 85% for carbon credit approval.",
      votesFor: 1250,
      votesAgainst: 320,
      totalVotes: 1570,
      endDate: "2024-02-15",
      status: "active"
    },
    {
      id: 2,
      title: "Add New Carbon Project Types",
      description: "Include renewable energy projects and ocean conservation as valid carbon credit sources.",
      votesFor: 890,
      votesAgainst: 150,
      totalVotes: 1040,
      endDate: "2024-02-20",
      status: "active"
    },
    {
      id: 3,
      title: "Adjust Staking Rewards",
      description: "Increase APY from 12.5% to 15% for long-term stakers (6+ months).",
      votesFor: 2100,
      votesAgainst: 450,
      totalVotes: 2550,
      endDate: "2024-02-10",
      status: "passed"
    }
  ];

  const handleVote = (proposalId, vote) => {
    setIsVoting(true);
    setSelectedVote({ proposalId, vote });
    
    // Simulate voting process
    setTimeout(() => {
      setIsVoting(false);
      setSelectedVote(null);
    }, 2000);
  };

  const getVotePercentage = (votes, total) => {
    return total > 0 ? ((votes / total) * 100).toFixed(1) : 0;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-yellow-400';
      case 'passed': return 'text-green-400';
      case 'failed': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-6">DAO Governance</h2>
      
      <div className="space-y-6">
        {activeProposals.map((proposal) => (
          <div key={proposal.id} className="bg-gray-700 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{proposal.title}</h3>
                <p className="text-gray-300 mb-3">{proposal.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>Ends: {proposal.endDate}</span>
                  <span className={`font-semibold ${getStatusColor(proposal.status)}`}>
                    {proposal.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Votes For: {proposal.votesFor}</span>
                <span>Votes Against: {proposal.votesAgainst}</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-3">
                <div 
                  className="bg-green-500 h-3 rounded-full"
                  style={{ width: `${getVotePercentage(proposal.votesFor, proposal.totalVotes)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>{getVotePercentage(proposal.votesFor, proposal.totalVotes)}% For</span>
                <span>{getVotePercentage(proposal.votesAgainst, proposal.totalVotes)}% Against</span>
              </div>
            </div>

            {proposal.status === 'active' && (
              <div className="flex gap-3">
                <button
                  onClick={() => handleVote(proposal.id, 'for')}
                  disabled={isVoting}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  {isVoting && selectedVote?.proposalId === proposal.id && selectedVote?.vote === 'for' 
                    ? "Voting..." 
                    : "Vote For"
                  }
                </button>
                <button
                  onClick={() => handleVote(proposal.id, 'against')}
                  disabled={isVoting}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  {isVoting && selectedVote?.proposalId === proposal.id && selectedVote?.vote === 'against' 
                    ? "Voting..." 
                    : "Vote Against"
                  }
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gray-700 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Voting Power</h3>
        <p className="text-gray-300 text-sm">
          Your voting power is based on your staked tokens. Stake more tokens to increase your influence in governance decisions.
        </p>
        <div className="mt-3 text-sm">
          <span className="text-gray-400">Current Voting Power: </span>
          <span className="text-green-400 font-semibold">150 tokens</span>
        </div>
      </div>
    </div>
  );
};

export default DAOVoting;

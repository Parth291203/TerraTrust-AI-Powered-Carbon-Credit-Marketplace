import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [walletData, setWalletData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch wallet balance from API
  const fetchWalletBalance = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/wallet-balance');
      
      if (!response.ok) {
        throw new Error('Failed to fetch wallet balance');
      }
      
      const data = await response.json();
      setWalletData(data);
      setError(null);
      return data;
    } catch (err) {
      setError(err.message);
      console.error('Wallet fetch error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Initialize wallet data on mount
  useEffect(() => {
    fetchWalletBalance();
  }, [fetchWalletBalance]);

  // Add a new carbon credit token to wallet
  const addCarbonToken = useCallback((tokenData) => {
    if (!walletData) return;

    const newToken = {
      token_id: tokenData.tokenId || `CC-${Date.now()}`,
      carbon_amount: tokenData.carbonAmount || 0,
      project_type: tokenData.projectType || "Reforestation",
      verification_score: tokenData.verificationScore || 0.85,
      created_date: Date.now() / 1000,
      status: "Verified"
    };

    setWalletData(prevData => {
      const updatedCredits = [...prevData.carbon_credits.credits, newToken];
      const totalCredits = updatedCredits.reduce((sum, credit) => sum + credit.carbon_amount, 0);
      const portfolioValue = totalCredits * 25.5; // $25.50 per ton

      return {
        ...prevData,
        carbon_credits: {
          ...prevData.carbon_credits,
          credits: updatedCredits,
          total_credits: totalCredits,
          total_tokens: updatedCredits.length,
          portfolio_value: portfolioValue
        }
      };
    });
  }, [walletData]);

  // Purchase carbon credits (reduce ETH, add credits)
  const purchaseCarbonCredits = useCallback((creditData) => {
    if (!walletData) return;

    const { amount, price, projectType = "Marketplace Purchase" } = creditData;
    const ethCost = price || (amount * 0.01); // Default 0.01 ETH per ton

    // Check if user has enough ETH
    if (walletData.eth_balance < ethCost) {
      setError('Insufficient ETH balance');
      return false;
    }

    const newToken = {
      token_id: `CC-${Date.now()}`,
      carbon_amount: amount,
      project_type: projectType,
      verification_score: 0.92,
      created_date: Date.now() / 1000,
      status: "Verified"
    };

    setWalletData(prevData => {
      const updatedCredits = [...prevData.carbon_credits.credits, newToken];
      const totalCredits = updatedCredits.reduce((sum, credit) => sum + credit.carbon_amount, 0);
      const portfolioValue = totalCredits * 25.5;

      return {
        ...prevData,
        eth_balance: prevData.eth_balance - ethCost,
        transaction_count: prevData.transaction_count + 1,
        carbon_credits: {
          ...prevData.carbon_credits,
          credits: updatedCredits,
          total_credits: totalCredits,
          total_tokens: updatedCredits.length,
          portfolio_value: portfolioValue
        }
      };
    });

    return true;
  }, [walletData]);

  // Sell carbon credits (add ETH, remove credits)
  const sellCarbonCredits = useCallback((tokenId, sellPrice) => {
    if (!walletData) return false;

    const tokenIndex = walletData.carbon_credits.credits.findIndex(
      credit => credit.token_id === tokenId
    );

    if (tokenIndex === -1) {
      setError('Token not found');
      return false;
    }

    const soldToken = walletData.carbon_credits.credits[tokenIndex];
    const ethReceived = sellPrice || (soldToken.carbon_amount * 0.008); // Slightly less for selling

    setWalletData(prevData => {
      const updatedCredits = prevData.carbon_credits.credits.filter(
        credit => credit.token_id !== tokenId
      );
      const totalCredits = updatedCredits.reduce((sum, credit) => sum + credit.carbon_amount, 0);
      const portfolioValue = totalCredits * 25.5;

      return {
        ...prevData,
        eth_balance: prevData.eth_balance + ethReceived,
        transaction_count: prevData.transaction_count + 1,
        carbon_credits: {
          ...prevData.carbon_credits,
          credits: updatedCredits,
          total_credits: totalCredits,
          total_tokens: updatedCredits.length,
          portfolio_value: portfolioValue
        }
      };
    });

    return true;
  }, [walletData]);

  // Stake tokens (for lending/staking features)
  const stakeTokens = useCallback((tokenId, stakingReward = 0.001) => {
    if (!walletData) return false;

    const tokenIndex = walletData.carbon_credits.credits.findIndex(
      credit => credit.token_id === tokenId
    );

    if (tokenIndex === -1) return false;

    setWalletData(prevData => {
      const updatedCredits = [...prevData.carbon_credits.credits];
      updatedCredits[tokenIndex] = {
        ...updatedCredits[tokenIndex],
        status: "Staked",
        staked_at: Date.now() / 1000
      };

      return {
        ...prevData,
        eth_balance: prevData.eth_balance + stakingReward,
        transaction_count: prevData.transaction_count + 1,
        carbon_credits: {
          ...prevData.carbon_credits,
          credits: updatedCredits
        }
      };
    });

    return true;
  }, [walletData]);

  // Update ETH balance (for gas fees, rewards, etc.)
  const updateEthBalance = useCallback((amount, reason = "transaction") => {
    if (!walletData) return;

    setWalletData(prevData => ({
      ...prevData,
      eth_balance: prevData.eth_balance + amount,
      transaction_count: reason === "transaction" ? prevData.transaction_count + 1 : prevData.transaction_count
    }));
  }, [walletData]);

  // Refresh wallet data (manual refresh)
  const refreshWallet = useCallback(async () => {
    await fetchWalletBalance();
  }, [fetchWalletBalance]);

  const value = {
    walletData,
    loading,
    error,
    fetchWalletBalance,
    addCarbonToken,
    purchaseCarbonCredits,
    sellCarbonCredits,
    stakeTokens,
    updateEthBalance,
    refreshWallet,
    // Helper getters
    getTotalCarbonCredits: () => walletData?.carbon_credits?.total_credits || 0,
    getTotalTokens: () => walletData?.carbon_credits?.total_tokens || 0,
    getEthBalance: () => walletData?.eth_balance || 0,
    getPortfolioValue: () => walletData?.carbon_credits?.portfolio_value || 0
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};

export default WalletContext;

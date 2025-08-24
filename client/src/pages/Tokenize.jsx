import React, { useState } from "react";
import UploadForm from "../components/UploadForm";
import { useWallet } from '../contexts/WalletContext';

const Tokenize = () => {
  const [validationResult, setValidationResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTokenizing, setIsTokenizing] = useState(false);
  const [tokenizationResult, setTokenizationResult] = useState(null);
  
  // Get wallet functions
  const { addCarbonToken, updateEthBalance } = useWallet();

  const handleValidationComplete = (result) => {
    setValidationResult(result);
    setIsProcessing(false);
  };

  const handleCreateToken = async () => {
    if (!validationResult || !validationResult.valid) return;
    
    setIsTokenizing(true);
    
    try {
      // Simulate blockchain tokenization process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const tokenData = {
        tokenId: `TT-${Date.now()}`,
        tokenContract: "0x742d35Cc6634C0532925a3b8D1B9C07C",
        carbonAmount: validationResult.carbon_estimate_kg,
        verificationDate: new Date().toISOString(),
        status: "Minted",
        transactionHash: `0x${Math.random().toString(16).substr(2, 40)}`,
        blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
        network: "TerraTrust Testnet"
      };
      
      // Update wallet with new token
      addCarbonToken({
        tokenId: tokenData.tokenId,
        carbonAmount: tokenData.carbonAmount,
        projectType: "Forest Conservation",
        verificationScore: validationResult.confidence
      });
      
      // Deduct gas fee (small amount)
      updateEthBalance(-0.001, "tokenization_gas");
      
      setTokenizationResult(tokenData);
    } catch (error) {
      console.error("Tokenization failed:", error);
      alert("Tokenization failed. Please try again.");
    } finally {
      setIsTokenizing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-black text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Tokenize Carbon Credits</h1>
        
        <div className="bg-gray-800 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Upload Carbon Project Image</h2>
          <p className="text-gray-300 mb-6">
            Upload images of your carbon sequestration projects (forests, renewable energy, etc.) 
            for AI verification and tokenization.
          </p>
          
          <UploadForm 
            onValidationComplete={handleValidationComplete}
            isProcessing={isProcessing}
            setIsProcessing={setIsProcessing}
          />
        </div>

        {validationResult && (
          <div className="bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-semibold mb-4">Validation Results</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-700 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-400 mb-2">Validation Status</h3>
                <div className={`text-2xl font-bold ${validationResult.valid ? 'text-green-400' : 'text-red-400'}`}>
                  {validationResult.valid ? '✓ Validated' : '✗ Rejected'}
                </div>
                <p className="text-gray-300 mt-2">
                  Confidence: {(validationResult.confidence * 100).toFixed(1)}%
                </p>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-400 mb-2">Carbon Estimate</h3>
                <div className="text-2xl font-bold text-blue-400">
                  {validationResult.carbon_estimate_kg} kg CO₂
                </div>
                <p className="text-gray-300 mt-2">Estimated carbon sequestration</p>
              </div>
            </div>

            {validationResult.validation_details && (
              <div className="mt-6 bg-gray-700 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Validation Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-300">Image Quality:</span>
                    <span className="ml-2 text-green-400">{validationResult.validation_details.image_quality}</span>
                  </div>
                  <div>
                    <span className="text-gray-300">Carbon Absorption:</span>
                    <span className={`ml-2 ${validationResult.validation_details.carbon_absorption_detected ? 'text-green-400' : 'text-red-400'}`}>
                      {validationResult.validation_details.carbon_absorption_detected ? 'Detected' : 'Not Detected'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-300">Land Use Verified:</span>
                    <span className={`ml-2 ${validationResult.validation_details.land_use_verified ? 'text-green-400' : 'text-red-400'}`}>
                      {validationResult.validation_details.land_use_verified ? 'Yes' : 'No'}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-300">Trees Counted:</span>
                    <span className="ml-2 text-blue-400">{validationResult.validation_details.trees_counted}</span>
                  </div>
                </div>
              </div>
            )}

            {validationResult.valid && !tokenizationResult && (
              <div className="mt-6 bg-green-900 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-400 mb-2">Ready for Tokenization</h3>
                <p className="text-gray-300 mb-4">
                  Your carbon project has been validated and is ready to be tokenized on the blockchain.
                </p>
                <button 
                  onClick={handleCreateToken}
                  disabled={isTokenizing}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                    isTokenizing 
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  {isTokenizing ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Token...
                    </div>
                  ) : (
                    'Create Carbon Token'
                  )}
                </button>
              </div>
            )}

            {tokenizationResult && (
              <div className="mt-6 bg-blue-900 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-400 mb-4">🎉 Token Successfully Created!</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-gray-300">Token ID:</span>
                    <span className="ml-2 text-blue-400 font-mono">{tokenizationResult.tokenId}</span>
                  </div>
                  <div>
                    <span className="text-gray-300">Carbon Amount:</span>
                    <span className="ml-2 text-green-400">{tokenizationResult.carbonAmount} kg CO₂</span>
                  </div>
                  <div>
                    <span className="text-gray-300">Contract:</span>
                    <span className="ml-2 text-blue-400 font-mono text-sm">{tokenizationResult.tokenContract}</span>
                  </div>
                  <div>
                    <span className="text-gray-300">Network:</span>
                    <span className="ml-2 text-purple-400">{tokenizationResult.network}</span>
                  </div>
                  <div>
                    <span className="text-gray-300">Block Number:</span>
                    <span className="ml-2 text-yellow-400">{tokenizationResult.blockNumber.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-gray-300">Status:</span>
                    <span className="ml-2 text-green-400">✅ {tokenizationResult.status}</span>
                  </div>
                </div>

                <div className="bg-gray-700 p-4 rounded-lg">
                  <span className="text-gray-300">Transaction Hash:</span>
                  <div className="text-blue-400 font-mono text-sm mt-1 break-all">
                    {tokenizationResult.transactionHash}
                  </div>
                </div>

                <div className="mt-4 flex gap-4">
                  <button 
                    onClick={() => {
                      // Simulate opening blockchain explorer
                      const explorerUrl = `https://etherscan.io/tx/${tokenizationResult.transactionHash}`;
                      alert(`Opening Explorer:\n${explorerUrl}\n\n(In production, this would open the transaction in a new tab)`);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    View on Explorer
                  </button>
                  <button 
                    onClick={() => {
                      // Simulate opening trading interface
                      alert(`Trading Interface:\n\nToken ID: ${tokenizationResult.tokenId}\nCarbon Credits: ${tokenizationResult.carbonAmount} tons\n\n(In production, this would open the token trading platform)`);
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                  >
                    Trade Token
                  </button>
                  <button 
                    onClick={() => {
                      setValidationResult(null);
                      setTokenizationResult(null);
                    }}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
                  >
                    Create Another Token
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tokenize;

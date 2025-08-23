import React, { useState } from "react";
import UploadForm from "../components/UploadForm";

const Tokenize = () => {
  const [validationResult, setValidationResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleValidationComplete = (result) => {
    setValidationResult(result);
    setIsProcessing(false);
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

            {validationResult.valid && (
              <div className="mt-6 bg-green-900 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-400 mb-2">Ready for Tokenization</h3>
                <p className="text-gray-300 mb-4">
                  Your carbon project has been validated and is ready to be tokenized on the blockchain.
                </p>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold">
                  Create Carbon Token
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tokenize;

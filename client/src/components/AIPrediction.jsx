import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaChartLine, FaLeaf, FaLightbulb, FaMapMarkerAlt } from 'react-icons/fa';

const AIPrediction = () => {
  const [predictionData, setPredictionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    project_type: 'forest_conservation',
    location: '',
    duration_years: 10,
    area_hectares: 100
  });

  const projectTypes = [
    { value: 'forest_conservation', label: 'Forest Conservation', icon: '🌳' },
    { value: 'renewable_energy', label: 'Renewable Energy', icon: '⚡' },
    { value: 'soil_carbon', label: 'Soil Carbon', icon: '🌱' },
    { value: 'blue_carbon', label: 'Blue Carbon (Marine)', icon: '🌊' },
    { value: 'direct_air_capture', label: 'Direct Air Capture', icon: '🏭' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generatePrediction = async () => {
    if (!formData.location.trim()) {
      alert('Please enter a location');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/ai/prediction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      setPredictionData(data);
    } catch (error) {
      console.error('Error generating prediction:', error);
      alert('Error generating prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <FaBrain className="text-4xl text-purple-500 mr-4" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AI Carbon Prediction</h1>
            <p className="text-gray-300">Advanced machine learning predictions for carbon projects</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-gray-900/90 backdrop-blur-lg border border-purple-500/20 rounded-lg shadow-xl p-6">
          <h2 className="text-xl font-semibold mb-6 text-white">Project Parameters</h2>
          
          <div className="space-y-6">
            {/* Project Type */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Project Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projectTypes.map((type) => (
                  <label
                    key={type.value}
                    className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                      formData.project_type === type.value
                        ? 'border-purple-500 bg-purple-500/20 text-white'
                        : 'border-gray-600 hover:border-gray-500 bg-gray-800/50 text-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="project_type"
                      value={type.value}
                      checked={formData.project_type === type.value}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <span className="text-2xl mr-3">{type.icon}</span>
                    <span className="text-sm font-medium">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <FaMapMarkerAlt className="inline mr-1" />
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="e.g., Amazon Rainforest, Brazil"
                className="w-full px-3 py-2 border border-gray-600 bg-gray-800/50 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-400"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Project Duration (Years)
              </label>
              <input
                type="number"
                name="duration_years"
                value={formData.duration_years}
                onChange={handleInputChange}
                min="1"
                max="50"
                className="w-full px-3 py-2 border border-gray-600 bg-gray-800/50 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Area (Hectares)
              </label>
              <input
                type="number"
                name="area_hectares"
                value={formData.area_hectares}
                onChange={handleInputChange}
                min="1"
                className="w-full px-3 py-2 border border-gray-600 bg-gray-800/50 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={generatePrediction}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating Prediction...
                </>
              ) : (
                <>
                  <FaBrain className="mr-2" />
                  Generate AI Prediction
                </>
              )}
            </button>
          </div>
        </div>

        {/* Prediction Results */}
        <div className="bg-gray-900/90 backdrop-blur-lg border border-purple-500/20 rounded-lg shadow-xl p-6">
          <h2 className="text-xl font-semibold mb-6 text-white">Prediction Results</h2>
          
          {!predictionData ? (
            <div className="text-center text-gray-400 py-12">
              <FaBrain className="text-6xl text-gray-600 mx-auto mb-4" />
              <p>Enter project parameters and click "Generate AI Prediction" to see results</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Prediction Summary */}
              <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/20 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-3 text-white">Prediction Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-300">Total Carbon:</span>
                    <p className="font-bold text-green-400">
                      {predictionData.predictions.total_carbon_sequestration}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-300">Annual Average:</span>
                    <p className="font-bold text-blue-400">
                      {predictionData.predictions.annual_average}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-300">Confidence Score:</span>
                    <p className={`font-bold ${
                      predictionData.predictions.confidence_score.replace('%', '') > 85 
                        ? 'text-green-400' : 'text-orange-400'
                    }`}>
                      {predictionData.predictions.confidence_score}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-300">Risk Assessment:</span>
                    <p className={`font-bold ${
                      predictionData.predictions.risk_assessment === 'Low' 
                        ? 'text-green-400' : 'text-orange-400'
                    }`}>
                      {predictionData.predictions.risk_assessment}
                    </p>
                  </div>
                </div>
              </div>

              {/* AI Insights */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center text-white">
                  <FaLightbulb className="text-yellow-400 mr-2" />
                  AI Insights
                </h3>
                <div className="space-y-2">
                  {predictionData.ai_insights.map((insight, index) => (
                    <div key={index} className="flex items-start bg-gray-800/50 border border-gray-600 p-3 rounded">
                      <span className="text-sm text-gray-300">{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center text-white">
                  <FaChartLine className="text-blue-400 mr-2" />
                  Recommendations
                </h3>
                <div className="space-y-2">
                  {predictionData.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start bg-blue-900/30 border border-blue-500/20 p-3 rounded">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-sm text-gray-300">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIPrediction;

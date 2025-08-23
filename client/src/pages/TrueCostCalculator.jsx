import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const TrueCostCalculator = () => {
  const [formData, setFormData] = useState({
    financial_cost: '',
    water_usage: '',
    waste_generation: '',
    carbon_emissions: '',
    risk_score: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateTrueCost = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Mock calculation for demo
      const financialCost = parseFloat(formData.financial_cost) || 0;
      const waterUsage = parseFloat(formData.water_usage) || 0;
      const wasteGeneration = parseFloat(formData.waste_generation) || 0;
      const carbonEmissions = parseFloat(formData.carbon_emissions) || 0;
      const riskScore = parseFloat(formData.risk_score) || 0;
      
      const environmentalCost = waterUsage * 0.5 + wasteGeneration * 2.0 + carbonEmissions * 50;
      const riskCost = riskScore * 1000;
      const totalTrueCost = financialCost * 1.2 + environmentalCost + riskCost;
      
      const mockResult = {
        total_true_cost: totalTrueCost,
        financial_cost: financialCost,
        environmental_cost: environmentalCost,
        risk_cost: riskCost,
        breakdown: {
          water_impact: waterUsage * 0.5,
          waste_impact: wasteGeneration * 2.0,
          carbon_impact: carbonEmissions * 50,
          risk_impact: riskCost
        },
        carbon_footprint: {
          scope1: carbonEmissions * 0.4,
          scope2: carbonEmissions * 0.3,
          scope3: carbonEmissions * 0.3,
          total: carbonEmissions
        },
        calculation_id: 'calc_' + Date.now()
      };
      
      setResult(mockResult);
    } catch (error) {
      console.error('Error calculating True Cost:', error);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 p-4 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
            True Cost Calculator
          </h1>
          <p className="text-emerald-100">Calculate the comprehensive cost including financial, environmental, and risk factors</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-6 rounded-2xl border border-white/20"
          >
            <h2 className="text-2xl font-semibold text-white mb-6">Input Parameters</h2>
            
            <form onSubmit={calculateTrueCost} className="space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Financial Cost ($)
                </label>
                <input
                  type="number"
                  name="financial_cost"
                  value={formData.financial_cost}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Enter financial cost"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Water Usage (liters)
                </label>
                <input
                  type="number"
                  name="water_usage"
                  value={formData.water_usage}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Enter water usage"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Waste Generation (kg)
                </label>
                <input
                  type="number"
                  name="waste_generation"
                  value={formData.waste_generation}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Enter waste generation"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Carbon Emissions (kg CO2)
                </label>
                <input
                  type="number"
                  name="carbon_emissions"
                  value={formData.carbon_emissions}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Enter carbon emissions"
                  required
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Risk Score (1-10)
                </label>
                <input
                  type="number"
                  name="risk_score"
                  value={formData.risk_score}
                  onChange={handleInputChange}
                  min="1"
                  max="10"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Enter risk score (1-10)"
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-500 text-white font-semibold rounded-xl transition-all duration-300"
              >
                {loading ? 'Calculating...' : 'Calculate True Cost'}
              </motion.button>
            </form>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-6 rounded-2xl border border-white/20"
          >
            <h2 className="text-2xl font-semibold text-white mb-6">Calculation Results</h2>
            
            {result ? (
              <div className="space-y-6">
                {/* Total True Cost */}
                <div className="text-center p-6 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl border border-emerald-400/30">
                  <h3 className="text-lg font-medium text-white/80 mb-2">Total True Cost</h3>
                  <p className="text-3xl font-bold text-emerald-400">
                    ${result.total_true_cost.toLocaleString()}
                  </p>
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white">Cost Breakdown</h4>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-white/80">Financial Cost</span>
                      <span className="text-blue-400 font-semibold">${result.financial_cost.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-white/80">Environmental Cost</span>
                      <span className="text-emerald-400 font-semibold">${result.environmental_cost.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-white/80">Risk Cost</span>
                      <span className="text-red-400 font-semibold">${result.risk_cost.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Environmental Impact Details */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white">Environmental Impact</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-white/5 rounded-lg text-center">
                      <p className="text-white/70 text-sm">Water Impact</p>
                      <p className="text-cyan-400 font-semibold">${result.breakdown.water_impact.toFixed(0)}</p>
                    </div>
                    
                    <div className="p-3 bg-white/5 rounded-lg text-center">
                      <p className="text-white/70 text-sm">Waste Impact</p>
                      <p className="text-orange-400 font-semibold">${result.breakdown.waste_impact.toFixed(0)}</p>
                    </div>
                    
                    <div className="p-3 bg-white/5 rounded-lg text-center">
                      <p className="text-white/70 text-sm">Carbon Impact</p>
                      <p className="text-red-400 font-semibold">${result.breakdown.carbon_impact.toFixed(0)}</p>
                    </div>
                    
                    <div className="p-3 bg-white/5 rounded-lg text-center">
                      <p className="text-white/70 text-sm">Risk Impact</p>
                      <p className="text-purple-400 font-semibold">${result.breakdown.risk_impact.toFixed(0)}</p>
                    </div>
                  </div>
                </div>

                {/* Carbon Footprint by Scope */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-white">Carbon Footprint by Scope</h4>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-white/5 rounded">
                      <span className="text-white/80 text-sm">Scope 1 (Direct)</span>
                      <span className="text-emerald-400">{result.carbon_footprint.scope1.toFixed(1)} kg CO2</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2 bg-white/5 rounded">
                      <span className="text-white/80 text-sm">Scope 2 (Energy)</span>
                      <span className="text-yellow-400">{result.carbon_footprint.scope2.toFixed(1)} kg CO2</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-2 bg-white/5 rounded">
                      <span className="text-white/80 text-sm">Scope 3 (Indirect)</span>
                      <span className="text-orange-400">{result.carbon_footprint.scope3.toFixed(1)} kg CO2</span>
                    </div>
                  </div>
                </div>

                <div className="text-center text-white/60 text-sm">
                  Calculation ID: {result.calculation_id}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🧮</div>
                <p className="text-white/60">Enter parameters and click calculate to see results</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TrueCostCalculator;

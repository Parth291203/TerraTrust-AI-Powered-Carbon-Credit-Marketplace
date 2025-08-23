import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalculator, FaCar, FaHome, FaUtensils, FaIndustry, FaLeaf, FaChartPie, FaPlane, FaTrash, FaBolt, FaFire, FaBus, FaTree, FaGlobe } from 'react-icons/fa';

const FootprintCalculator = () => {
  const [calculationType, setCalculationType] = useState('individual');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [individualData, setIndividualData] = useState({
    transport: {
      car_km_per_year: 12000,
      flight_hours_per_year: 10,
      public_transport_hours_per_week: 5
    },
    energy: {
      electricity_kwh_per_month: 400,
      gas_therms_per_month: 50
    },
    lifestyle: {
      meat_meals_per_week: 10,
      waste_bags_per_week: 3
    }
  });

  const [corporateData, setCorporateData] = useState({
    company_data: {
      employees: 50,
      annual_energy_kwh: 100000,
      fleet_km_per_year: 50000,
      business_travel_km_per_year: 25000
    }
  });

  const handleIndividualChange = (category, field, value) => {
    setIndividualData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: parseFloat(value) || 0
      }
    }));
  };

  const handleCorporateChange = (field, value) => {
    setCorporateData(prev => ({
      ...prev,
      company_data: {
        ...prev.company_data,
        [field]: parseFloat(value) || 0
      }
    }));
  };

  const calculateFootprint = async () => {
    setLoading(true);
    try {
      const requestData = calculationType === 'individual' 
        ? { type: 'individual', ...individualData }
        : { type: 'corporate', ...corporateData };

      const response = await fetch('http://localhost:5000/footprint/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });
      
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error calculating footprint:', error);
      alert('Error calculating footprint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-4 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="bg-gradient-to-r from-green-400 to-blue-500 p-4 rounded-full mr-6"
            >
              <FaGlobe className="text-4xl text-white" />
            </motion.div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                Carbon Footprint Calculator
              </h1>
              <p className="text-xl text-gray-300 mt-2">Calculate and offset your environmental impact with AI precision</p>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
            >
              <FaTree className="text-3xl text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">2.3M+</div>
              <div className="text-gray-300">Trees Planted</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
            >
              <FaLeaf className="text-3xl text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">500K+</div>
              <div className="text-gray-300">Tons CO₂ Offset</div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
            >
              <FaCalculator className="text-3xl text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">1M+</div>
              <div className="text-gray-300">Calculations Done</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Calculator Type Toggle */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
            <button
              onClick={() => setCalculationType('individual')}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                calculationType === 'individual'
                ? 'bg-gradient-to-r from-green-400 to-blue-500 text-white shadow-lg shadow-green-400/50'
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            }`}
            >
              <FaHome className="text-lg" />
              Individual Calculator
            </button>
            <button
              onClick={() => setCalculationType('corporate')}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                calculationType === 'corporate'
                ? 'bg-gradient-to-r from-purple-400 to-pink-500 text-white shadow-lg shadow-purple-400/50'
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            }`}
            >
              <FaIndustry className="text-lg" />
              Corporate Calculator
            </button>
          </div>
        </motion.div>

        {/* Calculator Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-gradient-to-r from-green-400 to-blue-500 p-2 rounded-lg"
            >
              {calculationType === 'individual' ? <FaHome className="text-xl" /> : <FaIndustry className="text-xl" />}
            </motion.div>
            {calculationType === 'individual' ? 'Personal Carbon Calculator' : 'Corporate Carbon Calculator'}
          </h2>
          
          {calculationType === 'individual' ? (
            <div className="space-y-8">
              {/* Transport Section */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-400/30"
              >
                <h3 className="font-bold text-xl mb-6 flex items-center text-white">
                  <div className="bg-blue-500 p-3 rounded-lg mr-4">
                    <FaCar className="text-white text-lg" />
                  </div>
                  Transportation & Travel
                  <div className="ml-auto bg-blue-500/30 px-3 py-1 rounded-full text-sm">
                    40% of footprint
                  </div>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                      <FaCar className="text-blue-400" />
                      Car driving (km per year)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={individualData.transport.car_km_per_year}
                        onChange={(e) => handleIndividualChange('transport', 'car_km_per_year', e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., 15000"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        km/year
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                      <FaPlane className="text-blue-400" />
                      Flight hours per year
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={individualData.transport.flight_hours_per_year}
                        onChange={(e) => handleIndividualChange('transport', 'flight_hours_per_year', e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., 20"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        hours
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                      <FaBus className="text-blue-400" />
                      Public transport (hours per week)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={individualData.transport.public_transport_hours_per_week}
                        onChange={(e) => handleIndividualChange('transport', 'public_transport_hours_per_week', e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., 5"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        hours/week
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Energy Section */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-6 border border-orange-400/30"
              >
                <h3 className="font-bold text-xl mb-6 flex items-center text-white">
                  <div className="bg-orange-500 p-3 rounded-lg mr-4">
                    <FaBolt className="text-white text-lg" />
                  </div>
                  Home Energy Usage
                  <div className="ml-auto bg-orange-500/30 px-3 py-1 rounded-full text-sm">
                    35% of footprint
                  </div>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                      <FaBolt className="text-yellow-400" />
                      Electricity (kWh per month)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={individualData.energy.electricity_kwh_per_month}
                        onChange={(e) => handleIndividualChange('energy', 'electricity_kwh_per_month', e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., 400"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        kWh/month
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                      <FaFire className="text-red-400" />
                      Natural gas (therms per month)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={individualData.energy.gas_therms_per_month}
                        onChange={(e) => handleIndividualChange('energy', 'gas_therms_per_month', e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., 50"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        therms/month
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Lifestyle Section */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-400/30"
              >
                <h3 className="font-bold text-xl mb-6 flex items-center text-white">
                  <div className="bg-green-500 p-3 rounded-lg mr-4">
                    <FaUtensils className="text-white text-lg" />
                  </div>
                  Lifestyle & Diet
                  <div className="ml-auto bg-green-500/30 px-3 py-1 rounded-full text-sm">
                    25% of footprint
                  </div>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                      <FaUtensils className="text-green-400" />
                      Meat meals per week
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={individualData.lifestyle.meat_meals_per_week}
                        onChange={(e) => handleIndividualChange('lifestyle', 'meat_meals_per_week', e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., 10"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        meals/week
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                      <FaTrash className="text-green-400" />
                      Waste bags per week
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={individualData.lifestyle.waste_bags_per_week}
                        onChange={(e) => handleIndividualChange('lifestyle', 'waste_bags_per_week', e.target.value)}
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                        placeholder="e.g., 3"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        bags/week
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-xl p-6 border border-purple-400/30"
            >
              <h3 className="font-bold text-xl mb-6 flex items-center text-white">
                <div className="bg-purple-500 p-3 rounded-lg mr-4">
                  <FaIndustry className="text-white text-lg" />
                </div>
                Corporate Carbon Footprint
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                    <FaIndustry className="text-purple-400" />
                    Number of employees
                  </label>
                  <input
                    type="number"
                    value={corporateData.company_data.employees}
                    onChange={(e) => handleCorporateChange('employees', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
                    placeholder="e.g., 50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                    <FaBolt className="text-purple-400" />
                    Annual energy usage (kWh)
                  </label>
                  <input
                    type="number"
                    value={corporateData.company_data.annual_energy_kwh}
                    onChange={(e) => handleCorporateChange('annual_energy_kwh', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
                    placeholder="e.g., 100000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                    <FaCar className="text-purple-400" />
                    Fleet driving (km per year)
                  </label>
                  <input
                    type="number"
                    value={corporateData.company_data.fleet_km_per_year}
                    onChange={(e) => handleCorporateChange('fleet_km_per_year', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
                    placeholder="e.g., 50000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex text-sm font-medium text-gray-200 mb-2 items-center gap-2">
                    <FaPlane className="text-purple-400" />
                    Business travel (km per year)
                  </label>
                  <input
                    type="number"
                    value={corporateData.company_data.business_travel_km_per_year}
                    onChange={(e) => handleCorporateChange('business_travel_km_per_year', e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
                    placeholder="e.g., 25000"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Calculate Button */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex justify-center mt-8"
          >
            <button
              onClick={calculateFootprint}
              disabled={loading}
              className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-4 px-12 rounded-xl shadow-lg shadow-green-400/50 disabled:opacity-50 flex items-center gap-3 text-lg transition-all duration-300"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  Calculating...
                </>
              ) : (
                <>
                  <FaCalculator className="text-xl" />
                  Calculate Carbon Footprint
                </>
              )}
            </button>
          </motion.div>
        </motion.div>

        {/* Results */}
        {results && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <FaChartPie className="text-green-400" />
              Your Carbon Footprint Results
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-xl border border-red-400/30"
              >
                <div className="text-4xl font-bold text-red-400 mb-2">
                  {results.total_emissions_tons?.toFixed(2) || 'N/A'}
                </div>
                <div className="text-white">Tons CO₂ per year</div>
                <div className="text-sm text-gray-300 mt-2">
                  {results.comparison === 'Above Average' ? '⚠️ Above Average' : '✅ Below Average'}
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-400/30"
              >
                <div className="text-4xl font-bold text-green-400 mb-2">
                  {Math.round((results.total_emissions_tons || 0) / 22)}
                </div>
                <div className="text-white">Trees to offset</div>
                <div className="text-sm text-gray-300 mt-2">Equivalent trees needed</div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-400/30"
              >
                <div className="text-4xl font-bold text-blue-400 mb-2">
                  ${(results.total_emissions_tons * 25 || 0).toFixed(0)}
                </div>
                <div className="text-white">Offset cost</div>
                <div className="text-sm text-gray-300 mt-2">Estimated annual cost</div>
              </motion.div>
            </div>

            {/* Breakdown */}
            {results.breakdown && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white mb-4">Emissions Breakdown</h3>
                {Object.entries(results.breakdown).map(([category, emissions]) => (
                  <div key={category} className="flex items-center justify-between bg-white/10 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
                      <span className="text-white capitalize">{category.replace('_', ' ')}</span>
                    </div>
                    <div className="text-white font-semibold">{emissions.toFixed(2)} tons CO₂</div>
                  </div>
                ))}
              </div>
            )}

            {/* Offset Options */}
            {results.offset_options && (
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-white mb-4">Offset Your Footprint</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {results.offset_options.map((option, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/10 rounded-xl p-6 border border-white/20 text-center"
                    >
                      <FaTree className="text-3xl text-green-400 mx-auto mb-3" />
                      <div className="text-white font-semibold mb-2">{option.name}</div>
                      <div className="text-2xl font-bold text-green-400 mb-2">${option.price}</div>
                      <div className="text-sm text-gray-300">{option.description}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FootprintCalculator;

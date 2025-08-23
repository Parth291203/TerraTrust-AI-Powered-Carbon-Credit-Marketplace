import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSatellite, FaLeaf, FaExclamationTriangle, FaMapMarkerAlt } from 'react-icons/fa';

const SatelliteMonitoring = () => {
  const [satelliteData, setSatelliteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState(null);

  useEffect(() => {
    fetchSatelliteData();
  }, []);

  const fetchSatelliteData = async () => {
    try {
      const response = await fetch('http://localhost:5000/satellite/monitoring');
      const data = await response.json();
      setSatelliteData(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching satellite data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-4 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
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
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="bg-gradient-to-r from-blue-400 to-cyan-500 p-4 rounded-full mr-6"
            >
              <FaSatellite className="text-4xl text-white" />
            </motion.div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                Satellite Monitoring
              </h1>
              <p className="text-xl text-gray-300 mt-2">Real-time environmental data from space technology</p>
            </div>
          </div>
        </motion.div>
        
        {/* Status Indicator */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-md border border-green-400/30 text-green-100 px-6 py-4 rounded-xl mb-8"
        >
          <div className="flex items-center">
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-green-400 rounded-full h-4 w-4 mr-3"
            ></motion.div>
            <span className="font-medium">
              {satelliteData?.satellites_active} satellites actively monitoring
            </span>
          </div>
        </motion.div>
      </div>

      {/* Global Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaMapMarkerAlt className="text-blue-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Monitored Area</p>
              <p className="text-2xl font-bold text-gray-900">
                {satelliteData?.global_stats?.total_monitored_area}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaLeaf className="text-green-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Carbon Sequestered Today</p>
              <p className="text-2xl font-bold text-gray-900">
                {satelliteData?.global_stats?.carbon_sequestered_today}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaLeaf className="text-emerald-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Forest Health Score</p>
              <p className="text-2xl font-bold text-gray-900">
                {satelliteData?.global_stats?.forests_health_score}/100
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <FaExclamationTriangle className="text-orange-500 text-2xl mr-3" />
            <div>
              <p className="text-sm text-gray-600">Alerts Today</p>
              <p className="text-2xl font-bold text-gray-900">
                {satelliteData?.global_stats?.alerts_today}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Coverage Areas */}
      <div className="bg-white rounded-lg shadow overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Monitored Regions</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {satelliteData?.coverage_areas?.map((area, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className={`border rounded-lg p-4 cursor-pointer transition-colors ${ 
                selectedRegion === index 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedRegion(selectedRegion === index ? null : index)}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-lg text-gray-900">{area.region}</h3>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  parseFloat(area.deforestation_rate) < 0.2 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-orange-100 text-orange-800'
                }`}>
                  {area.deforestation_rate} deforestation
                </span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Carbon Absorption:</span>
                  <span className="font-medium">{area.carbon_absorption}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Vegetation Index:</span>
                  <span className="font-medium">{area.vegetation_index}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Updated:</span>
                  <span className="font-medium">
                    {new Date(area.last_updated).toLocaleTimeString()}
                  </span>
                </div>
              </div>
              
              {/* Progress bar for vegetation index */}
              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Vegetation Health</span>
                  <span>{Math.round(area.vegetation_index * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      area.vegetation_index > 0.8 ? 'bg-green-500' : 
                      area.vegetation_index > 0.6 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${area.vegetation_index * 100}%` }}
                  ></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detailed Region View */}
      {selectedRegion !== null && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-xl font-semibold mb-4">
            Detailed Analysis: {satelliteData.coverage_areas[selectedRegion].region}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">Environmental Metrics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Coordinates:</span>
                  <span>
                    {satelliteData.coverage_areas[selectedRegion].coordinates.lat}, 
                    {satelliteData.coverage_areas[selectedRegion].coordinates.lng}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Deforestation Rate:</span>
                  <span className="font-medium text-red-600">
                    {satelliteData.coverage_areas[selectedRegion].deforestation_rate}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Carbon Absorption:</span>
                  <span className="font-medium text-green-600">
                    {satelliteData.coverage_areas[selectedRegion].carbon_absorption}
                  </span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Recommendations</h4>
              <ul className="text-sm space-y-1">
                <li>• Increase monitoring frequency in this region</li>
                <li>• Deploy additional conservation efforts</li>
                <li>• Consider carbon offset projects here</li>
                <li>• Monitor for illegal logging activities</li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SatelliteMonitoring;

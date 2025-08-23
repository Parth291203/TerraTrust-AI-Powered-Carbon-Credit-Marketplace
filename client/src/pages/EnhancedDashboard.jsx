import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
             </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;Scale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [environmentalData, setEnvironmentalData] = useState([]);
  const [trueCostData, setTrueCostData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
    fetchEnvironmentalData();
    fetchTrueCostData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Mock data for demo - replace with actual API call
      const mockData = {
        real_time_metrics: {
          environmental_data_points_24h: 145,
          compliance_rate_24h: 94.5,
          active_alerts: 3,
          total_verified_credits: 28
        },
        recent_calculations: [
          {
            calculation_id: "calc_001",
            total_true_cost: 125000,
            calculation_date: new Date().toISOString()
          },
          {
            calculation_id: "calc_002",
            total_true_cost: 98000,
            calculation_date: new Date(Date.now() - 86400000).toISOString()
          }
        ],
        trend_indicators: {
          cost_trend: 'increasing',
          compliance_trend: 'stable',
          carbon_reduction: '5.2% this month'
        }
      };
      setDashboardData(mockData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const fetchEnvironmentalData = async () => {
    // Mock environmental data
    const mockEnvData = [
      { timestamp: '2025-01-01', air_quality: 45, water_ph: 7.2, temperature: 22, co2_ppm: 380 },
      { timestamp: '2025-01-02', air_quality: 38, water_ph: 7.4, temperature: 24, co2_ppm: 375 },
      { timestamp: '2025-01-03', air_quality: 52, water_ph: 7.1, temperature: 21, co2_ppm: 385 },
      { timestamp: '2025-01-04', air_quality: 41, water_ph: 7.3, temperature: 23, co2_ppm: 378 },
      { timestamp: '2025-01-05', air_quality: 35, water_ph: 7.5, temperature: 25, co2_ppm: 372 },
    ];
    setEnvironmentalData(mockEnvData);
  };

  const fetchTrueCostData = async () => {
    // Mock True Cost data
    const mockTrueCostData = [
      { date: '2025-01-01', financial: 50000, environmental: 30000, risk: 20000 },
      { date: '2025-01-02', financial: 52000, environmental: 28000, risk: 22000 },
      { date: '2025-01-03', financial: 48000, environmental: 32000, risk: 18000 },
      { date: '2025-01-04', financial: 51000, environmental: 29000, risk: 21000 },
      { date: '2025-01-05', financial: 49000, environmental: 31000, risk: 19000 },
    ];
    setTrueCostData(mockTrueCostData);
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'white'
        }
      },
      title: {
        display: true,
        color: 'white'
      },
    },
    scales: {
      x: {
        ticks: { color: 'white' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      },
      y: {
        ticks: { color: 'white' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' }
      }
    }
  };

  const environmentalChartData = {
    labels: environmentalData.map(d => d.timestamp),
    datasets: [
      {
        label: 'Air Quality (PM2.5)',
        data: environmentalData.map(d => d.air_quality),
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        tension: 0.4
      },
      {
        label: 'CO2 PPM',
        data: environmentalData.map(d => d.co2_ppm),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        tension: 0.4
      }
    ]
  };

  const trueCostChartData = {
    labels: trueCostData.map(d => d.date),
    datasets: [
      {
        label: 'Financial Cost',
        data: trueCostData.map(d => d.financial),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
      },
      {
        label: 'Environmental Cost',
        data: trueCostData.map(d => d.environmental),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
      },
      {
        label: 'Risk Cost',
        data: trueCostData.map(d => d.risk),
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
      }
    ]
  };

  const complianceData = {
    labels: ['Compliant', 'Non-Compliant'],
    datasets: [
      {
        data: [94.5, 5.5],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderWidth: 0,
      }
    ]
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900">
        <div className="glass-card p-8 rounded-2xl">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto"></div>
          <p className="text-white mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
            TerraTrust Dashboard
          </h1>
          <p className="text-emerald-100">Real-time environmental monitoring and True Cost analytics</p>
        </motion.div>

        {/* Key Metrics Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8"
        >
          <div className="glass-card p-6 rounded-2xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Data Points (24h)</p>
                <p className="text-2xl font-bold text-white">{dashboardData?.real_time_metrics?.environmental_data_points_24h}</p>
              </div>
              <div className="text-3xl">📊</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Compliance Rate</p>
                <p className="text-2xl font-bold text-emerald-400">{dashboardData?.real_time_metrics?.compliance_rate_24h}%</p>
              </div>
              <div className="text-3xl">✅</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Active Alerts</p>
                <p className="text-2xl font-bold text-red-400">{dashboardData?.real_time_metrics?.active_alerts}</p>
              </div>
              <div className="text-3xl">🚨</div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Carbon Credits</p>
                <p className="text-2xl font-bold text-blue-400">{dashboardData?.real_time_metrics?.total_verified_credits}</p>
              </div>
              <div className="text-3xl">🌱</div>
            </div>
          </div>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Environmental Data Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-6 rounded-2xl border border-white/20"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Environmental Monitoring</h3>
            <div className="h-64">
              <Line data={environmentalChartData} options={{...chartOptions, plugins: {...chartOptions.plugins, title: {display: false}}}} />
            </div>
          </motion.div>

          {/* True Cost Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card p-6 rounded-2xl border border-white/20"
          >
            <h3 className="text-xl font-semibold text-white mb-4">True Cost Breakdown</h3>
            <div className="h-64">
              <Bar data={trueCostChartData} options={{...chartOptions, plugins: {...chartOptions.plugins, title: {display: false}}}} />
            </div>
          </motion.div>
        </div>

        {/* Compliance and Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Compliance Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-6 rounded-2xl border border-white/20"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Compliance Status</h3>
            <div className="h-48">
              <Pie data={complianceData} options={{...chartOptions, plugins: {...chartOptions.plugins, title: {display: false}, legend: {display: false}}}} />
            </div>
          </motion.div>

          {/* Recent Calculations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="glass-card p-6 rounded-2xl border border-white/20"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Recent True Cost Calculations</h3>
            <div className="space-y-3">
              {dashboardData?.recent_calculations?.map((calc, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                  <div>
                    <p className="text-white text-sm">{calc.calculation_id}</p>
                    <p className="text-white/70 text-xs">{new Date(calc.calculation_date).toLocaleDateString()}</p>
                  </div>
                  <p className="text-emerald-400 font-semibold">${calc.total_true_cost.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Trend Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card p-6 rounded-2xl border border-white/20"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Trend Indicators</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/70">Cost Trend</span>
                <span className="text-red-400 flex items-center">
                  📈 {dashboardData?.trend_indicators?.cost_trend}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Compliance</span>
                <span className="text-yellow-400 flex items-center">
                  ➡️ {dashboardData?.trend_indicators?.compliance_trend}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Carbon Reduction</span>
                <span className="text-emerald-400 flex items-center">
                  📉 {dashboardData?.trend_indicators?.carbon_reduction}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

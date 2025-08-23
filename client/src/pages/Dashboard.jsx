import React, { useState, useEffect } from "react";
import CarbonScoreCard from "../components/CarbonScoreCard";
import StakingPanel from "../components/StakingPanel";
import DAOVoting from "../components/DAOVoting";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCredits: 0,
    totalOffset: 0,
    activeProjects: 0,
    averageScore: 0
  });

  useEffect(() => {
    // Fetch carbon stats from API
    fetch('http://localhost:5000/carbon-stats')
      .then(res => res.json())
      .then(data => {
        setStats({
          totalCredits: data.total_credits_issued,
          totalOffset: data.total_carbon_offset_kg,
          activeProjects: data.active_projects,
          averageScore: data.average_validation_score
        });
      })
      .catch(err => console.error('Error fetching stats:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">TerraTrust Dashboard</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-400">Total Credits</h3>
            <p className="text-3xl font-bold">{stats.totalCredits.toLocaleString()}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-400">Carbon Offset</h3>
            <p className="text-3xl font-bold">{stats.totalOffset.toLocaleString()} kg</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-400">Active Projects</h3>
            <p className="text-3xl font-bold">{stats.activeProjects}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-400">Avg Score</h3>
            <p className="text-3xl font-bold">{(stats.averageScore * 100).toFixed(1)}%</p>
          </div>
        </div>

        {/* Components */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CarbonScoreCard />
          <StakingPanel />
        </div>
        
        <div className="mt-8">
          <DAOVoting />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

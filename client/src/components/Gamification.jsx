import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaGift, FaFire, FaChevronRight, FaMedal, FaUser } from 'react-icons/fa';

const Gamification = () => {
  const [gamificationData, setGamificationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetchGamificationData();
  }, []);

  const fetchGamificationData = async () => {
    try {
      const response = await fetch('http://localhost:5000/gamification/stats?user_id=current_user');
      if (!response.ok) {
        throw new Error('API not available');
      }
      const data = await response.json();
      setGamificationData(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching gamification data:', error);
      // Use mock data as fallback
      setGamificationData(getMockGamificationData());
      setLoading(false);
    }
  };

  const getMockGamificationData = () => ({
    user_profile: {
      username: "EcoWarrior",
      level: 12,
      xp: 2450,
      xp_to_next_level: 550,
      total_carbon_credits: 145,
      rank: 23,
      streak: 7,
      avatar: "🌱"
    },
    achievements: [
      {
        id: 1,
        name: "First Steps",
        description: "Complete your first carbon credit purchase",
        icon: "🏆",
        unlocked: true,
        date_unlocked: "2024-01-15"
      },
      {
        id: 2,
        name: "Tree Hugger",
        description: "Plant 50 trees through verified projects",
        icon: "🌳",
        unlocked: true,
        date_unlocked: "2024-01-20"
      },
      {
        id: 3,
        name: "Carbon Neutral",
        description: "Offset 1 ton of CO2 equivalent",
        icon: "♻️",
        unlocked: true,
        date_unlocked: "2024-01-25"
      },
      {
        id: 4,
        name: "Green Guardian",
        description: "Complete 10 environmental challenges",
        icon: "🛡️",
        unlocked: false,
        progress: 7,
        total: 10
      },
      {
        id: 5,
        name: "Eco Champion",
        description: "Reach level 15",
        icon: "👑",
        unlocked: false,
        progress: 12,
        total: 15
      }
    ],
    leaderboard: [
      { rank: 1, username: "GreenHero", level: 24, carbon_credits: 500, avatar: "🌍" },
      { rank: 2, username: "EcoMaster", level: 20, carbon_credits: 420, avatar: "🌿" },
      { rank: 3, username: "TreeLover", level: 18, carbon_credits: 380, avatar: "🌲" },
      { rank: 4, username: "ClimateWarrior", level: 16, carbon_credits: 320, avatar: "⚡" },
      { rank: 5, username: "CarbonCrusher", level: 15, carbon_credits: 290, avatar: "💚" }
    ],
    challenges: [
      {
        id: 1,
        title: "Weekly Carbon Offset",
        description: "Offset 0.5 tons of CO2 this week",
        progress: 0.3,
        target: 0.5,
        unit: "tons CO2",
        reward: "50 XP + Achievement Badge",
        deadline: "2024-02-01",
        status: "active"
      },
      {
        id: 2,
        title: "Tree Planting Spree",
        description: "Support the planting of 25 trees",
        progress: 15,
        target: 25,
        unit: "trees",
        reward: "100 XP + Tree Badge",
        deadline: "2024-02-05",
        status: "active"
      },
      {
        id: 3,
        title: "Share the Green",
        description: "Invite 3 friends to join TerraTrust",
        progress: 1,
        target: 3,
        unit: "friends",
        reward: "200 XP + Recruiter Badge",
        deadline: "2024-02-10",
        status: "active"
      }
    ],
    rewards: [
      {
        id: 1,
        name: "Exclusive NFT Trees",
        description: "Limited edition digital forest NFT collection",
        cost: 100,
        currency: "credits",
        category: "NFT",
        rarity: "rare",
        available: true
      },
      {
        id: 2,
        name: "Real Tree Planting",
        description: "Plant a real tree in your name in verified forests",
        cost: 50,
        currency: "credits",
        category: "Real Impact",
        rarity: "common",
        available: true
      },
      {
        id: 3,
        name: "Carbon Certificate",
        description: "Official carbon offset certificate for your profile",
        cost: 25,
        currency: "credits",
        category: "Certificate",
        rarity: "common",
        available: true
      },
      {
        id: 4,
        name: "Premium Avatar Frame",
        description: "Exclusive animated avatar frame showing your eco status",
        cost: 150,
        currency: "credits",
        category: "Cosmetic",
        rarity: "epic",
        available: false
      }
    ]
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FaUser },
    { id: 'achievements', label: 'Achievements', icon: FaTrophy },
    { id: 'leaderboard', label: 'Leaderboard', icon: FaMedal },
    { id: 'challenges', label: 'Challenges', icon: FaFire },
    { id: 'rewards', label: 'Rewards', icon: FaGift }
  ];

  const renderProfile = () => {
    const { user_profile } = gamificationData;
    const xpPercentage = (user_profile.xp / (user_profile.xp + user_profile.xp_to_next_level)) * 100;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* User Info Card */}
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-6">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-2xl">
              {user_profile.avatar}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user_profile.username}</h2>
              <div className="flex items-center space-x-4 text-gray-300">
                <span>Level {user_profile.level}</span>
                <span>Rank #{user_profile.rank}</span>
                <span>{user_profile.streak} day streak 🔥</span>
              </div>
            </div>
          </div>

          {/* XP Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-300 mb-2">
              <span>Experience Points</span>
              <span>{user_profile.xp} / {user_profile.xp + user_profile.xp_to_next_level} XP</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-400">{user_profile.total_carbon_credits}</div>
              <div className="text-sm text-gray-300">Carbon Credits</div>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">{user_profile.level}</div>
              <div className="text-sm text-gray-300">Level</div>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">{user_profile.streak}</div>
              <div className="text-sm text-gray-300">Day Streak</div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderAchievements = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {gamificationData.achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`border rounded-xl p-6 transition-all backdrop-blur-lg ${
              achievement.unlocked
                ? 'border-green-500 bg-green-900/20'
                : 'border-gray-600 bg-gray-800/50'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">{achievement.icon}</div>
              {achievement.unlocked && (
                <FaTrophy className="text-yellow-400 text-xl" />
              )}
            </div>
            <h3 className={`font-bold text-lg mb-2 ${
              achievement.unlocked ? 'text-green-400' : 'text-gray-300'
            }`}>
              {achievement.name}
            </h3>
            <p className="text-gray-400 text-sm mb-4">{achievement.description}</p>
            
            {achievement.unlocked && (
              <div className="text-xs text-green-400">
                Unlocked: {new Date(achievement.date_unlocked).toLocaleDateString()}
              </div>
            )}
            
            {!achievement.unlocked && achievement.progress && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Progress</span>
                  <span>{achievement.progress}/{achievement.total}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full"
                    style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </motion.div>
    );
  };

  const renderLeaderboard = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl overflow-hidden"
      >
        <div className="p-6 border-b border-gray-700">
          <h3 className="text-xl font-bold text-white flex items-center">
            <FaMedal className="mr-2 text-yellow-400" />
            Top Eco Warriors
          </h3>
        </div>
        <div className="space-y-0">
          {gamificationData.leaderboard.map((user, index) => (
            <div
              key={user.rank}
              className={`flex items-center justify-between p-4 border-b border-gray-700 last:border-b-0 ${
                index < 3 ? 'bg-gradient-to-r from-yellow-900/20 to-orange-900/20' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  index === 0 ? 'bg-yellow-400 text-black' :
                  index === 1 ? 'bg-gray-300 text-black' :
                  index === 2 ? 'bg-orange-400 text-black' :
                  'bg-gray-600 text-white'
                }`}>
                  {user.rank}
                </div>
                <div className="text-2xl">{user.avatar}</div>
                <div>
                  <div className="font-semibold text-white">{user.username}</div>
                  <div className="text-sm text-gray-400">Level {user.level}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-400">{user.carbon_credits}</div>
                <div className="text-xs text-gray-400">Credits</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  const renderChallenges = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {gamificationData.challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{challenge.title}</h3>
                <p className="text-gray-300">{challenge.description}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">Deadline</div>
                <div className="font-semibold text-orange-400">
                  {new Date(challenge.deadline).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Progress</span>
                <span className="text-white">
                  {challenge.progress} / {challenge.target} {challenge.unit}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-400">Reward: {challenge.reward}</span>
                <button className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-green-600 hover:to-blue-600 transition-all">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    );
  };

  const renderRewards = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {gamificationData.rewards.map((reward) => (
          <div
            key={reward.id}
            className={`border rounded-xl p-6 backdrop-blur-lg transition-all ${
              reward.available
                ? 'border-gray-600 bg-gray-800/50 hover:border-green-500'
                : 'border-gray-700 bg-gray-900/50 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                reward.rarity === 'epic' ? 'bg-purple-900/50 text-purple-400' :
                reward.rarity === 'rare' ? 'bg-blue-900/50 text-blue-400' :
                'bg-green-900/50 text-green-400'
              }`}>
                {reward.rarity.toUpperCase()}
              </span>
              <span className="text-sm text-gray-400">{reward.category}</span>
            </div>
            
            <h3 className="font-bold text-lg text-white mb-2">{reward.name}</h3>
            <p className="text-gray-400 text-sm mb-4">{reward.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-green-400">{reward.cost}</span>
                <span className="text-sm text-gray-400">{reward.currency}</span>
              </div>
              <button
                disabled={!reward.available}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  reward.available
                    ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white hover:from-green-600 hover:to-blue-600'
                    : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                }`}
              >
                {reward.available ? 'Redeem' : 'Locked'}
              </button>
            </div>
          </div>
        ))}
      </motion.div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfile();
      case 'achievements':
        return renderAchievements();
      case 'leaderboard':
        return renderLeaderboard();
      case 'challenges':
        return renderChallenges();
      case 'rewards':
        return renderRewards();
      default:
        return renderProfile();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-300">Loading your eco achievements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-4">
            EcoGaming Hub
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Track your environmental impact, compete with others, and earn rewards for making a difference
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-2 mb-8 bg-gray-800/50 backdrop-blur-lg rounded-xl p-2 border border-gray-700"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                <Icon className="text-sm" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Content */}
        <div className="mb-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Gamification;

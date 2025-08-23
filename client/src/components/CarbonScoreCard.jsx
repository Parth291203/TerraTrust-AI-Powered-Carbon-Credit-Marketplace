import React from "react";

const CarbonScoreCard = () => {
  const carbonScore = 85; // Mock score
  const achievements = [
    { name: "First Token", description: "Created your first carbon token", earned: true },
    { name: "Carbon Warrior", description: "Offset 1000kg of CO₂", earned: true },
    { name: "Forest Guardian", description: "Validate 10 forest projects", earned: false },
    { name: "Climate Champion", description: "Reach 100 carbon score", earned: false }
  ];

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-4">Your Carbon Score</h2>
      
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-300">Carbon Score</span>
          <span className="text-2xl font-bold text-green-400">{carbonScore}/100</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${carbonScore}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
        <div className="space-y-2">
          <div className="flex items-center text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
            <span className="text-gray-300">Validated forest project</span>
            <span className="ml-auto text-green-400">+5 points</span>
          </div>
          <div className="flex items-center text-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
            <span className="text-gray-300">Created carbon token</span>
            <span className="ml-auto text-blue-400">+10 points</span>
          </div>
          <div className="flex items-center text-sm">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
            <span className="text-gray-300">Participated in DAO vote</span>
            <span className="ml-auto text-purple-400">+3 points</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Achievements</h3>
        <div className="space-y-2">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-center">
              <div className={`w-5 h-5 rounded-full mr-3 flex items-center justify-center ${
                achievement.earned ? 'bg-green-500' : 'bg-gray-600'
              }`}>
                {achievement.earned && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <div className={`font-medium ${achievement.earned ? 'text-green-400' : 'text-gray-400'}`}>
                  {achievement.name}
                </div>
                <div className="text-sm text-gray-500">{achievement.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarbonScoreCard;
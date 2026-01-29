import React, { useState } from "react";
import { Award, Edit2, Plus } from "lucide-react";

const Gamification = () => {
  const [activeTab, setActiveTab] = useState("badges");

  // Sample badge data - make this dynamic based on your needs
  const badges = [
    {
      id: 1,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
    {
      id: 2,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
    {
      id: 3,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
    {
      id: 4,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
    {
      id: 5,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
    {
      id: 6,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
    {
      id: 7,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
    {
      id: 8,
      name: "Networking Ninja",
      description: "Added 10 contacts in a single day",
      category: "Performance",
      rarity: "Rare",
      points: 200,
    },
  ];

  const tabs = [
    { id: "badges", label: "Badges" },
    { id: "rewards", label: "Rewards" },
    { id: "guaranteed", label: "Guaranteed Rewards" },
    { id: "bonuses", label: "Performance Bonuses" },
  ];

  const handleEditBadge = (badgeId) => {
    console.log("Editing badge:", badgeId);
    // Add your edit logic here
  };

  const handleNewBadge = () => {
    console.log("Creating new badge");
    // Add your create logic here
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-1 border-gray-200 rounded-2xl p-6 mb-6">
        <div className="mb-8">
          <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
            Gamification Management
          </h1>
          <p className="text-gray-600">
            Manage badges, rewards, and incentive systems
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8  w-full bg-white border-2 border-gray-100 rounded-xl p-2 sm:p-3 mb-6">
          <div className="flex flex-wrap sm:flex-nowrap items-center  gap-2 sm:gap-4  ">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs md:text-lg px-4 py-3 rounded-xl font-semibold transition-all duration-200 w-full  whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-[#F5518D] text-white "
                    : "bg-white text-gray-600 hover:bg-gray-100 "
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Content based on active tab */}
      {activeTab === "badges" && (
        <div className="bg-white border-1  p-6 border-gray-200 rounded-xl">
          {/* Badge Management Header */}
          <div className=" flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-serif text-gray-600 mb-1">
                Badge Management
              </h2>
              <p className="text-gray-600">
                Create and manage achievement badges for user activities
              </p>
            </div>
            <button
              onClick={handleNewBadge}
              className="bg-[#F5518D] text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              New Badge
            </button>
          </div>

          {/* Badge Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="bg-white border-2 border-gray-100 rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-all"
              >
                {/* Badge Header */}
                <div className=" sm:flex  items-start gap-2 sm:gap-4 mb-4 ">
                  {/* Badge Icon */}
                  <div className="sm:bg-gray-100 bg-white p-1 sm:p-2 rounded-xl flex-shrink-0">
                    <Award className="w-6 h-6 sm:w-8 sm:h-8 text-gray-700" />
                  </div>

                  {/* Badge Info */}
                  <div className="flex-1 min-w-0 py-2 sm:py-0">
                    <h3 className="text-sm sm:text-lg font-normal text-gray-600 mb-1 truncate">
                      {badge.name}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-snug">
                      {badge.description}
                    </p>
                  </div>

                  {/* Edit Button */}
                  <button
                    onClick={() => handleEditBadge(badge.id)}
                    className="text-gray-400 bg-gray-200 rounded-md hover:text-gray-700 transition-colors p-2 flex-shrink-0"
                    aria-label="Edit badge"
                  >
                    <Edit2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

                {/* Badge Tags */}
                <div className=" flex flex-wrap items-center gap-2">
                  <span className="bg-[#F5518D] text-white px-3 sm:px-4 py-1.5 rounded-lg text-xs font-medium">
                    {badge.category}
                  </span>
                  <span className="bg-[#088E91] text-white px-3 sm:px-4 py-1.5 rounded-lg text-xs font-medium">
                    {badge.rarity}
                  </span>
                  <span className="text-gray-700 text-xs font-medium">
                    {badge.points} pts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "rewards" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Rewards Management
          </h2>
          <p className="text-gray-600 mb-6">
            Configure and manage user rewards
          </p>
          <button
            onClick={handleNewBadge}
            className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Reward
          </button>
        </div>
      )}

      {activeTab === "guaranteed" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Guaranteed Rewards
          </h2>
          <p className="text-gray-600 mb-6">
            Set up guaranteed milestone rewards
          </p>
          <button
            onClick={handleNewBadge}
            className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Guaranteed Reward
          </button>
        </div>
      )}

      {activeTab === "bonuses" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Performance Bonuses
          </h2>
          <p className="text-gray-600 mb-6">
            Configure performance-based bonus systems
          </p>
          <button
            onClick={handleNewBadge}
            className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Bonus
          </button>
        </div>
      )}
    </div>
  );
};

export default Gamification;

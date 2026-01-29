import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";

const Challenge = () => {
  const [activeTab, setActiveTab] = useState("challenge");

  
  const [challengeName, setChallengeName] = useState("75 Hard Holiday Edition");
  const [startDate, setStartDate] = useState("09/08/2025");
  const [endDate, setEndDate] = useState("11/22/2025");
  const [currentDay, setCurrentDay] = useState("38");
  const [totalDays, setTotalDays] = useState("83");
  const [isActive, setIsActive] = useState(true);

  const tabs = [
    { id: "challenge", label: "Challenge" },
    { id: "daily", label: "Daily" },
    { id: "weekly", label: "Weekly" },
    { id: "program", label: "Program" },
    { id: "onboarding", label: "Onboarding" },
  ];

  const handleSaveConfiguration = () => {
    console.log("Saving challenge configuration:", {
      challengeName,
      startDate,
      endDate,
      currentDay,
      totalDays,
      isActive,
    });
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 max-w-7xl mx-auto bg-gray-50">
      {/* Back Button */}
      <div className="mb-6">
        <NavLink
          className="py-2 px-4 flex w-fit gap-2 items-center rounded-lg text-gray-600 bg-white border border-gray-300 font-medium hover:bg-gray-50 transition-colors"
          to="/admin/dashboard"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Back to Dashboard</span>
          <span className="sm:hidden">Back</span>
        </NavLink>
      </div>

      {/* Header Section */}
      <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 sm:p-6 mb-6 ">
      <div className="mb-8">
        <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
          Challenge Management
        </h1>
        <p className="text-gray-500">
          Manage challenges, tasks, and user engagement
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-8 bg-white border-2 border-gray-200 rounded-2xl p-2">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-sm sm:text-base px-4 sm:px-6 py-3 rounded-xl font-medium transition-all duration-200 flex-1 whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-[#F5518D] text-white "
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      </div>

      {/* Challenge Configuration Form */}
      {activeTab === "challenge" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 sm:p-8">
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-serif text-gray-600 mb-2">
              Challenge Configuration
            </h2>
            <p className="text-gray-500">
              Manage the main challenge settings and timeline
            </p>
          </div>

          {/* Challenge Name */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Challenge Name
            </label>
            <input
              type="text"
              value={challengeName}
              onChange={(e) => setChallengeName(e.target.value)}
              className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
              placeholder="Enter challenge name"
            />
          </div>

          {/* Date Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Start Date */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Start Date
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors pr-12"
                  placeholder="MM/DD/YYYY"
                />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* End Date */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                End Date
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors pr-12"
                  placeholder="MM/DD/YYYY"
                />
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Day Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Current Day */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Current Day
              </label>
              <input
                type="number"
                value={currentDay}
                onChange={(e) => setCurrentDay(e.target.value)}
                className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="0"
              />
            </div>

            {/* Total Days */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Total Days
              </label>
              <input
                type="number"
                value={totalDays}
                onChange={(e) => setTotalDays(e.target.value)}
                className="w-full px-4 py-3 bg-[#F5F5F5] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="0"
              />
            </div>
          </div>

          {/* Helper Text */}
          <p className="text-sm text-gray-500 mb-6">
            Set to 0 if challenge hasn't started yet. Tasks will be gated by
            start date.
          </p>

          {/* Active Challenge Toggle */}
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={() => setIsActive(!isActive)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                isActive
                  ? "bg-[#F5518D]"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-200 ${
                  isActive ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
            <span className="text-gray-700 font-medium">Active Challenge</span>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSaveConfiguration}
            className="w-full bg-[#F5518D] text-white py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-pink-500/30 transition-all text-lg"
          >
            Save Challenge Configuration
          </button>
        </div>
      )}

      {/* Daily Tab Content */}
      {activeTab === "daily" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Daily Tasks
          </h2>
          <p className="text-gray-600 mb-6">
            Configure daily task requirements and tracking
          </p>
          <div className="text-gray-500">
            Daily tasks configuration coming soon...
          </div>
        </div>
      )}

      {/* Weekly Tab Content */}
      {activeTab === "weekly" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Weekly Tasks
          </h2>
          <p className="text-gray-600 mb-6">
            Configure weekly task requirements and milestones
          </p>
          <div className="text-gray-500">
            Weekly tasks configuration coming soon...
          </div>
        </div>
      )}

      {/* Program Tab Content */}
      {activeTab === "program" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Program Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure overall program structure and rules
          </p>
          <div className="text-gray-500">
            Program settings configuration coming soon...
          </div>
        </div>
      )}

      {/* Onboarding Tab Content */}
      {activeTab === "onboarding" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Onboarding Flow
          </h2>
          <p className="text-gray-600 mb-6">
            Configure user onboarding experience and steps
          </p>
          <div className="text-gray-500">
            Onboarding configuration coming soon...
          </div>
        </div>
      )}
    </div>
  );
};

export default Challenge;

import {
  RotateCw,
  Crown,
  TrendingUp,
  Calendar,
  Flame,
  Target,
} from "lucide-react";
import React, { useState } from "react";

const LeaderBoard = () => {
  const [activeTab, setActiveTab] = useState("progress");

  // Dynamic stats data
  const statsData = [
    {
      id: 1,
      value: 83,
      label: "Total Days",
      className: "col-span-1",
    },
    {
      id: 2,
      value: 30,
      label: "Current Day",
      className: "col-span-1",
    },
    {
      id: 3,
      value: 2,
      label: "Today's Full Completions",
      className: "col-span-1",
    },
    {
      id: 4,
      value: 40,
      label: "Active Participants",
      className: "col-span-1",
    },
    {
      id: 5,
      value: "11/22/2025",
      label: "End Date",
      className: "col-span-2 sm:col-span-1",
    },
  ];

  // Dynamic champions data
  const championsData = [
    {
      id: 1,
      type: "Challenge Champion",
      bgGradient: "bg-[#FAE6EE]",
      borderColor: "border-pink-300",
      titleColor: "text-[#994360]",
      iconBg: "bg-[#F5518D]",
      icon: Crown,
      hasAvatar: false,
      data: {
        title: "Multiple Champions Tied",
        subtitle: "3 participants tied for 1st place",
        mainValue: "97%",
        mainValueColor: "text-[#994360]",
        titleColor: "text-[#994360]",
        subtitleColor: "text-[#994360]",
      },
    },
    {
      id: 2,
      type: "Points Champion",
      bgGradient: "bg-[#FFFBEB]",
      borderColor: "border-yellow-500",
      titleColor: "text-yellow-700",
      hasAvatar: true,
      data: {
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
        name: "JAMIE RAPAVY",
        mainValue: "10,792 pts",
        subtitle: "861 activities completed",
        nameColor: "text-yellow-800",
        mainValueColor: "text-yellow-700",
        subtitleColor: "text-yellow-600",
      },
    },
    {
      id: 3,
      type: "Revenue Champion",
      bgGradient: "bg-[#DFEBEF]",
      borderColor: "border-[#078D92]",
      titleColor: "text-teal-700",
      hasAvatar: true,
      data: {
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
        name: "Sarah O'Donnell",
        mainValue: "$34,188.92",
        subtitle: "10 contacts",
        nameColor: "text-teal-800",
        mainValueColor: "text-teal-700",
        subtitleColor: "text-teal-600",
      },
    },
  ];

  const rankings = [
    {
      id: 1,
      rank: 1,
      name: "Vanessa Kavulish",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      days: 29,
      streak: 1,
      percentage: 96.7,
      progress: 96.7,
    },
    {
      id: 2,
      rank: 1,
      name: "Vanessa Kavulish",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      days: 29,
      streak: 1,
      percentage: 34.9,
      progress: 96.7,
    },
    {
      id: 3,
      rank: 2,
      name: "Vanessa Kavulish",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      days: 29,
      streak: 1,
      percentage: 34.9,
      progress: 96.7,
    },
    {
      id: 4,
      rank: 1,
      name: "Vanessa Kavulish",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      days: 29,
      streak: 1,
      percentage: 96.7,
      progress: 96.7,
    },
    {
      id: 5,
      rank: 1,
      name: "Vanessa Kavulish",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      days: 29,
      streak: 1,
      percentage: 34.9,
      progress: 96.7,
    },
    {
      id: 6,
      rank: 2,
      name: "Vanessa Kavulish",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      days: 29,
      streak: 1,
      percentage: 34.9,
      progress: 96.7,
    },
  ];

  const handleRefresh = () => {
    console.log("Refreshing data...");
  };

  return (
    <div className="min-h-screen  p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h2 className="text-gray-700 text-xl sm:text-2xl font-semibold">
            Challenge Leaderboard
          </h2>
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 bg-white text-gray-600 text-sm border border-gray-300 px-4 py-2 rounded-lg hover:bg-teal-700 hover:text-white hover:border-teal-700 transition-all duration-200"
          >
            <RotateCw size={16} />
            <span>Refresh</span>
          </button>
        </div>

        {/*  Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-4 sm:mb-6">
          {statsData.map((stat) => (
            <div
              key={stat.id}
              className={`bg-[#FAE6EE] border-2 border-pink-300 rounded-xl p-4 text-center ${stat.className}`}
            >
              <div className="text-xl sm:text-2xl font-bold text-pink-600 mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Champions Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {championsData.map((champion) => (
            <div
              key={champion.id}
              className={`bg- ${champion.bgGradient} border-2 ${champion.borderColor} rounded-xl p-6 text-center`}
            >
              <h3
                className={`${champion.titleColor} text-xl font-semibold mb-4`}
              >
                {champion.type}
              </h3>

              {!champion.hasAvatar ? (
                // Challenge Champion with Icon
                <>
                  <div
                    className={`${champion.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                  >
                    <champion.icon className="text-white" size={32} />
                  </div>
                  <div
                    className={`${champion.data.titleColor} font-semibold text-lg mb-1`}
                  >
                    {champion.data.title}
                  </div>
                  <div
                    className={`${champion.data.subtitleColor} text-xs mb-4`}
                  >
                    {champion.data.subtitle}
                  </div>
                  <div
                    className={`text-4xl font-semibold ${champion.data.mainValueColor}`}
                  >
                    {champion.data.mainValue}
                  </div>
                </>
              ) : (
                // Points & Revenue Champions with Avatar
                <>
                  <img
                    src={champion.data.avatar}
                    alt={champion.data.name}
                    className={`w-16 h-16 rounded-lg mx-auto mb-4   object-cover`}
                  />
                  <div
                    className={`${champion.data.nameColor} font-semibold text-lg mb-2`}
                  >
                    {champion.data.name}
                  </div>
                  <div
                    className={`text-4xl font-semmibold ${champion.data.mainValueColor} mb-2`}
                  >
                    {champion.data.mainValue}
                  </div>
                  <div className={`${champion.data.subtitleColor} text-sm`}>
                    {champion.data.subtitle}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="w-full bg-white border-2 border-gray-100 rounded-xl p-2 sm:p-3 mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
            <button
              onClick={() => setActiveTab("progress")}
              className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 w-full ${
                activeTab === "progress"
                  ? "bg-[#F5518D] text-white shadow-lg"
                  : "bg-white text-gray-600 "
              }`}
            >
              Challenge Progress
            </button>

            <button
              onClick={() => setActiveTab("points")}
              className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 w-full ${
                activeTab === "points"
                  ? "bg-[#F5518D] text-white shadow-lg"
                  : "bg-white text-gray-600 "
              }`}
            >
              Points
            </button>

            <button
              onClick={() => setActiveTab("revenue")}
              className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 w-full ${
                activeTab === "revenue"
                  ? "bg-[#F5518D] text-white shadow-lg"
                  : "bg-white text-gray-600 "
              }`}
            >
              Revenue
            </button>

            <button
              onClick={() => setActiveTab("admin")}
              className={`px-4 py-3 rounded-xl font-semibold transition-all duration-200 w-full ${
                activeTab === "admin"
                  ? "bg-[#F5518D] text-white shadow-lg"
                  : "bg-white text-gray-600 "
              }`}
            >
              Admin
            </button>
          </div>
        </div>

        {/* Rankings Section */}
        <div className="bg-white border-2 border-gray-100 rounded-xl p-4 sm:p-6">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-600 mb-1">Rankings</h3>
            <p className="text-gray-600 text-sm">
              Top performers in the current challenge
            </p>
          </div>

          <div className="space-y-3">
            {rankings.map((participant) => (
              <div
                key={participant.id}
                className="border-b-2  border-gray-200  p-3 sm:p-4 hover:shadow-lg transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {/* Rank + Avatar */}
                  <div className="flex items-center  flex-shrink-0">
                    <div className="bg-[#F5518D] text-white w-8 h-5 rounded-sm flex items-center justify-center font-bold text-sm shadow-md">
                     #  {participant.rank}
                    </div>

                    <img
                      src={participant.avatar}
                      alt={participant.name}
                      className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      {/* Left Content */}
                      <div className="flex flex-col gap-2">
                        <h4 className="font-bold text-gray-800 text-sm sm:text-lg truncate">
                          {participant.name}
                        </h4>

                        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#686770]" />
                            <span className="font-medium">
                              {participant.days} days
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <Flame size={14} className="text-[#686770]" />
                            <span className="font-medium">
                              {participant.streak} streak
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <Target size={14} className="text-[#686770" />
                            <span className="font-medium">
                              {participant.percentage}%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="flex sm:flex-col items-center sm:items-end gap-1 text-right">
                        <div className="text-lg sm:text-3xl font-bold text-gray-800">
                          {participant.progress}%
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-500">
                          Progress
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderBoard;

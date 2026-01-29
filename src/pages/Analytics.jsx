import React, { useState } from "react";
import {
  Users,
  DollarSign,
  Activity,
  Trophy,
  Globe,
  Mail,
  Award,
  FileText,
  RefreshCw,
} from "lucide-react";

const Analytics = () => {
  const [activeTab, setActiveTab] = useState("growth");

  const tabs = [
    { id: "growth", label: "User Growth" },
    { id: "breakdown", label: "Activity Breakdown" },
    { id: "analytics", label: "User Analytics" },
  ];

  // Stats data
  const stats = [
    {
      icon: Users,
      iconBg: "bg-[#F5518D]",
      bg: "bg-[#FAE6EE]",
      border: "border-[#F5518D]",
      title: "Total Users",
      value: "48",
      subtitle: "45 in active challenge",
      titleColor: "text-[#994360]",
      valueColor: "text-[#994360]",
      subtitleColor: "text-[#994360]",
    },
    {
      icon: DollarSign,
      iconBg: "bg-[#ED9300]",
      bg: "bg-[#FFFBEB]",
      border: "border-[#ED9300]",
      title: "Total Revenue",
      value: "$77,372.50",
      subtitle: "From 4497 contacts",
      titleColor: "text-[#B26F00]",
      valueColor: "text-[#B26F00]",
      subtitleColor: "text-[#B26F00]",
    },
    {
      icon: Activity,
      iconBg: "bg-[#DB497E]",
      bg: "bg-[#FAE6EE]",
      border: "border-[#DB497E]",
      title: "Total Activities",
      value: "1375",
      subtitle: "Avg: 29 per user",
      titleColor: "text-[#994360]",
      valueColor: "text-[#994360]",
      subtitleColor: "text-[#994360]",
    },
    {
      icon: Trophy,
      iconBg: "bg-[#076F80]",
      bg: "bg-[#DFEBEF]",
      border: "border-[#076F80]",
      title: "Points Awarded",
      value: "95721",
      subtitle: "103 badges earned",
      titleColor: "text-[#076F80]",
      valueColor: "text-[#076F80]",
      subtitleColor: "text-[#076F80]",
    },
    {
      icon: Globe,
      iconBg: "bg-[#177187]",
      bg: "bg-[#D1F6FF]",
      border: "border-[#177187]",
      title: "Networking Events",
      value: "36",
      subtitle: "Events logged",
      titleColor: "text-[#177187]",
      valueColor: "text-[#177187]",
      subtitleColor: "text-[#177187]",
    },
    {
      icon: Mail,
      iconBg: "bg-[#F2287D]",
      bg: "bg-[#FFE0ED]",
      border: "border-[#CC2269]",
      title: "Email Communications",
      value: "212",
      subtitle: "Emails sent",
      titleColor: "text-[#F2287D]",
      valueColor: "text-[#F2287D]",
      subtitleColor: "text-[#F2287D]",
    },
    {
      icon: Award,
      iconBg: "bg-[#065A67]",
      bg: "bg-[#AEDEE5]",
      border: "border-[#065A67]",
      title: "Rewards Claimed",
      value: "0",
      subtitle: "Total rewards",
      titleColor: "text-[#065A67]",
      valueColor: "text-[#065A67]",
      subtitleColor: "text-[#065A67]",
    },
    {
      icon: FileText,
      iconBg: "bg-[#C4D466]",
      bg: "bg-[#EDFFF3]",
      border: "border-[#C4D466]",
      title: "Content Pages",
      value: "0",
      subtitle: "Published content",
      titleColor: "text-[#718500]",
      valueColor: "text-[#718500]",
      subtitleColor: "text-[#718500]",
    },
  ];

  const handleRefresh = () => {
    console.log("Refreshing auth health data");
    // Add your refresh logic here
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 max-w-7xl mx-auto bg-gray-50">
        <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mb-6 ">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-serif text-gray-800 mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-gray-600">
          Comprehensive insights into platform performance and user engagement
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`${stat.bg} ${stat.border} border-2 rounded-2xl p-5 hover:shadow-md transition-all`}
            >
              {/* Icon */}
              <div
                className={`${stat.iconBg} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <h3 className={`${stat.titleColor} font-semibold text-sm mb-2`}>
                {stat.title}
              </h3>

              {/* Value */}
              <div
                className={`${stat.valueColor} text-3xl font-serif font-bold mb-1`}
              >
                {stat.value}
              </div>

              {/* Subtitle */}
              <p className={`${stat.subtitleColor} text-xs font-medium`}>
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </div>
</div>
      {/* Auth Health Section */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 mb-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-serif text-gray-800">
            Auth Health (24h)
          </h2>
          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Refresh</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="sm:text-xl text-xs font-bold text-green-500 mb-1">1,247</div>
            <div className="sm:text-xl text-xs font-bold text-red-500 mb-1">3</div>
            <div className="sm:text-xl text-xs font-semibold text-gray-800 mb-1">
              0.24% error rate
            </div>
          </div>

          <div className="">
            <div className="py-1 sm:text-lg text-xs text-gray-600 text-right">Success</div>
            <div className="py-1 sm:text-lg text-xs text-gray-600 text-right">Errors</div>
            <div className="py-1 sm:text-lg text-xs text-gray-600 text-right">1,250 total</div>
          </div>
        </div>

        {/* Bottom Summary */}
        <div className="border-t-2 border-gray-200 pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-red-500 font-medium">0.24% error rate</span>
            <span className="text-gray-600 font-medium">1,250 total</span>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl p-3 mb-8">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-sm sm:text-base px-6 py-3 rounded-xl font-medium transition-all duration-200 flex-1 whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-[#F5518D] text-white "
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Section */}
      {activeTab === "growth" && (
        <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-serif text-gray-800 mb-2">
              User Growth (Last 12 Months)
            </h2>
            <p className="text-gray-600">New user registrations over time</p>
          </div>

          {/* Chart Placeholder */}
          <div className="relative h-80 sm:h-96">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-4">
              <span>32</span>
              <span>24</span>
              <span>16</span>
              <span>8</span>
              <span>0</span>
            </div>

            {/* Chart area with grid */}
            <div className="ml-8 h-full border-l-2 border-b-2 border-gray-200 relative">
              {/* Horizontal grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-full border-t border-dotted border-gray-300"
                  ></div>
                ))}
              </div>

              {/* Chart line (simulated with gradient) */}
              <svg
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="lineGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#818CF8" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Line path */}
                <polyline
                  fill="none"
                  stroke="#818CF8"
                  strokeWidth="2"
                  points="0,60 25,80 50,100 75,120 100,140 125,160 150,180 175,200 200,220 225,240 250,260 275,280 300,300 325,320 350,340 375,360 400,365"
                  vectorEffect="non-scaling-stroke"
                  style={{ transform: "scaleX(1)" }}
                />
                {/* Area under the line */}
                <polygon
                  fill="url(#lineGradient)"
                  points="0,400 0,60 25,80 50,100 75,120 100,140 125,160 150,180 175,200 200,220 225,240 250,260 275,280 300,300 325,320 350,340 375,360 400,365 400,400"
                  style={{ transform: "scaleX(1)" }}
                />
                {/* End point circle */}
                <circle cx="400" cy="365" r="4" fill="#818CF8" />
              </svg>

              {/* X-axis labels */}
              <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-xs text-gray-500 px-2">
                <span>2025-08</span>
                <span className="hidden sm:inline">2025-09</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Breakdown Tab */}
      {activeTab === "breakdown" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Activity Breakdown
          </h2>
          <p className="text-gray-600 mb-6">
            Detailed breakdown of user activities and engagement
          </p>
          <div className="text-gray-500">
            Activity breakdown charts coming soon...
          </div>
        </div>
      )}

      {/* User Analytics Tab */}
      {activeTab === "analytics" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            User Analytics
          </h2>
          <p className="text-gray-600 mb-6">
            In-depth user behavior and engagement metrics
          </p>
          <div className="text-gray-500">
            User analytics charts coming soon...
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;

import React, { useState } from "react";
import { RefreshCw, ChevronDown } from "lucide-react";

const SystemSetting = () => {
  const [activeTab, setActiveTab] = useState("general");

  // Form state for General Settings
  const [siteName, setSiteName] = useState("PinkWizard Platform");
  const [contactEmail, setContactEmail] = useState("admin@example.com");
  const [siteDescription, setSiteDescription] = useState(
    "Professional outreach platform for growing businesses",
  );
  const [timezone, setTimezone] = useState("UTC");
  const [language, setLanguage] = useState("English");
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const tabs = [
    { id: "general", label: "General" },
    { id: "relationships", label: "Relationships" },
    { id: "email", label: "Email" },
    { id: "notifications", label: "Notifications" },
    { id: "branding", label: "Branding" },
    { id: "ai", label: "AI Generator" },
    { id: "challenge", label: "Challenge" },
    { id: "advanced", label: "Advanced" },
  ];

  const handleRefreshToDefaults = () => {
    console.log("Refreshing to defaults");
    setSiteName("PinkWizard Platform");
    setContactEmail("admin@example.com");
    setSiteDescription("Professional outreach platform for growing businesses");
    setTimezone("UTC");
    setLanguage("English");
    setMaintenanceMode(false);
  };

  const handleSaveSettings = () => {
    console.log("Saving general settings:", {
      siteName,
      contactEmail,
      siteDescription,
      timezone,
      language,
      maintenanceMode,
    });
    // Add your save logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="bg-white    border-2 border-gray-200 rounded-2xl p-4 sm:p-6 mb-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
              System Settings
            </h1>
            <p className="text-gray-500">
              Configure system-wide settings and preferences.
            </p>
          </div>

          {/* Refresh to Defaults Button */}
          <button
            onClick={handleRefreshToDefaults}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 bg-white border-2 border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors self-start sm:self-auto"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm">Refresh To Defaults</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="mb-8 bg-white border-2 border-gray-200 rounded-2xl p-2">
          <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 sm:gap-3">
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
      {/* General Settings Content */}
      {activeTab === "general" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-serif text-gray-600 mb-6">
            General Settings
          </h2>

          {/* Site Name and Contact Email Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Site Name */}
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Site Name
              </label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full px-4 py-3 bg-[#F5F5F5] border-2 border-[#F0F0F0] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="Enter site name"
              />
            </div>

            {/* Contact Email */}
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Contact Email
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#F5F5F5] border-2 border-[#F0F0F0] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="admin@example.com"
              />
            </div>
          </div>

          {/* Site Description */}
          <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">
              Site Description
            </label>
            <textarea
              value={siteDescription}
              onChange={(e) => setSiteDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-[#F5F5F5] border-2 border-[#F0F0F0] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors resize-none"
              placeholder="Enter site description"
            />
          </div>

          {/* Timezone and Language Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Timezone */}
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Timezone
              </label>
              <div className="relative">
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F5F5F5] border-2 border-[#F0F0F0] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors appearance-none cursor-pointer"
                >
                  <option value="UTC">UTC</option>
                  <option value="EST">EST - Eastern Time</option>
                  <option value="CST">CST - Central Time</option>
                  <option value="MST">MST - Mountain Time</option>
                  <option value="PST">PST - Pacific Time</option>
                  <option value="GMT">GMT</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Language */}
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Language
              </label>
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F5F5F5] border-2 border-[#F0F0F0] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors appearance-none cursor-pointer"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                  <option value="Chinese">Chinese</option>
                  <option value="Japanese">Japanese</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Maintenance Mode */}
          <div className="mb-8">
            <label className="block text-gray-700 font-medium mb-2">
              Maintenance Mode
            </label>
            <p className="text-sm text-gray-500 mb-3">
              Enable to restrict access during updates
            </p>
            <button
              onClick={() => setMaintenanceMode(!maintenanceMode)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                maintenanceMode
                  ? "bg-[#F5518D]"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-200 ${
                  maintenanceMode ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSaveSettings}
            className="w-full bg-[#F5518D] text-white py-4 rounded-xl font-semibold  transition-all text-lg"
          >
            Save General Settings
          </button>
        </div>
      )}

      {/* Relationships Tab */}
      {activeTab === "relationships" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Relationships Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure relationship management and tracking
          </p>
          <div className="text-gray-500">
            Relationships settings configuration coming soon...
          </div>
        </div>
      )}

      {/* Email Tab */}
      {activeTab === "email" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Email Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure SMTP and email delivery settings
          </p>
          <div className="text-gray-500">Email settings coming soon...</div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Notification Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure notification preferences and channels
          </p>
          <div className="text-gray-500">
            Notification settings coming soon...
          </div>
        </div>
      )}

      {/* Branding Tab */}
      {activeTab === "branding" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Branding Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Customize logos, colors, and brand identity
          </p>
          <div className="text-gray-500">Branding settings coming soon...</div>
        </div>
      )}

      {/* AI Generator Tab */}
      {activeTab === "ai" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            AI Generator Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure AI content generation parameters
          </p>
          <div className="text-gray-500">
            AI generator settings coming soon...
          </div>
        </div>
      )}

      {/* Challenge Tab */}
      {activeTab === "challenge" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Challenge Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure challenge defaults and parameters
          </p>
          <div className="text-gray-500">Challenge settings coming soon...</div>
        </div>
      )}

      {/* Advanced Tab */}
      {activeTab === "advanced" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Advanced Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure advanced system parameters and features
          </p>
          <div className="text-gray-500">Advanced settings coming soon...</div>
        </div>
      )}
    </div>
  );
};

export default SystemSetting;

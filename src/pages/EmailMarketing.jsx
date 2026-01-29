import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowLeft, RefreshCw, Plus } from "lucide-react";

const EmailMarketing = () => {
  const [activeTab, setActiveTab] = useState("templates");

  const tabs = [
    { id: "templates", label: "Email Templates" },
    { id: "triggers", label: "Triggers" },
    { id: "broadcast", label: "Challenge Broadcast" },
    { id: "logs", label: "Email Logs" },
    { id: "settings", label: "Settings" },
  ];

  // Sample email templates data
  const emailTemplates = [
    {
      id: 1,
      status: "Active",
      title: "Warm Outreach Power Guide",
      description:
        "Educational email about the power of warm outreach and how PinkWizard systematizes it better than traditional CRMs",
      templateKey: "introduce_warm_outreach_v1",
      subjectLine: "Tap into Your Warm Network - It's Your Secret Weapon",
    },
    {
      id: 2,
      status: "Active",
      title: "Warm Outreach Power Guide",
      description:
        "Educational email about the power of warm outreach and how PinkWizard systematizes it better than traditional CRMs",
      templateKey: "introduce_warm_outreach_v1",
      subjectLine: "Tap into Your Warm Network - It's Your Secret Weapon",
    },
    {
      id: 3,
      status: "Active",
      title: "Warm Outreach Power Guide",
      description:
        "Educational email about the power of warm outreach and how PinkWizard systematizes it better than traditional CRMs",
      templateKey: "introduce_warm_outreach_v1",
      subjectLine: "Tap into Your Warm Network - It's Your Secret Weapon",
    },
    {
      id: 4,
      status: "Active",
      title: "Warm Outreach Power Guide",
      description:
        "Educational email about the power of warm outreach and how PinkWizard systematizes it better than traditional CRMs",
      templateKey: "introduce_warm_outreach_v1",
      subjectLine: "Tap into Your Warm Network - It's Your Secret Weapon",
    },
    {
      id: 5,
      status: "Active",
      title: "Warm Outreach Power Guide",
      description:
        "Educational email about the power of warm outreach and how PinkWizard systematizes it better than traditional CRMs",
      templateKey: "introduce_warm_outreach_v1",
      subjectLine: "Tap into Your Warm Network - It's Your Secret Weapon",
    },
    {
      id: 6,
      status: "Active",
      title: "Warm Outreach Power Guide",
      description:
        "Educational email about the power of warm outreach and how PinkWizard systematizes it better than traditional CRMs",
      templateKey: "introduce_warm_outreach_v1",
      subjectLine: "Tap into Your Warm Network - It's Your Secret Weapon",
    },
  ];

  const handleRefresh = () => {
    console.log("Refreshing templates");
    // Add your refresh logic here
  };

  const handleNewTemplate = () => {
    console.log("Creating new template");
    // Add your create logic here
  };

  const handleEdit = (templateId) => {
    console.log("Editing template:", templateId);
    // Add your edit logic here
  };

  const handlePreview = (templateId) => {
    console.log("Previewing template:", templateId);
    // Add your preview logic here
  };

  const handleTest = (templateId) => {
    console.log("Testing template:", templateId);
    // Add your test logic here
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
          <span className="hidden sm:inline">Back To Dashboard</span>
          <span className="sm:hidden">Back</span>
        </NavLink>
      </div>

      {/* Header Section */}
      <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
              Email Management
            </h1>
            <p className="text-gray-500">
              Manage email templates and monitor delivery performance
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 bg-white border-2 border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm">Refresh Templates</span>
            </button>
            <button
              onClick={handleNewTemplate}
              className="flex items-center gap-2 px-4 py-2 bg-[#F5518D] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm">New Template</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
       <div className="mb-8 bg-white border-2 border-gray-200 rounded-2xl p-2">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs sm:text-base px-4 sm:px-6 py-3 rounded-xl font-medium transition-all duration-200 flex-1 whitespace-nowrap ${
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

      {/* Email Templates Content */}
      {activeTab === "templates" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {emailTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white border-2 border-gray-200 rounded-2xl p-5 hover:shadow-lg transition-all"
            >
              {/* Status Badge */}
              <div className="mb-4">
                <span className="inline-block bg-pink-50 text-pink-600 px-3 py-1 rounded-lg text-xs font-semibold border-2 border-pink-200">
                  {template.status}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-serif text-gray-800 mb-2">
                {template.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {template.description}
              </p>

              {/* Template Key */}
              <div className="bg-[#F5F5F5] border-2 border-[#E6E4F0] rounded-xl p-3 mb-4">
                <p className="text-xs text-gray-500 mb-1">Template Key</p>
                <p className="text-sm text-gray-800 font-mono break-all">
                  {template.templateKey}
                </p>
              </div>

              {/* Subject Line */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Subject Line</p>
                <div className="bg-[#FEECF2] border-2 border-[#E6E4F0] rounded-xl p-3">
                  <p className="text-sm text-pink-800 font-medium">
                    {template.subjectLine}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row  items-center gap-2">
                <button
                  onClick={() => handleEdit(template.id)}
                  className="flex-1 m-1 px-3 py-2 bg-white border-2 border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handlePreview(template.id)}
                  className="flex-1 m-1 px-3 py-2 bg-white border-2 border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Preview
                </button>
                <button
                  onClick={() => handleTest(template.id)}
                  className="flex-1 m-1 px-3 py-2 bg-white border-2 border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Test
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Triggers Tab Content */}
      {activeTab === "triggers" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Email Triggers
          </h2>
          <p className="text-gray-600 mb-6">
            Configure automated email triggers and conditions
          </p>
          <div className="text-gray-500">
            Email triggers configuration coming soon...
          </div>
        </div>
      )}

      {/* Challenge Broadcast Tab Content */}
      {activeTab === "broadcast" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Challenge Broadcast
          </h2>
          <p className="text-gray-600 mb-6">
            Send broadcast emails to challenge participants
          </p>
          <div className="text-gray-500">
            Challenge broadcast configuration coming soon...
          </div>
        </div>
      )}

      {/* Email Logs Tab Content */}
      {activeTab === "logs" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">Email Logs</h2>
          <p className="text-gray-600 mb-6">
            View email delivery history and performance metrics
          </p>
          <div className="text-gray-500">Email logs coming soon...</div>
        </div>
      )}

      {/* Settings Tab Content */}
      {activeTab === "settings" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Email Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure SMTP settings and email preferences
          </p>
          <div className="text-gray-500">Email settings coming soon...</div>
        </div>
      )}
    </div>
  );
};

export default EmailMarketing;

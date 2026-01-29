import React, { useState } from "react";
import {
  Settings,
  ChevronDown,
  ArrowRight,
  AlertTriangle,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const AiOutreach = () => {
  const [formData, setFormData] = useState({
    contactName: "",
    outreachType: "Cold Outreach",
    channel: "Email",
    targetSegment: "Cold Outreach",
    specificGoals: "",
    tone: "Professional",
    length: "Medium (100-200 words)",
    preferredCTA: "Let AI choose",
    psychologicalLevers: [],
  });

  const psychologicalOptions = [
    {
      id: "risk",
      label: "Risk reduction",
      description: "COI, compliance, professional standards",
    },
    {
      id: "ease",
      label: "Ease & convenience",
      description: "Turn-key service, simple coordination",
    },
    {
      id: "social",
      label: "Social currency",
      description: "Making them look good to clients",
    },
    {
      id: "scarcity",
      label: "Scarcity/urgency",
      description: "Limited dates, booking deadlines",
    },
    {
      id: "reciprocity",
      label: "Reciprocity",
      description: "Offering value upfront",
    },
    {
      id: "authority",
      label: "Authority/expertise",
      description: "Industry credentials, experience",
    },
    {
      id: "proof",
      label: "Social proof",
      description: "Client testimonials, referrals",
    },
  ];

  const handleCheckboxChange = (id) => {
    setFormData((prev) => ({
      ...prev,
      psychologicalLevers: prev.psychologicalLevers.includes(id)
        ? prev.psychologicalLevers.filter((item) => item !== id)
        : [...prev.psychologicalLevers, id],
    }));
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6  ">
        <NavLink
          className="py-2 px-4 flex w-fit  gap-2 items-center rounded-md text-gray-500 bg-white border-1 border-gray-300 font-medium  "
          to="/"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </NavLink>
      </div>

      <div className="flex justify-between items-start mb-6 bg-white p-4 rounded-lg border border-gray-200">
        <div>
          <h1 className="text-2xl  text-gray-700 mb-2">
            AI Outreach Generator
          </h1>
          <p className="text-gray-600">
            Generate personalized, high-converting outreach scripts powered by
            AI
          </p>
        </div>
        <div className="flex flex-col gap-2 ">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border-1 text-gray-400 rounded-lg hover:bg-[#F5518D] hover:text-white transition-colors">
            <Settings size={18} />
            Business Profile
          </button>
          <button className="mb-6 px-3 py-1 bg-pink-500 text-white text-xs rounded-full">
            Business Profile Required
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-700 font-medium">Form Completion</span>
          <span className="text-pink-500 font-medium">57%</span>
        </div>
        <div className="w-full bg-[#FFFAF0] border-1 border-[#E5DCCA] rounded-full h-2">
          <div
            className="bg-[#F5518D] h-2 rounded-full"
            style={{ width: "57%" }}
          ></div>
        </div>
      </div>

      {/* Outreach Configuration */}
      <div className="mb-6 bg-white bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div>
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Outreach Configuration
          </h2>
          <p className="text-gray-600 mb-6">
            Configure your outreach parameters for maximum impact
          </p>

          {/* Basic Settings */}
          <div className="bg-[#F5F5F5] rounded-lg p-6 mb-6">
            <h3 className="text-xl font-serif text-gray-800 mb-6">
              Basic Settings
            </h3>

            {/* Contact Name */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Contact Name
              </label>
              <input
                type="text"
                placeholder="Enter the contact's name for personalized messaging..."
                className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D]"
                value={formData.contactName}
                onChange={(e) =>
                  setFormData({ ...formData, contactName: e.target.value })
                }
              />
              <p className="text-sm text-gray-500 mt-2">
                This name will be used throughout your outreach for
                personalization
              </p>
            </div>

            {/* Outreach Type and Channel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Outreach Type
                </label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D] appearance-none focus:outline-none"
                    value={formData.outreachType}
                    onChange={(e) =>
                      setFormData({ ...formData, outreachType: e.target.value })
                    }
                  >
                    <option>Cold Outreach</option>
                    <option>Warm Outreach</option>
                    <option>Follow-up</option>
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Choose based on your relationship with the contact
                </p>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Channel
                </label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D] appearance-none focus:outline-none"
                    value={formData.channel}
                    onChange={(e) =>
                      setFormData({ ...formData, channel: e.target.value })
                    }
                  >
                    <option>Email</option>
                    <option>LinkedIn</option>
                    <option>Phone</option>
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Where you plan to send your outreach message
                </p>
              </div>
            </div>

            {/* Target Segment */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Target Segment
              </label>
              <div className="relative">
                <select
                  className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D] appearance-none focus:outline-none"
                  value={formData.targetSegment}
                  onChange={(e) =>
                    setFormData({ ...formData, targetSegment: e.target.value })
                  }
                >
                  <option>Cold Outreach</option>
                  <option>Existing Clients</option>
                  <option>Past Clients</option>
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
              </div>
            </div>

            {/* Specific Goals */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Specific Goals
              </label>
              <textarea
                placeholder="e.g., Book holiday parties, get referrals, schedule discovery calls..."
                className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D] h-24 resize-none"
                value={formData.specificGoals}
                onChange={(e) =>
                  setFormData({ ...formData, specificGoals: e.target.value })
                }
              />
              <p className="text-sm text-gray-500 mt-2">
                What specific outcomes do you want from this outreach?
              </p>
            </div>
          </div>

          {/* Style & Tone */}
          <div className="bg-[#F5F5F5] rounded-lg p-6 mb-6">
            <h3 className="text-xl font-serif text-gray-800 mb-6">
              Style & Tone
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Tone
                </label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D] appearance-none focus:outline-none"
                    value={formData.tone}
                    onChange={(e) =>
                      setFormData({ ...formData, tone: e.target.value })
                    }
                  >
                    <option>Professional</option>
                    <option>Casual</option>
                    <option>Friendly</option>
                    <option>Formal</option>
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Length
                </label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D] appearance-none focus:outline-none "
                    value={formData.length}
                    onChange={(e) =>
                      setFormData({ ...formData, length: e.target.value })
                    }
                  >
                    <option>Short (50-100 words)</option>
                    <option>Medium (100-200 words)</option>
                    <option>Long (200-300 words)</option>
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-[#F5F5F5] rounded-lg p-6 mb-6">
            <h3 className="text-xl font-serif text-gray-800 mb-6">
              Call to Action
            </h3>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Preferred CTA (Optional)
              </label>
              <div className="relative">
                <select
                  className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#F5518D] appearance-none focus:outline-none "
                  value={formData.preferredCTA}
                  onChange={(e) =>
                    setFormData({ ...formData, preferredCTA: e.target.value })
                  }
                >
                  <option>Let AI choose</option>
                  <option>Schedule a call</option>
                  <option>Reply to this email</option>
                  <option>Book a meeting</option>
                </select>
                <ChevronDown
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Choose a specific call to action or let the AI select the best
                one
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Psychology & Proof */}
      <div className="mb-6 bg-white bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h3 className="text-xl font-serif text-gray-800 mb-4">
          Psychology & Proof
        </h3>

        <div className="mb-6 bg-[#F5F5F5] p-4 rounded-lg">
          <h3 className="text-gray-700 font-medium mb-2">
            Psychological Levers
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Select the psychological triggers that resonate with your audience
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
            {psychologicalOptions.map((option) => (
              <label
                key={option.id}
                className="flex items-start gap-3 p-4 bg-white rounded-lg  cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={formData.psychologicalLevers.includes(option.id)}
                  onChange={() => handleCheckboxChange(option.id)}
                  className="mt-1 w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-pink-500"
                />
                <div>
                  <div className="text-gray-800 font-medium">
                    {option.label}
                  </div>
                  <div className="text-sm text-gray-500">
                    {option.description}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Advanced Options */}
        <div className="bg-[#F5F5F5] rounded-lg px-4 py-3 mb-4 py-6 ">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-serif text-gray-800">
              Advanced Options
            </h3>
            <button className="p-2 bg-gray-300 text-white rounded-lg hover:bg-gray-500 transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Generate Button */}
          <button className="w-full py-4 bg-[#F5518D] text-white rounded-lg font-medium text-lg cursor-pointer  mb-4">
            Generate AI Outreach
          </button>

          {/* Warning Message */}
          <div className="bg-pink-50 border-2 border-pink-300 rounded-lg p-4 flex items-center justify-center gap-3">
            <AlertTriangle className="text-pink-500" size={24} />
            <p className="text-pink-700 font-medium">
              Complete your business profile above to unlock AI generation
            </p>
          </div>
        </div>
      </div>
      {/* Generated Content Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
        <h2 className="text-2xl font-serif text-gray-800 mb-8">
          Generated Content
        </h2>

        <div className="flex flex-col items-center justify-center py-12">
          <Sparkles className="text-pink-500 mb-4" size={48} />
          <h3 className="text-xl font-medium text-gray-700 mb-2">
            Ready to Generate
          </h3>
          <p className="text-gray-500 text-center max-w-md">
            Configure your outreach parameters and click
            <br />
            "Generate AI Outreach" to get started.
          </p>
        </div>
      </div>

      {/* Token Usage Insights */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-serif text-gray-800">
            Token Usage Insights
          </h3>
          <ChevronDown
            className=" bg-gray-300 p-2 rounded-md text-gray-400"
            size={34}
          />
        </div>
      </div>
    </div>
  );
};

export default AiOutreach;

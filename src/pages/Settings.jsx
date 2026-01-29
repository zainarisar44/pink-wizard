import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowLeft, Upload, Trash2 } from "lucide-react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  // Profile form state
  const [displayName, setDisplayName] = useState("Zain Arisar");
  const [location, setLocation] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);

  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "business", label: "Business" },
    { id: "billing", label: "Billing" },
    { id: "integrations", label: "Data & Integrations" },
    { id: "followup", label: "Follow-Up Settings" },
    { id: "relationships", label: "Relationships" },
    { id: "categories", label: "Categories" },
  ];

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Uploading photo:", file);
      // Add your photo upload logic here
      setProfilePhoto(URL.createObjectURL(file));
    }
  };

  const handleSaveProfile = () => {
    console.log("Saving profile:", {
      displayName,
      location,
      profilePhoto,
    });
    // Add your save logic here
  };

  const handleRemoveDemoData = () => {
    const confirmed = window.confirm(
      "Are you sure you want to remove all demo data? This action cannot be undone.",
    );
    if (confirmed) {
      console.log("Removing demo data");
      // Add your remove demo data logic here
    }
  };

  // Get initials from display name
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <NavLink
          className="py-2 px-4 flex w-fit gap-2 items-center rounded-lg text-gray-600 bg-white border border-gray-300 font-medium hover:bg-gray-50 transition-colors"
          to="/"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Back To Dashboard</span>
          <span className="sm:hidden">Back</span>
        </NavLink>
      </div>

      {/* Header Section */}
      <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 mb-8">
        <div className="mb-6">
          <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
            Settings
          </h1>
          <p className="text-gray-500">
            Manage your profile, business information, and platform preferences
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 bg-white border-2 border-gray-200 rounded-2xl p-2">
          <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 sm:gap-3">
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

      {/* Profile Settings Content */}
      {activeTab === "profile" && (
        <div>
          {/* Profile Settings Form */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 sm:p-6 md:p-8 mb-8">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
                Profile Settings
              </h2>
              <p className="text-sm sm:text-base text-gray-500">
                Update your personal profile information and photo
              </p>
            </div>

            {/* Profile Photo */}
            <div className="mb-6">
              <label className="block text-gray-600 font-medium mb-3">
                Profile Photo
              </label>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Avatar */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xl sm:text-2xl font-serif text-gray-600">
                      {getInitials(displayName)}
                    </span>
                  )}
                </div>

                {/* Upload */}
                <div className="flex-1">
                  <label
                    htmlFor="photo-upload"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-100 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                  </label>

                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />

                  <p className="text-xs text-gray-500 mt-2">
                    Recommended: Square image, max 5MB (PNG, JPG, WebP)
                  </p>
                </div>
              </div>
            </div>

            {/* Display Name */}
            <div className="mb-6">
              <label className="block text-gray-700 font-medium mb-2">
                Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 bg-[#F5F5F5] border-2 border-[#F0F0F0] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="Enter your display name"
              />
            </div>

            {/* Location */}
            <div className="mb-8">
              <label className="block text-gray-700 font-medium mb-2">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-3 bg-[#F5F5F5] border-2 border-[#F0F0F0] rounded-xl text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
                placeholder="Enter your location (e.g., New York, NY)"
              />
            </div>

            {/* Save Button */}
            <button
              onClick={handleSaveProfile}
              className="w-full bg-[#F5518D] text-white py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg"
            >
              Save Profile
            </button>
          </div>

          {/* Data Cleanup Section */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 sm:p-6 md:p-8">
            <div className="mb-6">
              <h2 className="text-lg sm:text-xl font-serif text-gray-600 mb-2">
                Data Cleanup
              </h2>
              <p className="text-sm sm:text-base text-gray-500">
                Remove demo data and sample content from your account
              </p>
            </div>

            {/* Warning Box */}
           <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
  <div className="flex-1">
    <h3 className="text-base sm:text-lg text-amber-800 font-semibold mb-2">
      Remove Demo Data
    </h3>
    <p className="text-sm text-amber-700 leading-snug">
      This will permanently delete all demo contacts and their activities from
      your account. This action cannot be undone.
    </p>
  </div>

  <button
    onClick={handleRemoveDemoData}
    className="text-xs sm:text-base flex items-center gap-2 px-5 py-3 bg-red-400 text-white rounded-lg font-semibold whitespace-nowrap w-full sm:w-auto justify-center"
  >
    <Trash2 className="w-4 h-4" />
    <span>Remove Demo Data</span>
  </button>
</div>

          </div>
        </div>
      )}

      {/* Business Tab */}
      {activeTab === "business" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Business Information
          </h2>
          <p className="text-gray-600 mb-6">
            Configure your business details and company information
          </p>
          <div className="text-gray-500">Business settings coming soon...</div>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === "billing" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Billing & Subscription
          </h2>
          <p className="text-gray-600 mb-6">
            Manage your subscription and payment methods
          </p>
          <div className="text-gray-500">Billing settings coming soon...</div>
        </div>
      )}

      {/* Data & Integrations Tab */}
      {activeTab === "integrations" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Data & Integrations
          </h2>
          <p className="text-gray-600 mb-6">
            Connect third-party services and manage data imports
          </p>
          <div className="text-gray-500">
            Integration settings coming soon...
          </div>
        </div>
      )}

      {/* Follow-Up Settings Tab */}
      {activeTab === "followup" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Follow-Up Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Configure automatic follow-up reminders and notifications
          </p>
          <div className="text-gray-500">Follow-up settings coming soon...</div>
        </div>
      )}

      {/* Relationships Tab */}
      {activeTab === "relationships" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Relationship Settings
          </h2>
          <p className="text-gray-600 mb-6">
            Customize relationship types and tracking preferences
          </p>
          <div className="text-gray-500">
            Relationship settings coming soon...
          </div>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === "categories" && (
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Category Management
          </h2>
          <p className="text-gray-600 mb-6">
            Create and manage custom categories for organizing contacts
          </p>
          <div className="text-gray-500">Category settings coming soon...</div>
        </div>
      )}
    </div>
  );
};

export default Settings;

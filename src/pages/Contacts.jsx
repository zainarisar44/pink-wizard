import React, { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Download,
  Upload,
  Plus,
  Grid3x3,
  List,
  MoreVertical,
  MessageCircle,
  Clock,
  Sparkles,
  DollarSign,
} from "lucide-react";
import ProfileSetupBanner from "../common/ProfileSetupBanner";
import TrialBanner from "../common/TrialBanner";

const Contacts = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah@example-demo-data.com",
      company: "TechCorp Solutions",
      role: "Marketing Director",
      category: "Corporate Planner",
      categoryColor: "teal",
      tags: [
        { name: "Warm", color: "orange" },
        { name: "Lead", color: "gray" },
        { name: "Lead", color: "gray" },
        { name: "Cold", color: "gray" },
      ],
      touchpoints: 0,
    },
    {
      id: 2,
      name: "Emma Rodriguez",
      email: "emma@example-demo-data.com",
      company: "Creative Studio",
      role: "Event Coordinator",
      category: "Wedding Planner",
      categoryColor: "pink",
      tags: [
        { name: "Cold", color: "teal" },
        { name: "Lead", color: "gray" },
        { name: "Lead", color: "gray" },
        { name: "Cold", color: "gray" },
      ],
      touchpoints: 0,
    },
    {
      id: 3,
      name: "Sarah Johnson",
      email: "sarah@example-demo-data.com",
      company: "TechCorp Solutions",
      role: "Marketing Director",
      category: "Venue",
      categoryColor: "teal",
      tags: [
        { name: "Hot", color: "pink" },
        { name: "Past Client", color: "gray" },
        { name: "Past Client", color: "gray" },
        { name: "Past Client", color: "gray" },
      ],
      touchpoints: 0,
    },
  ]);

  const toggleSelectAll = () => {
    if (selectedContacts.length === contacts.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(contacts.map((c) => c.id));
    }
  };

  const toggleSelectContact = (id) => {
    if (selectedContacts.includes(id)) {
      setSelectedContacts(selectedContacts.filter((cId) => cId !== id));
    } else {
      setSelectedContacts([...selectedContacts, id]);
    }
  };

  const getTagColor = (color) => {
    const colors = {
      orange: "bg-orange-500 text-white",
      gray: "bg-gray-200 text-gray-700",
      teal: "bg-teal-600 text-white",
      pink: "bg-pink-600 text-white",
    };
    return colors[color] || "bg-gray-200 text-gray-700";
  };

  const getCategoryColor = (color) => {
    const colors = {
      teal: "bg-teal-700 text-white",
      pink: "bg-pink-600 text-white",
    };
    return colors[color] || "bg-gray-700 text-white";
  };

  // Filter contacts based on search query
  const filteredContacts = contacts.filter((contact) => {
    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    return (
      contact.name.toLowerCase().includes(query) ||
      contact.email.toLowerCase().includes(query) ||
      contact.company.toLowerCase().includes(query) ||
      contact.role.toLowerCase().includes(query) ||
      contact.category.toLowerCase().includes(query)
    );
  });

  const handleSearch = () => {
    // Search is already handled by the filter above
    // This function can be used for additional search actions if needed
    console.log("Searching for:", searchQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <TrialBanner />
      <ProfileSetupBanner />

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6 mt-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 hover:bg-gray-100 rounded p-1 transition-colors"
          >
            <Search className="text-gray-400 w-5 h-5" />
          </button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50">
          <SlidersHorizontal className="w-5 h-5" />
          <span>Filter</span>
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex sm:flex-row    justify-between mb-6  gap-4 ">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50">
            <Sparkles className="w-4 h-4" />
            <span className="font-medium">Ready</span>
          </button>
        </div>

        <div className="sm:flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
            <Download className="w-4 h-4" />
            <span>Import</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
            <Upload className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="flex items-center gap-2 sm:px-4 sm:py-2.5 px-2 py-1 bg-pink-600 text-white rounded-lg hover:bg-pink-700">
            <Plus className="w-4 h-4" />
            <span>Add Contact</span>
          </button>
        </div>
      </div>

      {/* View Controls */}
      <div className="flex flex-col sm:flex-row sm:gap-0 gap-2 items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedContacts.length === contacts.length}
              onChange={toggleSelectAll}
              className="w-4 h-4 rounded border-gray-300"
            />
            <span className="text-sm text-gray-700">Select All Shown</span>
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded ${viewMode === "grid" ? "bg-pink-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}
            >
              <Grid3x3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded ${viewMode === "list" ? "bg-pink-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {filteredContacts.length} Of {contacts.length} Contacts
          </span>
          <button className="px-4 py-2 border border-pink-600 text-pink-600 rounded-lg hover:bg-pink-50">
            Show Archived
          </button>
        </div>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-white"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`px-3 py-1 rounded text-xs font-medium ${getCategoryColor(contact.categoryColor)}`}
                >
                  {contact.category}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedContacts.includes(contact.id)}
                    onChange={() => toggleSelectContact(contact.id)}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {contact.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{contact.email}</p>
                <p className="text-base font-medium text-gray-900">
                  {contact.company}
                </p>
                <p className="text-sm text-gray-600">{contact.role}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {contact.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getTagColor(tag.color)}`}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              {/* Touchpoints */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700">
                  Touchpoints:
                </span>
                <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                  {contact.touchpoints}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-4 gap-2">
                <button className="flex items-center justify-center gap-1 px-3 py-2  border border-pink-300 text-pink-600 rounded-lg hover:bg-pink-50 text-sm">
                  <MessageCircle className="w-4 h-4 " />
                  <span>Log</span>
                </button>
                <button className="flex items-center justify-center gap-1 px-3 py-2 border border-pink-300 text-pink-600 rounded-lg hover:bg-pink-50 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>History</span>
                </button>
                <button className="flex items-center justify-center gap-1 px-3 py-2 border border-pink-300 text-pink-600 rounded-lg hover:bg-pink-50 text-sm">
                  <Sparkles className="w-4 h-4 " />
                  <span>AI</span>
                </button>
                <button className="flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <DollarSign className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">
              No contacts found matching "{searchQuery}"
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Try adjusting your search terms
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contacts;

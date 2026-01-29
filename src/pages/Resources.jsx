import { ArrowLeft, Search, Plus, Users, Edit2, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Resources = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter categories
  const filters = [
    "All",
    "Networking",
    "Content Marketing",
    "Outreach",
    "Warm Outreach",
    "Follow-Ups",
  ];

  // Featured guides data
  const featuredGuides = [
    {
      id: 1,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      bgColor: "bg-[#FEF4F7]",
      borderColor: "border-pink-300",
      iconBg: "bg-pink-200",
      iconColor: "text-pink-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
    {
      id: 2,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-300",
      iconBg: "bg-pink-200",
      iconColor: "text-pink-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
    {
      id: 3,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-300",
      iconBg: "bg-pink-200",
      iconColor: "text-pink-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
  ];

  // All guides data
  const allGuides = [
    {
      id: 1,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
    {
      id: 2,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
    {
      id: 3,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
    {
      id: 4,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
    {
      id: 5,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
    {
      id: 6,
      icon: Users,
      category: "Networking",
      title: "Mastering In-Person Networking: Building Lasting Relationships",
      description:
        "Transform networking events from awkward exchanges into meaningful relationship-building opportunities. Learn how to become a trusted...",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      categoryBg: "bg-[#FFDEF4]",
      categoryText: "text-pink-600",
      categoryBorder: "border-pink-400",
    },
  ];

  const handleEdit = (id) => {
    console.log("Edit guide:", id);
  };

  const handleDelete = (id) => {
    console.log("Delete guide:", id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <NavLink
            className="py-2 px-4 flex w-fit gap-2 items-center rounded-lg text-gray-600 bg-white border border-gray-300 font-medium hover:bg-gray-50 transition-colors"
            to="/"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back to Dashboard</span>
            <span className="sm:hidden">Back</span>
          </NavLink>
        </div>

        {/* Header Section */}
        <div className="mb-8 bg-white p-6 rounded-lg border-1 border-gray-200">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-normal text-gray-600 mb-2">
            Resource Center
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Master the art of outreach with our comprehensive guides
          </p>

          {/* Search and Filter Section */}
          <div className="mb-2 mt-6">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search guides and templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent text-gray-700"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-2 sm:px-4 py-3 rounded-lg  transition-all duration-200 whitespace-nowrap ${
                      activeFilter === filter
                        ? "bg-[#F5518D] text-white shadow-lg"
                        : "bg-white text-gray-600 border border-gray-300 hover:border-pink-300 hover:text-[#F5518D]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Featured Guides Section */}
        <div className="mb-12">
          <h2 className="text-xl sm:text-3xl font-serif font-normal text-gray-800 mb-6">
            Featured Guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGuides.map((guide) => {
              const IconComponent = guide.icon;
              return (
                <div
                  key={guide.id}
                  className={`${guide.bgColor} border-2 ${guide.borderColor} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group`}
                >
                  {/* Icon and Category */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${guide.iconBg} p-3 rounded-xl`}>
                      <IconComponent className={`w-6 h-6 ${guide.iconColor}`} />
                    </div>
                    <span
                      className={`${guide.categoryBg} ${guide.categoryText} px-3 py-1 rounded-lg text-sm font-medium border ${guide.categoryBorder}`}
                    >
                      {guide.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-normal text-gray-800 mb-3 group-hover:text-pink-600 transition-colors">
                    {guide.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {guide.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* All Guides Section */}
        <div>
          <div className="flex bg-white p-6 rounded-lg border-1 border-gray-200 flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <h2 className="text-xl sm:text-2xl font-serif font-normal text-gray-600">
              All Guides
            </h2>

            <div className="flex items-center gap-3">
              <span className="bg-green-100 text-green-700 px-2 sm:px-4 py-2 rounded-lg text-sm font-medium border border-green-300">
                {allGuides.length} Guides
              </span>
              <button className="flex items-center gap-1  sm:gap-2 bg-[#F5518D] text-white px-2 sm:px-6 py-2.5 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">Create Resources</span>
                <span className="sm:hidden">Create</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allGuides.map((guide) => {
              const IconComponent = guide.icon;
              return (
                <div
                  key={guide.id}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Icon and Actions */}
                    <div className="flex sm:flex items-center justify-between items-start">
                      <div className={`${guide.iconBg} p-3 rounded-xl`}>
                        <IconComponent
                          className={`w-6 h-6 ${guide.iconColor}`}
                        />
                      </div>

                      <div className="m-1 flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => handleEdit(guide.id)}
                          className="p-2 bg-gray-100 hover:bg-gray-200 rounded-sm transition-colors"
                          aria-label="Edit"
                        >
                          <Edit2 className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleDelete(guide.id)}
                          className="p-2 bg-[#FF5D47] hover:bg-red-200 rounded-sm transition-colors"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-white" />
                        </button>
                        <span
                          className={`${guide.categoryBg} ${guide.categoryText} px-3 py-0.5 rounded-sm text-sm font-medium border ${guide.categoryBorder}`}
                        >
                          {guide.category}
                        </span>
                      </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-normal text-gray-800 mb-3 group-hover:text-pink-600 transition-colors cursor-pointer">
                    {guide.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {guide.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;

import React, { useState } from "react";
import { Search, Users, ArrowRight } from "lucide-react";

const Help = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Help categories data
  const helpCategories = [
    {
      id: 1,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 2,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 3,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 4,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 5,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 6,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 7,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 8,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
    {
      id: 9,
      icon: Users,
      title: "Getting Started with Network Cultivation",
      description:
        "Learn how to set up your network map and start building intentional relationships.",
      articleCount: 3,
    },
  ];

  const handleViewArticles = (categoryId) => {
    console.log("Viewing articles for category:", categoryId);
    // Add your navigation logic here
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    // Add your search logic here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Help Center Badge */}
      <div className="flex justify-center pt-8 pb-6">
        <div className="inline-block bg-[#FFDEF4] border-2 border-[#DB3572] text-[#DB3572] px-6 py-2 rounded-md font-semibold">
          Help Center
        </div>
      </div>

      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 sm:p-8">
          {/* Title and Description */}
          <div className="text-center mb-6">
            <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-3">
              How can we help you cultivate your network?
            </h1>
            <p className="text-gray-500 text-base sm:text-lg">
              Resources, guides, and support for building relationships that
              compound.
            </p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-6xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by help..."
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-[#E6E4F0] rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Help Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {helpCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="bg-[#FEF4F7] border-2 border-[#F5518D] rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => handleViewArticles(category.id)}
              >
                {/* Icon and Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-[#FFD6F1] p-3 rounded-xl flex-shrink-0">
                    <Icon className="w-6 h-6 text-[pink-600]" />
                  </div>
                  <h3 className="text-lg font-serif text-gray-800 leading-snug">
                    {category.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>

                {/* Footer with Article Count and View Link */}
                <div className="flex items-center justify-between pt-3 border-t border-pink-100">
                  <span className="text-pink-600 text-sm font-semibold">
                    {category.articleCount} articles
                  </span>
                  <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors group-hover:gap-2 group-hover:text-pink-600">
                    <span className="text-sm font-medium">View articles</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Help;
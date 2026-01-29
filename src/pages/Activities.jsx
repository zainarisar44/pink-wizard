import React, { useState } from 'react';
import { Search, ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import ProfileSetupBanner from '../common/ProfileSetupBanner';
import TrialBanner from '../common/TrialBanner';
import { NavLink } from 'react-router-dom';

const Activities = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [activities, setActivities] = useState([]);

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const filteredActivities = activities.filter((activity) => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      activity.contact?.toLowerCase().includes(query) ||
      activity.type?.toLowerCase().includes(query) ||
      activity.description?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <TrialBanner />
      <ProfileSetupBanner />

      {/* Info Banner */}
      <div className="bg-[#DFEBEF] border-2 border-[#0891A8] rounded-lg p-4 sm:p-6 mb-6 mt-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="bg-[#0891A8] rounded-full p-2 flex-shrink-0 mt-1">
              <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">i</span>
              </div>
            </div>
            <div>
              <h3 className="text-[#065A67] font-semibold text-lg mb-1">
                Log touchpoints from the contact profile
              </h3>
              <p className="text-[#065A67] text-sm">
                To keep things simple and accurate, log activities directly on the contact from the Contacts tab. The Activities tab is a read-only stream and analytics view.
              </p>
            </div>
          </div>
          <NavLink to="/contacts" className="bg-[#078D92] text-white px-6 py-2.5 rounded-lg hover:bg-[#065A67] transition-colors whitespace-nowrap flex-shrink-0 w-full lg:w-auto justify-center flex items-center">
            Go To Contacts
          </NavLink>
        </div>
      </div>

      {/* Activities Analytics Header */}
      <div className="bg-[#D1F2F6] border-2 border-[#0891A8] rounded-lg p-4 sm:p-6 mb-6 flex items-center justify-between">
        <h2 className="text-[#065A67] text-xl sm:text-2xl font-semibold">Activities Analytics</h2>
        <button className="bg-[#0891A8] text-white p-3 rounded-lg hover:bg-[#065A67] transition-colors flex-shrink-0">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* All Activities Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
        <h3 className="text-gray-700 text-xl sm:text-2xl font-semibold mb-6">
          All Activities (0 total)
        </h3>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search contacts or activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0891A8]"
            />
          </div>
          <button className="bg-white border border-gray-300 p-2.5 rounded-lg hover:bg-gray-50 transition-colors flex-shrink-0 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Filter Button */}
        <div className="mb-8">
          <button className="bg-[#F5518D] text-white px-6 py-2.5 rounded-lg hover:bg-[#E03E7A] transition-colors font-medium">
            All Types
          </button>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-16 sm:py-24">
          <div className="bg-gray-100 rounded-full p-6 sm:p-8 mb-6">
            <MessageCircle className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400" />
          </div>
          <p className="text-gray-500 text-base sm:text-lg font-medium">
            No touchpoints recorded yet
          </p>
        </div>
      </div>
    </div>
  );
};

export default Activities;
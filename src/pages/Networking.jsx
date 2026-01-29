import React from "react";
import ProfileSetupBanner from "../common/ProfileSetupBanner";
import TrialBanner from "../common/TrialBanner";
import { Users, ArrowRight } from "lucide-react";

const Networking = () => {
  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <TrialBanner />
      <ProfileSetupBanner />

      <div className="bg-[#D1F2F6] border-2 border-[#0891A8] rounded-lg p-4 sm:p-6 mb-6 flex items-center justify-between">
        <h2 className="text-[#065A67] text-xl sm:text-2xl font-semibold">
          Networking Analytics
        </h2>
        <button className="bg-[#0891A8] text-white p-3 rounded-lg hover:bg-[#065A67] transition-colors flex-shrink-0">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-gray-700 text-xl sm:text-2xl font-semibold mb-2">
              Networking Events
            </h3>
            <p className="text-gray-500">
              Track your networking activities and follow-ups
            </p>
          </div>

          <div className="mb-8">
            <button className="bg-[#F5518D] text-white px-6 py-2.5 rounded-lg hover:bg-[#E03E7A] transition-colors font-medium">
              Add Events
            </button>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-16 sm:py-24">
          <div className="bg-gray-100 rounded-full p-6 sm:p-8 mb-6">
            <Users className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400" />
          </div>
          <p className="text-gray-500 text-base sm:text-lg font-medium">
            No networking events yet
          </p>
          <p className="text-gray-400 text-sm sm:text-base mt-2">
            Start tracking your networking activities to build stronger
            professional relationships
          </p>
          <div className="mb-8 mt-4">
            <button className="bg-[#F5518D] text-white px-6 py-2.5 rounded-lg hover:bg-[#E03E7A] transition-colors font-medium">
              Add your first Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Networking;

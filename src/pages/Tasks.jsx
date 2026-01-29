import React from "react";
import ProfileSetupBanner from "../common/ProfileSetupBanner";
import TrialBanner from "../common/TrialBanner";
import {  FileCheck } from "lucide-react";

const Tasks = () => {
  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <TrialBanner />
      <ProfileSetupBanner />
      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div>
          <h3 className="text-gray-700 text-xl sm:text-2xl font-semibold mb-2">
            Personal Tasks
          </h3>
          <p className="text-gray-500">
            Create and manage your own custom tasks
          </p>
        </div>

        <div className="mb-8">
          <button className="bg-[#F5518D] text-white px-6 py-2.5 rounded-lg hover:bg-[#E03E7A] transition-colors font-medium">
            Add Tasks
          </button>
        </div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-16 sm:py-24">
          <div className="bg-gray-100 rounded-full p-6 sm:p-8 mb-6">
            <FileCheck className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400" />
          </div>
          <p className="text-gray-500 text-base sm:text-lg font-medium">
            No Personal Tasks
          </p>
          <p className="text-gray-400 text-sm sm:text-base mt-2">
            Create your first personal task to get started
          </p>
        </div>
      </div>
    </div>
  );
};

export default Tasks;

import { useState } from "react";
import { Settings, ArrowRight, X } from "lucide-react";

const ProfileSetupBanner = () => {
  const [showProfileBanner, setShowProfileBanner] = useState(true);

  return (
    <>
      {showProfileBanner && (
        <div className="bg-[#FAE6EE] border-2 border-[#F5518D] rounded-xl p-4 sm:p-5 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

            {/* Left Content */}
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F5518D] rounded-lg flex items-center justify-center flex-shrink-0">
                <Settings className="w-6 h-6 text-white" />
              </div>

              <div>
                <h3 className="text-gray-800 font-semibold text-base sm:text-lg">
                  Let's set up your business profile first
                </h3>
                <p className="text-gray-600 text-sm mt-0.5">
                  Help the AI understand your business so it can craft perfect spells for you
                </p>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
              <button className="w-full sm:w-auto flex justify-center items-center gap-2 px-5 py-2.5 bg-[#F5518D] text-white rounded-lg hover:shadow-lg transition-all font-medium text-sm sm:text-base">
                Set Up Profile
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowProfileBanner(false)}
                className="self-center sm:self-auto p-2 hover:bg-pink-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileSetupBanner;

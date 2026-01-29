import { useState } from "react";
import { Info, Clock, CreditCard, X } from "lucide-react";

const TrialBanner = () => {
  const [showTrialBanner, setShowTrialBanner] = useState(true);

  return (
    <>
      {showTrialBanner && (
        <div className="bg-[#FFFBEB] border-2 border-[#ED9300] rounded-xl p-4 sm:p-5 mb-6 ">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

            {/* Left Content */}
            <div className="flex items-start gap-3">
              <Info className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <p className="text-gray-800 font-medium text-sm sm:text-base">
                  You're in read-only mode. Start your free trial or subscribe
                  to access all features.
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Get 14 days free, then $9/month for unlimited access to
                  PinkWizard Pro.
                </p>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
              <button className="w-full sm:w-auto flex justify-center items-center gap-2 px-4 py-2 border-2 border-yellow-600 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors font-medium text-sm">
                <Clock className="w-4 h-4" />
                Start Free Trial
              </button>

              <button className="w-full sm:w-auto flex justify-center items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors font-medium text-sm">
                <CreditCard className="w-4 h-4" />
                Subscribe $9/Mo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TrialBanner;

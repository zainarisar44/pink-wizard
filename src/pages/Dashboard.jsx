import {
  TrendingUp,
  CalendarCheck,
  UserPlus,
  DollarSign,
  Award,
  Clock,
  Search,
  Calendar,
  MessageCircle,
  Lock,
  Users,
} from "lucide-react";
import TrialBanner from "../common/TrialBanner";
import ProfileSetupBanner from "../common/ProfileSetupBanner";

const Dashboard = () => {
  return (
    <>
      <div className="p-6 max-w-7xl mx-auto">
        {/* Trial Banner */}
        <TrialBanner />

        {/* Profile Setup Banner */}
        <ProfileSetupBanner />

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Points Summary Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-normal text-gray-800">
                  Points Summary
                </h2>
                <button className="text-gray-600 border-1 border-gray-300 px-4 py-2 rounded-lg hover:text-pink-600 font-medium">
                  Details
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="border-1 border-[#ED9300] rounded-xl p-2 pb-4 bg-[#FFFBEB]">
                  <div className="flex items-center gap-3 mb-3 bg-[#ED9300] p-2 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-yellow-600 bg-white p-2 rounded-lg" />
                    <h3 className="font-semibold text-white">Points</h3>
                  </div>
                  <p className="text-4xl font-bold text-gray-900 text-center">
                    0
                  </p>
                </div>

                <div className="border-1 border-teal-500 rounded-xl p-2 pb-4 bg-[#DFEBEF]">
                  <div className="flex items-center gap-3 mb-3 bg-[#60A1A3] p-2 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-teal-600 bg-white p-2 rounded-lg " />
                    <h3 className="font-semibold text-white">Activities</h3>
                  </div>
                  <p className="text-4xl font-bold text-gray-900 text-center">
                    0
                  </p>
                </div>

                <div className="border-1 border-cyan-600 rounded-xl p-2 pb-4 bg-[#AEDEE5]">
                  <div className="flex items-center gap-3 mb-3 bg-[#065A67] p-2 rounded-lg">
                    <CalendarCheck className="w-8 h-8 text-cyan-700 bg-white p-2 rounded-lg" />
                    <h3 className="font-semibold text-white">Activities</h3>
                  </div>
                  <p className="text-4xl font-bold text-gray-900 text-center">
                    0
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-3">
                  Performance Bonuses
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-gray-400">•</span>
                    <span>
                      Weekly outreach bonus: 100 pts (500+ outreach points)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-400">•</span>
                    <span>
                      Weekly wins bonus: 150 pts (5+ wins: responses, meetings,
                      deals)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-400">•</span>
                    <span>Streak bonuses: 50-100 pts (7-30 day streaks)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pipeline Health Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 pb-8 h-full">
              <h2 className="text-2xl font-normal text-gray-800 mb-6">
                Pipeline Health
              </h2>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-b from-[#49797A] to-[#60A1A3] rounded-lg">
                  <span className="text-white font-normal">Cold Leads</span>
                  <span className="text-white font-medium text-lg">1</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-b from-[#CC7F00] to-[#ED9300] rounded-lg">
                  <span className="text-white font-normal">Warm Leads</span>
                  <span className="text-white font-medium text-lg">1</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-b from-[#CC4375] to-[#FF2C84] rounded-lg">
                  <span className="text-white font-normal">Hot Leads</span>
                  <span className="text-white font-medium text-lg">1</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Outreach Command Center */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="text-center mb-8">
            <h2 className="text-xl font-normal text-gray-800 mb-2">
              Your Outreach Command Center
            </h2>
            <p className="text-gray-600">
              Transform connections into opportunities with magical precision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border-2 border-teal-500 rounded-xl p-6 bg-[#DFEBEF]">
              <div className="w-14 h-14 bg-teal-700 rounded-lg flex items-center justify-center mb-4">
                <UserPlus className="w-7 h-7 text-white" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">3</p>
              <h3 className="text-lg font-normal text-gray-700">
                Total Network
              </h3>
            </div>

            <div className="border-2 border-pink-300 rounded-xl p-6 bg-[#FAE6EE]">
              <div className="w-14 h-14 bg-pink-500 rounded-lg flex items-center justify-center mb-4">
                <CalendarCheck className="w-7 h-7 text-white" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">1</p>
              <h3 className="text-lg font-normal text-gray-700">Bookings</h3>
            </div>

            <div className="border-2 border-cyan-600 rounded-xl p-6 bg-[#AEDEE5] md:col-span-2 lg:col-span-1 lg:row-span-2">
              <div className="w-14 h-14 bg-teal-700 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="w-7 h-7 text-white" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">$0</p>
              <h3 className="text-lg font-normal text-gray-700">
                Total Revenue
              </h3>
            </div>

            <div className="border-2 border-lime-300 rounded-xl p-6 bg-[#F2F7D4]">
              <div className="w-14 h-14 bg-lime-600 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">66.7%</p>
              <h3 className="text-lg font-normal text-gray-700">Conversion</h3>
            </div>

            <div className="border-2 border-pink-300 rounded-xl p-6 bg-[#FFE8F0]">
              <div className="w-14 h-14 bg-pink-600 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">0.0%</p>
              <h3 className="text-lg font-normal text-gray-700">
                Response Rate
              </h3>
            </div>
          </div>
        </div>

        {/* Quick Actions and Today's Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-normal text-gray-800 mb-6">
              Quick Actions
            </h2>

            <div className="space-y-3">
              <button className="w-full bg-[#F5518D]  text-white py-3 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate AI Outreach
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button className="border-2 border-[#F5518D] text-[#F5518D] py-3 rounded-lg hover:bg-pink-50 transition-colors font-medium">
                  Resource Center
                </button>
                <button className="border-2 border-[#F5518D] text-[#F5518D] py-3 rounded-lg hover:bg-pink-50 transition-colors font-medium">
                  Add Contact
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="border-2 border-[#F5518D] text-[#F5518D] py-3 rounded-lg hover:bg-pink-50 transition-colors font-medium">
                  View Tasks
                </button>
                <button className="border-2 border-[#F5518D] text-[#F5518D] py-3 rounded-lg hover:bg-pink-50 transition-colors font-medium">
                  Ready Leads
                </button>
              </div>
            </div>
          </div>

          {/* Today's Progress */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-normal text-gray-800 mb-6">
              Today's Progress
            </h2>

            <div className="grid grid-cols-3 gap-4">
              <div className="border-2 border-teal-600 rounded-xl overflow-hidden">
                <div className="bg-teal-700 text-white text-center py-2 px-2">
                  <p className="font-medium text-sm">Activities Today</p>
                </div>
                <div className="bg-teal-50 py-6">
                  <p className="text-4xl font-bold text-gray-900 text-center">
                    0
                  </p>
                </div>
              </div>

              <div className="border-2 border-yellow-500 rounded-xl overflow-hidden">
                <div className="bg-[#ED9300] text-white text-center py-2 px-2">
                  <p className="font-medium text-sm">Activities Today</p>
                </div>
                <div className="bg-[#FFFBEB] py-6">
                  <p className="text-4xl font-bold text-gray-900 text-center">
                    0
                  </p>
                </div>
              </div>

              <div className="border-2 border-lime-600 rounded-xl overflow-hidden">
                <div className="bg-lime-600 text-white text-center py-2 px-2">
                  <p className="font-medium text-sm">Response Rate</p>
                </div>
                <div className="bg-lime-50 py-6">
                  <p className="text-4xl font-bold text-gray-900 text-center">
                    67%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Badge Notification Fix */}
        <div className="bg-[#FFFBEB] border-2 border-yellow-400 rounded-xl p-6 my-6">
          <h2 className="text-2xl font-normal text-gray-800 mb-3">
            Badge Notification Fix
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            If you recently earned badges but didn't receive notifications,
            click below to trigger them.
          </p>

          <button className="w-full bg-[#ED9300] text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors font-medium mb-4">
            Trigger Missed Badge Notifications
          </button>

          <p className="text-gray-600 text-sm text-center">
            This will send notifications for badges earned in the last 24 hours.
          </p>
        </div>

        {/* Your Badges */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-normal text-gray-800">Your Badges</h2>
            <button className="text-gray-600 border border-gray-300 px-4 py-2 rounded-lg hover:text-pink-600 transition-colors font-medium">
              Refresh
            </button>
          </div>

          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Award className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              No badges yet
            </h3>
            <p className="text-gray-600 text-sm text-center">
              Add contacts and start reaching out to earn your first achievement
              badge
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6 mx-2">
          <h2 className="text-2xl font-normal text-gray-800 mb-6">
            Recent Activity
          </h2>

          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-10 h-10 text-gray-300" />
            </div>
            <p className="text-gray-600 text-sm text-center">
              Start reaching out to see your activity here
            </p>
          </div>
        </div>
      </div>

      {/* Challenge Feature and All Activities Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 mb-6">
        {/* Challenge Feature */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <Lock className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-normal text-gray-800 mb-3">
              Challenge Feature
            </h2>
            <p className="text-gray-600 text-sm text-center mb-4">
              This feature is exclusive to 75 Hard Mobile Bar Challenge
              participants.
            </p>
            <p className="text-gray-600 text-sm text-center">
              Join the challenge to unlock this feature and compete with other
              mobile bar professionals!
            </p>
          </div>
        </div>

        {/* All Activities */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl font-normal text-gray-800 mb-4">
            All Activities (0 total)
          </h2>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts or activities..."
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded">
              <Calendar className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <button className="bg-[#F5518D] text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition-colors font-medium mb-6">
            All Types
          </button>

          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <MessageCircle className="w-8 h-8 text-gray-300" />
            </div>
            <p className="text-gray-600 text-sm">No touchpoints recorded yet</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 mx-6">
        <div className="flex items-center justify-between mb-2 sm:flex-row sm:items-center sm:justify flex-col gap-4"> 
          <div>
            <h2 className="text-2xl font-normal text-gray-800">
              Networking Events
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Track your networking activities and follow-ups
            </p>
          </div>
          <button className="bg-[#F5518D] text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-medium">
            Add Event
          </button>
        </div>

        <div className="flex flex-col items-center justify-center py-12 ">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <Users className="w-10 h-10 text-gray-300" />
          </div>
          <h3 className="text-xl font-normal text-gray-800 mb-3">
            No networking events yet
          </h3>
          <p className="text-gray-600 text-sm text-center mb-6 max-w-md">
            Start tracking your networking activities to build stronger
            professional relationships
          </p>
          <button className="bg-[#F5518D]  text-white px-8 py-3 rounded-lg hover:shadow-lg transition-all font-medium">
            Add Your First Event
          </button>
        </div>
      </div>
    </>
  );
};

export default Dashboard;

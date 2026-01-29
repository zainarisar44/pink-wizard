import React from "react";
import {
  Users,
  ContactRound,
  Activity,
  Award,
  TrendingUp,
  Gamepad2,
  FileText,
  Calendar,
  Settings,
  Mail,
} from "lucide-react";

const AdminDashboard = () => {
  // Stats data
  const stats = [
    {
      label: "Total Users",
      value: "48",
      bgColor: "bg-[#FAE6EE]",
      borderColor: "border-[#F5518D]",
    },
    {
      label: "Total Contacts",
      value: "4507",
      bgColor: "bg-[#FAE6EE]",
      borderColor: "border-[#F5518D]",
    },
    {
      label: "Activities Logged",
      value: "1375",
      bgColor: "bg-[#FAE6EE]",
      borderColor: "border-[#F5518D]",
    },
    {
      label: "Points Awarded",
      value: "1375",
      bgColor: "bg-[#FAE6EE]",
      borderColor: "border-[#F5518D]",
    },
  ];

  // Quick actions data
  const quickActions = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Manage Users",
      description: "Add, edit, or remove user accounts",
      bgColor: "bg-[#FFFBEB]",
      borderColor: "border-[#ED9300]",
      iconBg: "bg-[#ED9300]",
      textColor: "text-[#B26F00]",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "View Analytics",
      description: "Detailed platform analytics",
      bgColor: "bg-[#FAE6EE]",
      borderColor: "border-[#F5518D]",
      iconBg: "bg-[#F5518D]",
      textColor: "text-[#994360]",
    },
    {
      icon: <Gamepad2 className="w-6 h-6" />,
      title: "Gamification",
      description: "Manage badges and rewards",
      bgColor: "bg-[#DFEBEF]",
      borderColor: "border-[#078D92]",
      iconBg: "bg-[#078D92]",
      textColor: "text-[#076F80]",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Content Pages",
      description: "Edit website content",
      bgColor: "bg-[#C5E1E5]",
      borderColor: "border-[#065A67]",
      iconBg: "bg-[#005A70]",
      textColor: "text-[#004252]",
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Challenge Settings",
      description: "Configure active challenges",
      bgColor: "bg-[#055A6829]",
      borderColor: "border-[#055A68]",
      iconBg: "bg-[#004652]",
      textColor: "text-[#004652]",
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "System Settings",
      description: "Platform configuration",
      bgColor: "bg-[#EDFFF3]",
      borderColor: "border-[#9DB800]",
      iconBg: "bg-[#9DB800]",
      textColor: "text-[#718500]",
    },
  ];

  // System health data
  const systemHealth = [
    { name: "Database", status: "Operational" },
    { name: "Authentication", status: "Operational" },
    { name: "Email System", status: "Operational" },
    { name: "Storage", status: "Operational" },
  ];

  // Platform activity data
  const platformActivity = [
    { label: "New user registrations", value: "49" },
    { label: "Activities logged", value: "139" },
    { label: "Points awarded", value: "788" },
    { label: "Emails sent", value: "30" },
  ];

  // Administrative notes data
  const adminNotes = [
    {
      title: "Review user feedback from this week",
      due: "Due: End of week",
    },
    {
      title: "Update challenge prizes for next month",
      due: "Due: Next week",
    },
    {
      title: "Review and approve new content submissions",
      due: "Pending review",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-1 border-gray-200 rounded-2xl p-6 mb-6">
        <div className="mb-4">
          <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Overview of your platform's key metrics and quick access to
            management tools
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`${stat.bgColor} ${stat.borderColor} border-1 rounded-2xl p-6 text-center transition-all hover:shadow-md`}
            >
              <div className="text-xl sm:text-3xl font-serif text-[#994360] mb-2">
                {stat.value}
              </div>
              <div className="text-[#994360] text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-6 bg-white border-1 border-gray-200 rounded-2xl  p-6">
        <h2 className="text-2xl font-serif text-gray-600 mb-2">
          Quick Actions
        </h2>
        <p className="text-gray-600 mb-6">
          Common administrative tasks and management functions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className={`${action.bgColor} ${action.borderColor} border-2 rounded-2xl p-5 sm:flex flex-col items-start gap-4 text-left transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] `}
            >
              <div
                className={`${action.iconBg} text-white p-3 rounded-xl flex-shrink-0`}
              >
                {action.icon}
              </div>
              <div>
                <h3
                  className={`${action.textColor} font-semibold text-lg mb-1`}
                >
                  {action.title}
                </h3>
                <p className="text-gray-600 text-sm">{action.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* System Health */}
      <div className="mb-6 bg-white border-1 border-gray-200 rounded-2xl p-6">
        <h2 className="text-2xl font-serif text-gray-800 mb-2">
          System Health
        </h2>
        <p className="text-gray-600 mb-6">
          Current status of key system components
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {systemHealth.map((system, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-lg p-5 sm:flex flex-wrap items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 font-medium">{system.name}</span>
              </div>
              <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-md text-xs font-medium border border-pink-300">
                {system.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section: Platform Activity & Administrative Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Activity */}
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Platform Activity
          </h2>
          <p className="text-gray-600 mb-6">Last 7 days summary</p>

          <div className="space-y-4">
            {platformActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-gray-700">{activity.label}</span>
                <span className="bg-pink-100 text-pink-600 px-4 py-2 rounded-lg font-semibold border border-pink-300">
                  {activity.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Administrative Notes */}
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Administrative Notes
          </h2>
          <p className="text-gray-600 mb-6">Quick reminders and tasks</p>

          <div className="space-y-4">
            {adminNotes.map((note, index) => (
              <div
                key={index}
                className="bg-pink-50 border-2 border-pink-200 rounded-xl p-4"
              >
                <h3 className="text-pink-800 font-semibold mb-1">
                  {note.title}
                </h3>
                <p className="text-pink-600 text-sm">{note.due}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

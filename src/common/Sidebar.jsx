import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  CheckSquare,
  Cloud,
  UsersRound,
  Megaphone,
  BarChart3,
  Folder,
  Gamepad2,
  UserCog,
  Calendar,
  Mail,
  PieChart,
  FileText,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Star,
  ListChecks,
  Award,
  Target,
  FileEdit,
  UserCheck,
  NotebookPen,
} from "lucide-react";
import brandLogo from "../assets/brandLogo.png";
import { NavLink, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isAdminCollapsed, setIsAdminCollapsed] = useState(false);
  const [showAdminSidebar, setShowAdminSidebar] = useState(false);
  const location = useLocation();

  // Check if we're on an admin route
  const isAdminRoute = location.pathname.startsWith("/admin");

  // Show admin sidebar when navigating to admin routes
  useEffect(() => {
    if (isAdminRoute) {
      setShowAdminSidebar(true);
    }
  }, [isAdminRoute]);

  // Toggle admin sidebar and collapse it when hiding
  const handleAdminSidebarToggle = () => {
    setShowAdminSidebar(false);
    setIsAdminCollapsed(false);
  };

  const menuItems = [
    {
      section: "DASHBOARD",
      items: [
        { icon: LayoutDashboard, label: "Dashboard", path: "/" },
        { icon: Users, label: "Contacts", path: "/contacts" },
        { icon: TrendingUp, label: "Activities", path: "/activities" },
        { icon: CheckSquare, label: "Tasks", path: "/tasks" },
        { icon: Cloud, label: "Networking", path: "/networking" },
        { icon: UsersRound, label: "Community", path: "/community" },
      ],
    },
    {
      section: "TOOLS",
      items: [
        { icon: Megaphone, label: "AI Outreach", path: "/ai-outreach" },
        { icon: BarChart3, label: "Leaderboard", path: "/leaderboard" },
        { icon: Folder, label: "Resources", path: "/resources" },
      ],
    },
    {
      section: "ADMIN",
      items: [
        {
          icon: LayoutDashboard,
          label: "Dashboard",
          path: "/admin/dashboard",
          isAdminToggle: true,
        },
        { icon: Gamepad2, label: "Gamification", path: "/admin/gamification" },
        { icon: UserCog, label: "Users", path: "/admin/users" },
        { icon: ListChecks, label: "Waitlist", path: "/admin/waitlist" },
        { icon: Calendar, label: "Challenges", path: "/admin/challenges" },
        {
          icon: Mail,
          label: "Email Marketing",
          path: "/admin/email-marketing",
        },
        { icon: PieChart, label: "Analytics", path: "/admin/analytics" },
        { icon: NotebookPen, label: "Content", path: "/admin/content" },
        { icon: Settings, label: "Settings", path: "/admin/settings" },
        {
          icon: UserCheck,
          label: "Relationships",
          path: "/admin/relationships",
        },
        {
          icon: FileEdit,
          label: "Challenge Audit",
          path: "/admin/challenge-audit",
        },
      ],
    },
    {
      section: "ACCOUNT",
      items: [
        { icon: Settings, label: "Settings", path: "/settings" },
        { icon: HelpCircle, label: "Help", path: "/help" },
      ],
    },
  ];

  // Admin submenu items (same as admin section in main sidebar)
  const adminMenuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: Gamepad2, label: "Gamification", path: "/admin/gamification" },
    { icon: UserCog, label: "Users", path: "/admin/users" },
    { icon: ListChecks, label: "Waitlist", path: "/admin/waitlist" },
    { icon: Calendar, label: "Challenges", path: "/admin/challenges" },
    { icon: Mail, label: "Email Marketing", path: "/admin/email-marketing" },
    { icon: PieChart, label: "Analytics", path: "/admin/analytics" },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
    { icon: UserCheck, label: "Relationships", path: "/admin/relationships" },
    {
      icon: FileEdit,
      label: "Challenge Audit",
      path: "/admin/challenge-audit",
    },
  ];

  return (
    <div className="flex h-screen">
      {/* Main Sidebar */}
      <div
        className={`bg-white shadow-lg transition-all duration-300 flex flex-col ${
          isCollapsed ? "w-20" : "w-72"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <Star className="w-8 h-8 fill-[#F5518D] text-[#F5518D]" />
            {!isCollapsed && (
              <div className="flex">
                <img className="w-50" src={brandLogo} alt="Logo" />
              </div>
            )}
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 no-scrollbar overflow-y-auto py-4">
          {menuItems.map((section, idx) => (
            <div key={idx} className="mb-6">
              {!isCollapsed && (
                <h3 className="px-4 mb-2 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                  {section.section}
                </h3>
              )}
              <nav className="space-y-1 px-2">
                {section.items.map((item, itemIdx) => {
                  const Icon = item.icon;

                  // Special handling for Admin Dashboard to toggle sidebar
                  if (item.isAdminToggle) {
                    return (
                      <NavLink
                        key={itemIdx}
                        to={item.path}
                        onClick={() => setShowAdminSidebar(true)}
                        className={({ isActive }) =>
                          `w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all
             ${
               isActive
                 ? "bg-[#F5518D] text-white shadow-md"
                 : "text-gray-500 hover:bg-gray-100"
             }
             ${isCollapsed ? "justify-center" : ""}`
                        }
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        {!isCollapsed && (
                          <span className="font-medium">{item.label}</span>
                        )}
                      </NavLink>
                    );
                  }

                  return (
                    <NavLink
                      key={itemIdx}
                      to={item.path}
                      className={({ isActive }) =>
                        `w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all
             ${
               isActive
                 ? "bg-[#F5518D] text-white shadow-md"
                 : "text-gray-500 hover:bg-gray-100"
             }
             ${isCollapsed ? "justify-center" : ""}`
                      }
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {!isCollapsed && (
                        <span className="font-medium">{item.label}</span>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        {/* User Profile */}
        <div className="p-3">
          <div
            className={`flex items-center gap-3 p-3 bg-[#F5518D] rounded-lg ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 bg-pink-200 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-pink-600" />
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">
                  John Doe
                </p>
                <p className="text-pink-100 text-xs truncate">User</p>
              </div>
            )}
            {!isCollapsed && (
              <button className="text-white hover:bg-pink-600 p-1 rounded transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Admin Nested Sidebar - Shows/hides based on showAdminSidebar state */}
      {isAdminRoute && showAdminSidebar && (
        <div
          className={`bg-white border-r border-gray-200 shadow-sm flex flex-col transition-all duration-300 ${
            isAdminCollapsed ? "w-20" : "w-64"
          }`}
        >
          {/* Admin Panel Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            {!isAdminCollapsed && (
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-800">Admin Panel</h2>
              </div>
            )}
            <button
              onClick={handleAdminSidebarToggle}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close Admin Panel"
            >
              {isAdminCollapsed ? (
                <ChevronRight className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronLeft className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>

          {/* Admin Menu Items */}
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-1 px-3">
              {adminMenuItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <NavLink
                    key={idx}
                    to={item.path}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                      isActive
                        ? "bg-[#F5518D] text-white shadow-md"
                        : "text-gray-500 hover:bg-gray-50 hover:shadow-sm"
                    } ${isAdminCollapsed ? "justify-center" : ""}`}
                    title={isAdminCollapsed ? item.label : ""}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!isAdminCollapsed && (
                      <span className="font-medium text-sm">{item.label}</span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Toggle Collapse Button at Bottom */}
          <div className="p-3 border-t border-gray-200">
            <NavLink
              to="/"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50 hover:shadow-sm transition-all"
              title="Back to Dashboard"
            >
              <ChevronLeft className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium text-sm">Back to App</span>
            </NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;

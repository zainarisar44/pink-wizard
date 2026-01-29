import "./App.css";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./common/Sidebar";
import Navbar from "./layout/Navbar";
import Dashboard from "./pages/Dashboard";
import Contacts from "./pages/Contacts";
import Activities from "./pages/Activities";
import Tasks from "./pages/Tasks";
import Networking from "./pages/Networking";
import Community from "./pages/Community";
import AiOutreach from "./pages/AiOutreach";
import LeaderBoard from "./pages/LeaderBoard";
import Resources from "./pages/Resources";
import AdminDashboard from "./pages/AdminDashboard";
import Gamification from "./pages/Gamification";
import UserManagement from "./pages/UserManagement";
import Waitlist from "./pages/Waitlist";
import Challenge from "./pages/Challenge";
import EmailMarketing from "./pages/EmailMarketing";
import Analytics from "./pages/Analytics";
import Content from "./pages/Content";
import SystemSetting from "./pages/SystemSetting";
import Settings from "./pages/Settings";
import Help from "./pages/Help";

const App = () => {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Global Sidebar */}
      <Sidebar />

      {/* Right Side */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Global Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/networking" element={<Networking />} />
            <Route path="/community" element={<Community />} />
            <Route path="/ai-outreach" element={<AiOutreach />} />
            <Route path="/leaderboard" element={<LeaderBoard />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/gamification" element={<Gamification />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/waitlist" element={<Waitlist />} />
            <Route path="/admin/challenges" element={<Challenge />} />
            <Route path="/admin/email-marketing" element={<EmailMarketing />} />
            <Route path="/admin/analytics" element={<Analytics />} />
            <Route path="/admin/content" element={<Content/>} />
            <Route path="/admin/settings" element={<SystemSetting/>} />
            <Route path="/settings" element={<Settings/>} />
            <Route path="/help" element={<Help/>} />

            {/* future routes go here */}
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;

import React, { useState } from "react";
import {
  Search,
  User,
  Edit2,
  RotateCw,
  Trash2,
  ChevronDown,
} from "lucide-react";

const UserManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Basim Ghouri",
      email: "basim@geeksroot.com",
      verified: true,
      company: "Not specified",
      challenge: "Inactive",
      role: "Admin",
      lastSignIn: "10/7/2025",
    },
    {
      id: 2,
      name: "Basim Ghouri",
      email: "basim@geeksroot.com",
      verified: true,
      company: "Not specified",
      challenge: "Inactive",
      role: "Admin",
      lastSignIn: "10/7/2025",
    },
    {
      id: 3,
      name: "Basim Ghouri",
      email: "basim@geeksroot.com",
      verified: true,
      company: "Not specified",
      challenge: "Inactive",
      role: "Admin",
      lastSignIn: "10/7/2025",
    },
    {
      id: 4,
      name: "Basim Ghouri",
      email: "basim@geeksroot.com",
      verified: true,
      company: "Not specified",
      challenge: "Inactive",
      role: "Admin",
      lastSignIn: "10/7/2025",
    },
  ]);

  // Stats data
  const stats = [
    { label: "Total Users", value: "48" },
    { label: "Challenge Participants", value: "44" },
    { label: "Avg. Days Completed", value: "7" },
    { label: "Avg. Progress", value: "18%" },
  ];

  // Filter users based on search query
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleEditUser = (userId) => {
    console.log("Editing user:", userId);
    // Add your edit logic here
  };

  const handleRefreshUser = (userId) => {
    console.log("Refreshing user:", userId);
    // Add your refresh logic here
  };

  const handleDeleteUser = (userId) => {
    console.log("Deleting user:", userId);
    // Add your delete logic here
  };

  const handleRoleChange = (userId, newRole) => {
    console.log("Changing role for user:", userId, "to", newRole);
    // Add your role change logic here
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-serif text-gray-800 mb-2">
          User Management
        </h1>
        <p className="text-gray-600">
          Manage user accounts, roles, and challenge participation
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-pink-50 border-2 border-pink-200 rounded-2xl p-6 text-center transition-all hover:shadow-md"
          >
            <div className="text-2xl sm:text-3xl font-serif text-pink-700 mb-2">
              {stat.value}
            </div>
            <div className="text-pink-700 text-sm font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none bg-transparent"
          />
        </div>
      </div>

      {/* Users Section */}
      <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-serif text-gray-800 mb-2">
            Users ({users.length})
          </h2>
          <p className="text-gray-600 ">
            Manage user roles, challenge participation, and account settings.{" "}
            <span className="font-bold text-pink-600"> {users.length} </span>
            users are currently participating in challenges.
          </p>
        </div>

        {/* Desktop & Tablet Table View - Horizontal Scroll */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border-2 border-gray-200 -mx-2 px-2">
          <div className="min-w-[900px]">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-3 text-gray-600 font-semibold text-sm whitespace-nowrap">
                    User
                  </th>
                  <th className="text-left py-4 px-3 text-gray-600 font-semibold text-sm whitespace-nowrap">
                    Email
                  </th>
                  <th className="text-left py-4 px-3 text-gray-600 font-semibold text-sm whitespace-nowrap">
                    Company
                  </th>
                  <th className="text-left py-4 px-3 text-gray-600 font-semibold text-sm whitespace-nowrap">
                    Challenge
                  </th>
                  <th className="text-left py-4 px-3 text-gray-600 font-semibold text-sm whitespace-nowrap">
                    Roles
                  </th>
                  <th className="text-left py-4 px-3 text-gray-600 font-semibold text-sm whitespace-nowrap">
                    Last Sign In
                  </th>
                  <th className="text-left py-4 px-3 text-gray-600 font-semibold text-sm whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    {/* User */}
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-2 min-w-[140px]">
                        <div className="bg-gray-100 p-2 rounded-lg flex-shrink-0">
                          <User className="w-4 h-4 text-gray-600" />
                        </div>
                        <span className="font-medium text-gray-800 text-sm truncate">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-4 px-3">
                      <div className="min-w-[180px]">
                        <div className="text-gray-800 mb-1 text-sm truncate">
                          {user.email}
                        </div>
                        {user.verified && (
                          <span className="inline-block bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-medium border border-gray-300">
                            Verified
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Company */}
                    <td className="py-4 px-3">
                      <span className="text-gray-700 text-sm whitespace-nowrap">
                        {user.company}
                      </span>
                    </td>

                    {/* Challenge */}
                    <td className="py-4 px-3">
                      <span className="inline-block bg-[#088E91] text-white px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap">
                        {user.challenge}
                      </span>
                    </td>

                    {/* Roles */}
                    <td className="py-4 px-3">
                      <span className="inline-block bg-[#F5518D] text-white px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap">
                        {user.role}
                      </span>
                    </td>

                    {/* Last Sign In */}
                    <td className="py-4 px-3">
                      <span className="text-gray-700 text-sm whitespace-nowrap">
                        {user.lastSignIn}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-1 min-w-[180px]">
                        {/* Role Dropdown */}
                        <button className="flex items-center gap-0.5 text-gray-600 hover:text-gray-800 transition-colors">
                          <span className="text-xs">Role</span>
                          <div className="bg-gray-100 rounded-sm p-1.5 hover:bg-gray-200 transition-colors">
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </button>

                        {/* Edit Button */}
                        <button
                          onClick={() => handleEditUser(user.id)}
                          className="bg-gray-100 rounded-sm p-1.5 hover:bg-gray-200 transition-colors"
                          aria-label="Edit user"
                        >
                          <Edit2 className="w-4 h-4 text-gray-600" />
                        </button>

                        {/* Refresh Button */}
                        <button
                          onClick={() => handleRefreshUser(user.id)}
                          className="bg-gray-100 rounded-sm p-1.5 hover:bg-gray-200 transition-colors"
                          aria-label="Refresh user"
                        >
                          <RotateCw className="w-4 h-4 text-gray-600" />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="bg-gray-100 rounded-sm p-1.5 hover:bg-red-100 transition-colors"
                          aria-label="Delete user"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="border-2 border-gray-200 rounded-xl p-3 hover:shadow-md transition-all bg-white"
            >
              {/* User Info */}
              <div className="flex items-start gap-2 mb-3">
                <div className="bg-gray-100 p-2 rounded-lg flex-shrink-0">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 mb-1 text-sm">
                    {user.name}
                  </h3>
                  <p className="text-xs text-gray-600 mb-2 break-all">
                    {user.email}
                  </p>
                  {user.verified && (
                    <span className="inline-block bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-medium border border-gray-300">
                      Verified
                    </span>
                  )}
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Company</p>
                  <p className="text-xs text-gray-700 font-medium">
                    {user.company}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Last Sign In</p>
                  <p className="text-xs text-gray-700 font-medium">
                    {user.lastSignIn}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="inline-block bg-[#088E91] text-white px-2.5 py-1 rounded-md text-xs font-medium">
                  {user.challenge}
                </span>
                <span className="inline-block bg-[#F5518D] text-white px-2.5 py-1 rounded-md text-xs font-medium">
                  {user.role}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <button className="flex items-center gap-1 text-gray-600 hover:text-gray-800 transition-colors px-2 py-1 rounded-lg hover:bg-gray-100">
                  <span className="text-xs font-medium">Role</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleEditUser(user.id)}
                    className="bg-gray-100 rounded-sm sm:p-1.5 p-1  hover:bg-gray-200 transition-colors"
                    aria-label="Edit user"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleRefreshUser(user.id)}
                    className="bg-gray-100 rounded-sm sm:p-1.5 p-1 hover:bg-gray-200 transition-colors"
                    aria-label="Refresh user"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user.id)}
                    className="bg-gray-100 rounded-sm sm:p-1.5 p-1 hover:bg-red-100 transition-colors"
                    aria-label="Delete user"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No users found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;

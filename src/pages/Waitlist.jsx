import React, { useState } from "react";
import { CheckSquare, Trash2, RefreshCw } from "lucide-react";

const WaitlistManagement = () => {
  const [waitlistUsers, setWaitlistUsers] = useState([
    {
      id: 1,
      name: "Sarah Murphy",
      email: "sarah.m.murphy14@gmail.com",
      company: "-",
      position: "-",
      source: "-",
      status: "Pending",
      joined: "10/7/2025",
    },
    {
      id: 2,
      name: "Sarah Murphy",
      email: "sarah.m.murphy14@gmail.com",
      company: "-",
      position: "-",
      source: "-",
      status: "Pending",
      joined: "10/7/2025",
    },
    {
      id: 3,
      name: "Sarah Murphy",
      email: "sarah.m.murphy14@gmail.com",
      company: "-",
      position: "-",
      source: "-",
      status: "Pending",
      joined: "10/7/2025",
    },
    {
      id: 4,
      name: "Sarah Murphy",
      email: "sarah.m.murphy14@gmail.com",
      company: "-",
      position: "-",
      source: "-",
      status: "Pending",
      joined: "10/7/2025",
    },
  ]);

  const handleApprove = (userId) => {
    console.log("Approving user:", userId);
    // Add your approval logic here
  };

  const handleDelete = (userId) => {
    console.log("Deleting user:", userId);
    // Add your delete logic here
  };

  const handleRefresh = () => {
    console.log("Refreshing waitlist");
    // Add your refresh logic here
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <div className="bg-white border-2 border-gray-100 rounded-2xl p-4 sm:p-6 ">
        {/* Header */}

        <div className=" flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
              Waitlist Management
            </h1>
            <p className="text-gray-500">
              Manage user waitlist approvals and invitations
            </p>
          </div>
          <button
            onClick={handleRefresh}
            className="flex bg-white border-1 rounded-lg border-gray-200 items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors self-start sm:self-auto"
          >
            <RefreshCw className="w-5 h-5" />
            <span className="font-medium">Refresh</span>
          </button>
        </div>

        {/* Table Container */}
        <div className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden">
          {/* Desktop & Tablet Table View - Horizontal Scroll */}
          <div className="hidden md:block overflow-x-auto">
            <div className="min-w-[1000px]">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Name
                    </th>
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Email
                    </th>
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Company
                    </th>
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Position
                    </th>
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Source
                    </th>
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Status
                    </th>
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Joined
                    </th>
                    <th className="text-left py-4 px-4 text-gray-600 font-semibold text-sm whitespace-nowrap">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {waitlistUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      {/* Name */}
                      <td className="py-4 px-4">
                        <span className="text-gray-800 font-medium whitespace-nowrap">
                          {user.name}
                        </span>
                      </td>

                      {/* Email */}
                      <td className="py-4 px-4">
                        <span className="text-gray-700 text-sm">
                          {user.email}
                        </span>
                      </td>

                      {/* Company */}
                      <td className="py-4 px-4">
                        <span className="text-gray-700 text-sm">
                          {user.company}
                        </span>
                      </td>

                      {/* Position */}
                      <td className="py-4 px-4">
                        <span className="text-gray-700 text-sm">
                          {user.position}
                        </span>
                      </td>

                      {/* Source */}
                      <td className="py-4 px-4">
                        <span className="text-gray-700 text-sm">
                          {user.source}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <span className="inline-block bg-white border-2 border-gray-300 text-gray-700 px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap">
                          {user.status}
                        </span>
                      </td>

                      {/* Joined */}
                      <td className="py-4 px-4">
                        <span className="text-gray-700 text-sm whitespace-nowrap">
                          {user.joined}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          {/* Approve Button */}
                          <button
                            onClick={() => handleApprove(user.id)}
                            className="flex items-center gap-1.5 text-gray-700 hover:text-gray-900 transition-colors px-2 py-1"
                          >
                            <CheckSquare className="w-4 h-4" />
                            <span className="text-sm font-medium">Approve</span>
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-2"
                            aria-label="Delete user"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-gray-200">
          {waitlistUsers.map((user) => (
            <div
              key={user.id}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              {/* Name & Email */}
              <div className="mb-3">
                <h3 className="font-semibold text-gray-800 mb-1">
                  {user.name}
                </h3>
                <p className="text-sm text-gray-600 break-all">{user.email}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Company</p>
                  <p className="text-sm text-gray-700 font-medium">
                    {user.company}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Position</p>
                  <p className="text-sm text-gray-700 font-medium">
                    {user.position}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Source</p>
                  <p className="text-sm text-gray-700 font-medium">
                    {user.source}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Joined</p>
                  <p className="text-sm text-gray-700 font-medium">
                    {user.joined}
                  </p>
                </div>
              </div>

              {/* Status & Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <span className="inline-block bg-white border-2 border-gray-300 text-gray-700 px-3 py-1 rounded-lg text-xs font-medium">
                  {user.status}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleApprove(user.id)}
                    className="flex items-center gap-1 text-gray-700 hover:text-gray-900 transition-colors px-2 py-1"
                  >
                    <CheckSquare className="w-4 h-4" />
                    <span className="text-xs font-medium">Approve</span>
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1.5"
                    aria-label="Delete user"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {waitlistUsers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No users in waitlist.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WaitlistManagement;

import React, { useState } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";

const Content = () => {
  const [contentPages, setContentPages] = useState([
    {
      id: 1,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 2,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 3,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 4,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 5,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 6,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 7,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 8,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 9,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 10,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
    {
      id: 11,
      title: "API Documentation",
      description: "Complete API documentation for developers to integrat",
      type: "Page",
      slug: "/help-api-documentation",
      status: "Published",
      updated: "9/3/2025",
    },
  ]);

  const handleNewPage = () => {
    console.log("Creating new page");
    // Add your create logic here
  };

  const handleEdit = (pageId) => {
    console.log("Editing page:", pageId);
    // Add your edit logic here
  };

  const handleDelete = (pageId) => {
    console.log("Deleting page:", pageId);
    // Add your delete logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden p-4 sm:p-6">
      {/* Header */}
      <div className=" flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl sm:text-2xl font-serif text-gray-600 mb-2">
            Content Pages ({contentPages.length})
          </h1>
          <p className="text-gray-500">
            Manage all website content and documentation
          </p>
        </div>

        {/* New Page Button */}
        <button
          onClick={handleNewPage}
          className="flex items-center gap-2 px-5 py-3 bg-[#F5518D] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span>New Page</span>
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-100 bg-gray-50">
                <th className="text-left py-4 px-6 text-gray-600 font-semibold text-sm">
                  Title
                </th>
                <th className="text-left py-4 px-6 text-gray-600 font-semibold text-sm">
                  Type
                </th>
                <th className="text-left py-4 px-6 text-gray-600 font-semibold text-sm">
                  Slug
                </th>
                <th className="text-left py-4 px-6 text-gray-600 font-semibold text-sm">
                  Status
                </th>
                <th className="text-left py-4 px-6 text-gray-600 font-semibold text-sm">
                  Updated
                </th>
                <th className="text-left py-4 px-6 text-gray-600 font-semibold text-sm">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {contentPages.map((page) => (
                <tr
                  key={page.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  {/* Title */}
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-semibold text-gray-800 mb-1">
                        {page.title}
                      </div>
                      <div className="text-sm text-gray-600">
                        {page.description}
                      </div>
                    </div>
                  </td>

                  {/* Type */}
                  <td className="py-4 px-6">
                    <span className="text-gray-700">{page.type}</span>
                  </td>

                  {/* Slug */}
                  <td className="py-4 px-6">
                    <span className="text-gray-700 text-sm">{page.slug}</span>
                  </td>

                  {/* Status */}
                  <td className="py-4 px-6">
                    <span className="inline-block bg-[#F5518D] text-white px-4 py-1.5 rounded-lg text-sm font-medium">
                      {page.status}
                    </span>
                  </td>

                  {/* Updated */}
                  <td className="py-4 px-6">
                    <span className="text-gray-700">{page.updated}</span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      {/* Edit Button */}
                      <button
                        onClick={() => handleEdit(page.id)}
                        className="bg-[#F5F5F5] rounded-md text-gray-400 hover:text-gray-700 transition-colors p-2"
                        aria-label="Edit page"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(page.id)}
                        className="bg-[#F5F5F5] rounded-md text-red-400 hover:text-red-500 transition-colors p-2"
                        aria-label="Delete page"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile & Tablet Card View */}
        <div className="lg:hidden divide-y divide-gray-200">
          {contentPages.map((page) => (
            <div
              key={page.id}
              className="p-4 hover:bg-gray-50 transition-colors"
            >
              {/* Title & Description */}
              <div className="mb-3">
                <h3 className="font-semibold text-gray-800 mb-1">
                  {page.title}
                </h3>
                <p className="text-sm text-gray-600">{page.description}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Type</p>
                  <p className="text-sm text-gray-700 font-medium">
                    {page.type}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Updated</p>
                  <p className="text-sm text-gray-700 font-medium">
                    {page.updated}
                  </p>
                </div>
              </div>

              {/* Slug */}
              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-0.5">Slug</p>
                <p className="text-xs text-gray-700 font-mono break-all">
                  {page.slug}
                </p>
              </div>

              {/* Status & Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <span className="inline-block bg-gradient-to-r from-pink-500 to-pink-600 text-white px-3 py-1 rounded-lg text-xs font-medium">
                  {page.status}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(page.id)}
                    className="text-gray-400 hover:text-gray-700 transition-colors p-2"
                    aria-label="Edit page"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(page.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                    aria-label="Delete page"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {contentPages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No content pages found.</p>
            <button
              onClick={handleNewPage}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/30 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create Your First Page</span>
            </button>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Content;
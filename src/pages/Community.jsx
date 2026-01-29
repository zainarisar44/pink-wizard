import React from "react";
import ProfileSetupBanner from "../common/ProfileSetupBanner";
import TrialBanner from "../common/TrialBanner";
import {
  Users,
  ArrowRight,
  TrendingUp,
  Rocket,
  EllipsisVertical,
  Heart,
  HandHeart,
  Lightbulb,
  PartyPopper,
  MessageCircle,
} from "lucide-react";
import profileImage from "../assets/profileImage.png";

const Community = () => {
  const communityPosts = [
    {
      id: 1,
      author: "Vanish Gupta",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vanish",
      timeAgo: "2 days ago",
      category: "General",
      categoryColor: "#F5518D",
      content:
        "This is an example of a community post where users can share their thoughts and ideas with everyone.",
      reactions: {
        heart: 12,
        party: 5,
        handHeart: 8,
        lightbulb: 3,
      },
    },
    {
      id: 2,
      author: "Sarah Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      timeAgo: "5 hours ago",
      category: "Discussion",
      categoryColor: "#3B82F6",
      content:
        "Just finished an amazing project! Would love to hear your feedback on the approach I took. Happy to discuss the technical details.",
      reactions: {
        heart: 24,
        party: 15,
        handHeart: 10,
        lightbulb: 7,
      },
    },
    {
      id: 3,
      author: "Mike Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
      timeAgo: "1 day ago",
      category: "Help",
      categoryColor: "#F59E0B",
      content:
        "Looking for advice on optimizing React performance. Has anyone dealt with large lists rendering slowly?",
      reactions: {
        heart: 8,
        party: 2,
        handHeart: 15,
        lightbulb: 20,
      },
    },
    {
      id: 4,
      author: "Emma Wilson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
      timeAgo: "3 days ago",
      category: "Announcement",
      categoryColor: "#10B981",
      content:
        "Excited to announce our community meetup next week! We'll be covering advanced React patterns and best practices. See you there!",
      reactions: {
        heart: 45,
        party: 32,
        handHeart: 28,
        lightbulb: 12,
      },
    },
    {
      id: 5,
      author: "David Rodriguez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      timeAgo: "6 hours ago",
      category: "General",
      categoryColor: "#F5518D",
      content:
        "Found this incredible resource for learning TypeScript. Game changer for anyone wanting to level up their skills!",
      reactions: {
        heart: 18,
        party: 9,
        handHeart: 14,
        lightbulb: 25,
      },
    },
    {
      id: 6,
      author: "Lisa Anderson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
      timeAgo: "4 days ago",
      category: "Discussion",
      categoryColor: "#3B82F6",
      content:
        "What are your thoughts on the latest React 19 features? The new hooks look really promising for our use cases.",
      reactions: {
        heart: 31,
        party: 12,
        handHeart: 19,
        lightbulb: 28,
      },
    },
  ];
  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      <TrialBanner />
      <ProfileSetupBanner />

      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-gray-700 text-lg sm:text-xl font-semibold mb-2">
              Community Feed
            </h3>
            <p className="text-gray-500">
              Share your progress and connect with others on the same journey
            </p>
          </div>

          <div className="mb-8 flex gap-4 sm:flex-row flex-col items-center ">
            <button className="flex items-center gap-2 bg-white text-gray-500 px-6 py-2 rounded-lg border-1  font-medium">
              <TrendingUp />2 Posts
            </button>
            <button className="bg-white text-red-500 px-6 py-2 rounded-lg border-1 border-red-400 font-medium">
              Delete
            </button>
            <button className="bg-white text-gray-500 px-6 py-2 rounded-lg border-1 border-gray-300 font-medium">
              Refresh
            </button>
          </div>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mb-6    ">
        <div className="gap-4">
          <h3 className="text-gray-700 text-lg sm:text-xl font-semibold mb-4">
            Share with the Community
          </h3>

          <div className="mb-8 flex gap-4 sm:flex-row flex-col items-center ">
            <button className="flex items-center gap-2 bg-[#F5518D] text-white px-6 py-2 rounded-3xl border-1  font-medium">
              General
            </button>
            <button className="flex items-center gap-2 bg-white text-gray-500 px-6 py-2 rounded-3xl border-1  font-medium">
              Achievements
            </button>
            <button className="flex items-center gap-2 bg-white text-gray-500 px-6 py-2 rounded-3xl border-1  font-medium">
              Milestone
            </button>
            <button className="flex items-center gap-2 bg-white text-gray-500 px-6 py-2 rounded-3xl border-1  font-medium">
              Question
            </button>
          </div>

          <div className="input">
            <textarea
              placeholder="Share your thoughts, progress, or connect with the community..."
              className="w-full p-4 rounded-lg bg-[#F5F5F5] border border-gray-200"
            ></textarea>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between">
            <p className="text-gray-400 text-xs sm:text-xl  mb-4">
              0/1000 Characters
            </p>

            <div className="mb-2 flex gap-4 sm:flex-row flex-col items-center ">
              <button className="flex items-center gap-2 bg-[#F5518D] text-white px-6 py-2 rounded-lg border-1  font-medium">
                <Rocket />
                Post
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto ">
        {communityPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 mb-6"
          >
            <div className="gap-4">
              <div className="flex justify-between mb-4 mx-2">
                <div className="flex items-center gap-4">
                  <img
                    src={post.avatar}
                    alt=""
                    className="w-10 h-10 rounded-lg bg-blue-200"
                  />
                  <div>
                    <div className="text-gray-700 font-medium">
                      {post.author}
                    </div>
                    <div className="text-gray-500 text-sm">{post.timeAgo}</div>
                  </div>
                  <div>
                    <span
                      className="badge text-white text-xs px-2 py-1 rounded-full"
                      style={{ backgroundColor: post.categoryColor }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>
                <div>
                  <EllipsisVertical className="text-gray-500 cursor-pointer" />
                </div>
              </div>

              <div>
                <p className="p-4 rounded-lg bg-white text-gray-600">
                  {post.content}
                </p>
              </div>

              <div className="mb-8 flex flex-col sm:flex-row items-center">
                <button className="flex items-center gap-2 bg-white text-gray-400 px-6 py-2 font-normal hover:text-red-500 transition-colors">
                  <Heart size={18} /> {post.reactions.heart}
                </button>
                <button className="flex items-center gap-2 bg-white text-gray-400 px-6 py-2 font-normal hover:text-yellow-500 transition-colors">
                  <PartyPopper size={18} /> {post.reactions.party}
                </button>
                <button className="flex items-center gap-2 bg-white text-gray-400 px-6 py-2 font-normal hover:text-pink-500 transition-colors">
                  <HandHeart size={18} /> {post.reactions.handHeart}
                </button>
                <button className="flex items-center gap-2 bg-white text-gray-400 px-6 py-2 font-normal hover:text-blue-500 transition-colors">
                  <Lightbulb size={18} /> {post.reactions.lightbulb}
                </button>
              </div>

              <div className="mx-2 mt-4 flex flex-col sm:flex-row sm:items-center justify-between">
                <button className="flex items-center gap-2 bg-gray-100 text-gray-600 px-6 py-2.5 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                  <MessageCircle size={18} />
                  Add Comment
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;

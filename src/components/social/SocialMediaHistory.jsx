
import {
  FiFacebook,
  FiInstagram,
  FiYoutube,
  FiTwitter,
  FiLinkedin,
  FiTrash2,
  FiRefreshCw,
} from "react-icons/fi";

import SocialMediaStatus from "./SocialMediaStatus";

const platformIcons = {
  Facebook: FiFacebook,
  Instagram: FiInstagram,
  YouTube: FiYoutube,
  "X (Twitter)": FiTwitter,
  LinkedIn: FiLinkedin,
};

function SocialMediaHistory({ posts, onDelete, onRetry }) {
  const formatDate = (date) => {
    if (!date) return "Not scheduled";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-gray-900 border dark:border-gray-700 rounded-xl">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          No Social Media Posts Yet
        </h3>

        <p className="text-gray-500 mt-2">
          Your social media publishing history will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {posts.map((post) => (
        <article
          key={post.id}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-5"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
            <div>
              <span className="text-xs text-red-700 font-bold uppercase">
                {post.postType}
              </span>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-2">
                {post.title}
              </h3>
            </div>

            <SocialMediaStatus status={post.status} />
          </div>

          <p className="text-gray-600 dark:text-gray-300 mt-3 whitespace-pre-wrap">
            {post.caption}
          </p>

          {post.hashtags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {post.hashtags.map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className="text-sm text-blue-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {post.mediaName && (
            <p className="text-sm text-gray-500 mt-3">
              Media: {post.mediaName}
            </p>
          )}

          <div className="mt-5">
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
              Selected Platforms
            </p>

            <div className="flex flex-wrap gap-3">
              {post.platforms.map((platform) => {
                const Icon = platformIcons[platform];

                return (
                  <div
                    key={platform}
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 border dark:border-gray-700 rounded-lg px-3 py-2"
                  >
                    {Icon && <Icon />}
                    {platform}
                    <SocialMediaStatus
                      status={post.platformStatus?.[platform] || post.status}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-3 mt-5 pt-4 border-t dark:border-gray-700">
            <p className="text-xs text-gray-500">
              {post.scheduleAt
                ? `Scheduled: ${formatDate(post.scheduleAt)}`
                : `Created: ${formatDate(post.createdAt)}`}
            </p>

            <div className="flex gap-2">
              {post.status === "Failed" && (
                <button
                  onClick={() => onRetry(post.id)}
                  className="flex items-center gap-2 px-3 py-2 bg-blue-700 text-white rounded-lg text-sm"
                >
                  <FiRefreshCw />
                  Retry
                </button>
              )}

              <button
                onClick={() => onDelete(post.id)}
                className="flex items-center gap-2 px-3 py-2 bg-red-700 text-white rounded-lg text-sm"
              >
                <FiTrash2 />
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default SocialMediaHistory;

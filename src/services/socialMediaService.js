
import {
  storageService,
  createId,
} from "./storageService";

export const getSocialPosts = () =>
  storageService.getSocialPosts();

export const getSocialSettings = () =>
  storageService.get(
    storageService.KEYS.SOCIAL_SETTINGS,
    {}
  );

export const saveSocialSettings = (settings) => {
  storageService.set(
    storageService.KEYS.SOCIAL_SETTINGS,
    settings
  );
};

export const createSocialPost = ({
  article,
  platforms,
  caption,
  hashtags,
  mediaUrl,
  createdBy,
}) => {
  if (!article) throw new Error("Select an article.");
  if (!platforms?.length) throw new Error("Select at least one platform.");

  if (article.status !== "published") {
    throw new Error("Only published articles can be added to the social queue.");
  }

  const post = {
    id: createId(),
    articleId: article.id,
    articleTitle: article.title,
    caption: caption || article.description || article.title,
    hashtags: hashtags || [],
    mediaUrl: mediaUrl || article.image || "",
    platforms,
    status: "queued",
    platformResults: platforms.map((platform) => ({
      platform,
      status: "demo_queued",
      message: "Saved in the local demo queue. Not sent to the platform.",
    })),
    createdBy,
    createdAt: new Date().toISOString(),
    publishedAt: null,
  };

  storageService.saveSocialPosts([
    post,
    ...getSocialPosts(),
  ]);

  return post;
};

export const updateSocialPostStatus = (id, status) => {
  const posts = getSocialPosts();

  const updated = posts.map((post) =>
    post.id === id
      ? {
          ...post,
          status,
          platformResults: post.platformResults.map((item) => ({
            ...item,
            status,
            message: "Demo status changed locally. No external post was made.",
          })),
          publishedAt:
            status === "published_demo"
              ? new Date().toISOString()
              : post.publishedAt,
        }
      : post
  );

  storageService.saveSocialPosts(updated);
  return updated;
};

export const deleteSocialPost = (id) => {
  storageService.saveSocialPosts(
    getSocialPosts().filter((post) => post.id !== id)
  );
};

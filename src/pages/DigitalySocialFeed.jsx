
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiHeart,
  FiShare2,
  FiMessageCircle,
  FiPlayCircle,
  FiImage,
  FiRefreshCw,
  FiAlertCircle,
  FiGlobe,
  FiCheckCircle,
  FiX,
  FiInfo,
  FiCopy,
} from "react-icons/fi";

import { getAllNews } from "../services/newsService";
import { useNewsRegion } from "../context/NewsRegionContext";

const platforms = {
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  x: "X",
  linkedin: "LinkedIn",
};

const formatDate = (date) => {
  if (!date) return "Recently published";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Recently published";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function DigitalySocialFeed() {
  const [searchParams] = useSearchParams();

  const platform = (
    searchParams.get("platform") || "facebook"
  ).toLowerCase();

  const platformName = platforms[platform] || "Social Media";

  const { region } = useNewsRegion();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [likedPosts, setLikedPosts] = useState([]);
  const [sharedPosts, setSharedPosts] = useState([]);

  // POPUP NOTIFICATION STATE
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // SHOW POPUP
  const showPopup = (message, type = "success") => {
    setPopup({
      show: true,
      message,
      type,
    });
  };

  // CLOSE POPUP
  const closePopup = () => {
    setPopup({
      show: false,
      message: "",
      type: "success",
    });
  };

  // AUTOMATICALLY CLOSE POPUP AFTER 3 SECONDS
  useEffect(() => {
    if (!popup.show) return;

    const timer = setTimeout(() => {
      closePopup();
    }, 3000);

    return () => clearTimeout(timer);
  }, [popup]);

  // FETCH NEWS
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllNews();

      const newsData = Array.isArray(response)
        ? response
        : response?.articles || [];

      setArticles(newsData);
    } catch (err) {
      setError(
        err.message || "Unable to load social media posts."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const loadPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllNews();

        const newsData = Array.isArray(response)
          ? response
          : response?.articles || [];

        if (active) {
          setArticles(newsData);
        }
      } catch (err) {
        if (active) {
          setError(
            err.message || "Unable to load social media posts."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadPosts();

    return () => {
      active = false;
    };
  }, []);

  // REGION-BASED SOCIAL MEDIA POSTS
  const filteredPosts = useMemo(() => {
    return articles
      .filter((article) => {
        const articleRegion = String(
          article.region || "india"
        )
          .toLowerCase()
          .trim();

        const selectedRegion = String(region || "india")
          .toLowerCase()
          .trim();

        return (
          articleRegion === selectedRegion &&
          String(article.status || "").toLowerCase() ===
            "published"
        );
      })
      .sort(
        (a, b) =>
          new Date(b.publishedAt || 0) -
          new Date(a.publishedAt || 0)
      );
  }, [articles, region]);

  // LIKE POST
  const toggleLike = (id) => {
    const alreadyLiked = likedPosts.includes(id);

    setLikedPosts((previous) =>
      alreadyLiked
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

    showPopup(
      alreadyLiked
        ? "You removed your like."
        : "You liked this post!",
      "success"
    );
  };

  // SHARE POST
  const handleShare = async (article) => {
    const shareUrl = `${window.location.origin}/news/${article.id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: article.title,
          text: article.description,
          url: shareUrl,
        });

        setSharedPosts((previous) =>
          previous.includes(article.id)
            ? previous
            : [...previous, article.id]
        );

        showPopup("News story shared successfully!", "success");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);

        setSharedPosts((previous) =>
          previous.includes(article.id)
            ? previous
            : [...previous, article.id]
        );

        showPopup("News link copied successfully!", "success");
      } else {
        showPopup(
          "Sharing is not supported by this browser.",
          "error"
        );
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        showPopup(
          "Unable to share this post. Please try again.",
          "error"
        );
      }
    }
  };

  // RETRY FETCH
  const handleRetry = () => {
    fetchPosts();
  };

  return (
    <main
      className="min-h-screen py-8"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      {/* POPUP NOTIFICATION */}
      {popup.show && (
        <div className="fixed right-4 top-5 z-[9999] w-[calc(100%-2rem)] max-w-sm animate-in slide-in-from-right duration-300">
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 shadow-2xl ${
              popup.type === "success"
                ? "border-green-200 bg-white dark:border-green-900 dark:bg-gray-900"
                : popup.type === "error"
                  ? "border-red-200 bg-white dark:border-red-900 dark:bg-gray-900"
                  : "border-blue-200 bg-white dark:border-blue-900 dark:bg-gray-900"
            }`}
          >
            <div
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                popup.type === "success"
                  ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                  : popup.type === "error"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                    : "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400"
              }`}
            >
              {popup.type === "success" ? (
                <FiCheckCircle size={19} />
              ) : popup.type === "error" ? (
                <FiAlertCircle size={19} />
              ) : (
                <FiInfo size={19} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3
                className={`text-sm font-bold ${
                  popup.type === "success"
                    ? "text-green-700 dark:text-green-400"
                    : popup.type === "error"
                      ? "text-red-700 dark:text-red-400"
                      : "text-blue-700 dark:text-blue-400"
                }`}
              >
                {popup.type === "success"
                  ? "Success"
                  : popup.type === "error"
                    ? "Something went wrong"
                    : "Information"}
              </h3>

              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {popup.message}
              </p>
            </div>

            <button
              type="button"
              onClick={closePopup}
              className="rounded p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-white"
              aria-label="Close notification"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-[900px] mx-auto px-4">
        {/* BACK BUTTON */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-6 text-sm font-bold text-[#a71920]"
        >
          <FiArrowLeft />
          Back to Home
        </Link>

        {/* SOCIAL HEADER */}
        <section
          className="rounded-xl border p-5 sm:p-7 mb-8"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#a71920] text-white font-black text-xl">
              D
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-black">
                DIGITALY
              </h1>

              <p
                className="text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                Official News Social Feed
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold">
                {platformName} Feed
              </p>

              <p
                className="text-xs mt-1"
                style={{ color: "var(--text-secondary)" }}
              >
                Latest news, videos and updates from DIGITALY
              </p>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-red-50 dark:bg-red-950/30 px-3 py-2 text-xs font-bold text-[#a71920]">
              <FiGlobe />
              {region === "india"
                ? "India Edition"
                : "International Edition"}
            </span>
          </div>
        </section>

        {/* LOADING */}
        {loading && (
          <div className="py-16 text-center">
            <FiRefreshCw className="mx-auto text-3xl animate-spin text-[#a71920]" />
            <p className="mt-3 text-sm">
              Loading social media posts...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="py-16 text-center">
            <FiAlertCircle className="mx-auto text-3xl text-red-600" />
            <p className="mt-3">{error}</p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 rounded bg-[#a71920] px-5 py-2 text-sm font-bold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* SOCIAL POSTS */}
        {!loading && !error && filteredPosts.length > 0 && (
          <div className="space-y-6">
            {filteredPosts.map((article) => {
              const isLiked = likedPosts.includes(article.id);
              const isShared = sharedPosts.includes(article.id);

              const hashtags = Array.isArray(article.hashtags)
                ? article.hashtags
                : [];

              return (
                <article
                  key={article.id}
                  className="overflow-hidden rounded-xl border shadow-sm"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  {/* POST HEADER */}
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#a71920] text-white font-black">
                        D
                      </div>

                      <div>
                        <h3 className="text-sm font-bold">
                          DIGITALY
                        </h3>

                        <p
                          className="text-[11px]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {formatDate(article.publishedAt)}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-red-50 dark:bg-red-950/30 px-3 py-1 text-[10px] font-bold text-[#a71920]">
                      {region === "india"
                        ? "INDIA"
                        : "INTERNATIONAL"}
                    </span>
                  </div>

                  {/* POST DESCRIPTION */}
                  <div className="px-4 pb-4">
                    <p className="text-sm font-bold leading-6">
                      {article.title}
                    </p>

                    <p
                      className="mt-2 text-sm leading-6"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {article.description}
                    </p>
                  </div>

                  {/* IMAGE OR VIDEO */}
                  <div className="relative bg-black">
                    {article.videoUrl ? (
                      <>
                        <video
                          src={article.videoUrl}
                          poster={article.image}
                          controls
                          preload="metadata"
                          playsInline
                          className="w-full max-h-[500px] object-contain"
                        />

                        <span className="absolute top-3 left-3 flex items-center gap-1 rounded bg-red-700 px-3 py-1.5 text-[10px] font-bold text-white pointer-events-none">
                          <FiPlayCircle />
                          VIDEO NEWS
                        </span>
                      </>
                    ) : article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full max-h-[500px] object-cover"
                      />
                    ) : (
                      <div className="flex aspect-video items-center justify-center text-white">
                        <FiImage size={45} />
                      </div>
                    )}
                  </div>

                  {/* HASHTAGS */}
                  {hashtags.length > 0 && (
                    <div className="flex flex-wrap gap-2 p-4 pb-2">
                      {hashtags.map((tag, index) => (
                        <span
                          key={`${tag}-${index}`}
                          className="text-xs font-semibold text-blue-600 dark:text-blue-400"
                        >
                          #{String(tag).replace(/^#/, "")}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* POST ACTIONS */}
                  <div
                    className="flex items-center justify-between gap-2 border-t px-4 py-3"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <div className="flex items-center gap-5">
                      {/* LIKE */}
                      <button
                        type="button"
                        onClick={() => toggleLike(article.id)}
                        className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                          isLiked ? "text-red-600" : ""
                        }`}
                        style={
                          isLiked
                            ? {}
                            : { color: "var(--text-secondary)" }
                        }
                      >
                        <FiHeart
                          className={isLiked ? "fill-current" : ""}
                        />
                        {isLiked ? "Liked" : "Like"}
                      </button>

                      {/* READ */}
                      <Link
                        to={`/news/${article.id}`}
                        className="flex items-center gap-2 text-sm font-semibold"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <FiMessageCircle />
                        Read
                      </Link>

                      {/* SHARE */}
                      <button
                        type="button"
                        onClick={() => handleShare(article)}
                        className="flex items-center gap-2 text-sm font-semibold"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {isShared ? <FiCopy /> : <FiShare2 />}
                        {isShared ? "Shared" : "Share"}
                      </button>
                    </div>

                    <Link
                      to={`/news/${article.id}`}
                      className="text-xs font-bold text-[#a71920]"
                    >
                      View Story
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && filteredPosts.length === 0 && (
          <div
            className="rounded-xl border py-16 text-center"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            <FiImage className="mx-auto text-4xl text-gray-400" />

            <h2 className="mt-4 text-lg font-bold">
              No{" "}
              {region === "india"
                ? "Indian"
                : "International"}{" "}
              posts available
            </h2>

            <p
              className="mt-2 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Published news posts for this edition will appear here.
            </p>

            <Link
              to="/"
              className="inline-flex items-center gap-2 mt-5 font-bold text-[#a71920]"
            >
              Back to Home <FiArrowLeft />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default DigitalySocialFeed;

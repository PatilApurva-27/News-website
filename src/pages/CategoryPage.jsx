
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiPlayCircle,
  FiImage,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";

import { getAllNews } from "../services/newsService";
import { useNewsRegion } from "../context/NewsRegionContext";
import dummyNewsData from "../data/dummyNewsData";

const categoryConfig = {
  world: {
    titleKey: "nav.world",
    descriptionKey: "categoryDescriptions.world",
  },
  india: {
    titleKey: "nav.india",
    descriptionKey: "categoryDescriptions.india",
  },
  politics: {
    titleKey: "nav.politics",
    descriptionKey: "categoryDescriptions.politics",
  },
  business: {
    titleKey: "nav.business",
    descriptionKey: "categoryDescriptions.business",
  },
  technology: {
    titleKey: "nav.technology",
    descriptionKey: "categoryDescriptions.technology",
  },
  sports: {
    titleKey: "nav.sports",
    descriptionKey: "categoryDescriptions.sports",
  },
  entertainment: {
    titleKey: "nav.entertainment",
    descriptionKey: "categoryDescriptions.entertainment",
  },
  science: {
    titleKey: "nav.science",
    descriptionKey: "categoryDescriptions.science",
  },
  health: {
    titleKey: "nav.health",
    descriptionKey: "categoryDescriptions.health",
  },
  education: {
    titleKey: "nav.education",
    descriptionKey: "categoryDescriptions.education",
  },
  culture: {
    titleKey: "nav.culture",
    descriptionKey: "categoryDescriptions.culture",
  },
  lifestyle: {
    titleKey: "nav.lifestyle",
    descriptionKey: "categoryDescriptions.lifestyle",
  },
  opinion: {
    titleKey: "nav.opinion",
    descriptionKey: "categoryDescriptions.opinion",
  },
  "in-pictures": {
    titleKey: "nav.inPictures",
    descriptionKey: "categoryDescriptions.inPictures",
  },
  longform: {
    titleKey: "nav.longform",
    descriptionKey: "categoryDescriptions.longform",
  },
};

const normalizeCategory = (value = "") =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");

const normalizeRegion = (value = "india") => {
  const normalized = String(value).toLowerCase().trim();

  if (
    ["international", "world", "global", "worldwide"].includes(
      normalized
    )
  ) {
    return "international";
  }

  return "india";
};

const extractNewsArray = (response) => {
  if (Array.isArray(response)) return response;

  if (Array.isArray(response?.articles)) {
    return response.articles;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (Array.isArray(response?.data?.articles)) {
    return response.data.articles;
  }

  return [];
};

const combineArticles = (apiArticles) => {
  const demoArticles = Array.isArray(dummyNewsData)
    ? dummyNewsData
    : [];

  const combined = [
    ...(Array.isArray(apiArticles) ? apiArticles : []),
    ...demoArticles,
  ];

  const seen = new Set();

  return combined.filter((article) => {
    const id = String(article.id ?? "");

    if (id && seen.has(id)) return false;

    if (id) seen.add(id);

    return true;
  });
};

function CategoryPage() {
  const location = useLocation();
  const { region } = useNewsRegion();
  const { t, i18n } = useTranslation();

  const category = normalizeCategory(
    location.pathname.split("/").filter(Boolean).pop() || ""
  );

  const selectedRegion = normalizeRegion(region);

  const regionName =
    selectedRegion === "india"
      ? t("common.india")
      : t("common.international");

  const config = categoryConfig[category];

  const categoryTitle = config
    ? t(config.titleKey)
    : category.replace(/-/g, " ");

  const categoryDescription = config
    ? t(config.descriptionKey)
    : t("categoryDescriptions.default");

  const localeMap = {
    en: "en-IN",
    hi: "hi-IN",
    ta: "ta-IN",
    ml: "ml-IN",
  };

  const formatDate = (date) => {
    if (!date) return t("common.recentlyPublished");

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return t("common.recentlyPublished");
    }

    const language = i18n.language?.split("-")[0] || "en";
    const locale = localeMap[language] || "en-IN";

    return parsedDate.toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const [articles, setArticles] = useState(() =>
    combineArticles([])
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [apiWarning, setApiWarning] = useState("");

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError("");
      setApiWarning("");

      const response = await getAllNews();
      const apiArticles = extractNewsArray(response);

      setArticles(combineArticles(apiArticles));

      if (apiArticles.length === 0) {
        setApiWarning(t("category.demoNotice"));
      }
    } catch (err) {
      console.error("Unable to fetch news:", err);

      // Keep demonstration stories available when the API is offline.
      setArticles(combineArticles([]));
      setApiWarning(t("category.serverUnavailable"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const articleRegion = normalizeRegion(
        article.region || "india"
      );

      const articleCategory = normalizeCategory(
        article.category
      );

      const articleStatus = String(article.status || "")
        .toLowerCase()
        .trim();

      const matchesRegion =
        articleRegion === selectedRegion;

      const matchesCategory =
        articleCategory === category ||
        (category === "world" &&
          ["international", "international-news"].includes(
            articleCategory
          ));

      const isPublished = articleStatus === "published";

      return (
        matchesRegion &&
        matchesCategory &&
        isPublished
      );
    });
  }, [articles, category, selectedRegion]);

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  const ArticleCard = ({ article }) => {
    const hashtags = Array.isArray(article.hashtags)
      ? article.hashtags
      : [];

    return (
      <article
        className="overflow-hidden rounded-lg border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        {/* IMAGE / VIDEO */}
        <div className="relative aspect-video overflow-hidden bg-gray-200 dark:bg-gray-800">
          {article.videoUrl ? (
            <>
              <video
                src={article.videoUrl}
                poster={article.image}
                controls
                preload="metadata"
                playsInline
                className="h-full w-full object-cover"
              />

              <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1 rounded bg-red-700 px-2 py-1 text-[10px] font-bold text-white">
                <FiPlayCircle />
                {t("common.video")}
              </span>
            </>
          ) : article.image ? (
            <Link
              to={`/news/${article.id}`}
              className="block h-full"
            >
              <img
                src={article.image}
                alt={article.title || ""}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>
          ) : (
            <div className="flex h-full items-center justify-center">
              <FiImage size={35} />
            </div>
          )}
        </div>

        {/* ARTICLE DETAILS */}
        <div className="p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-700">
              {article.category}
            </span>

            <span
              className="text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {normalizeRegion(article.region) === "india"
                ? t("common.india")
                : t("common.international")}
            </span>
          </div>

          <Link to={`/news/${article.id}`}>
            <h3
              className="line-clamp-2 text-lg font-bold leading-snug transition-colors hover:text-[#a71920]"
              style={{ color: "var(--text-primary)" }}
            >
              {article.title}
            </h3>

            <p
              className="mt-2 line-clamp-3 text-sm leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              {article.description}
            </p>
          </Link>

          {/* DATE */}
          <div
            className="mt-4 flex items-center gap-2 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <FiCalendar />
            {formatDate(article.publishedAt)}
          </div>

          {/* HASHTAGS */}
          {hashtags.length > 0 && (
            <div
              className="mt-4 flex flex-wrap gap-2 border-t pt-3"
              style={{ borderColor: "var(--border-color)" }}
            >
              {hashtags.map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className="text-[11px] font-semibold text-[#a71920]"
                >
                  #{String(tag).replace(/^#/, "")}
                </span>
              ))}
            </div>
          )}

          {/* READ MORE */}
          <Link
            to={`/news/${article.id}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#a71920] transition-all hover:gap-3"
          >
            {t("common.readMore")}
            <FiArrowRight />
          </Link>
        </div>
      </article>
    );
  };

  return (
    <main
      className="min-h-screen py-6 sm:py-10"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* BACK BUTTON */}
        <Link
          to="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-[#a71920] transition-all hover:gap-3"
        >
          <FiArrowLeft />
          {t("common.backToHome")}
        </Link>

        {/* CATEGORY INTRODUCTION */}
        <section className="mb-8 border-b-2 border-[#a71920] pb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#a71920]">
              {selectedRegion === "india"
                ? t("common.indiaEdition")
                : t("common.internationalEdition")}
            </span>

            <span
              className="rounded-full px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: "var(--bg-tertiary)",
                color: "var(--text-secondary)",
              }}
            >
              {t("category.regionNews", { region: regionName })}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-black capitalize sm:text-5xl">
            {categoryTitle}
          </h1>

          <p
            className="mt-3 text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            {categoryDescription}
          </p>
        </section>

        {/* DEMO CONTENT NOTICE */}
        {!loading && apiWarning && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-900">
            <FiAlertCircle className="mt-0.5 shrink-0" />
            <p>{apiWarning}</p>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="py-20 text-center">
            <FiRefreshCw className="mx-auto animate-spin text-3xl text-[#a71920]" />

            <p className="mt-4 text-sm">
              {t("common.loadingLatestNews")}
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
              onClick={fetchArticles}
              className="mt-5 rounded bg-[#a71920] px-5 py-2 text-sm font-bold text-white"
            >
              {t("common.tryAgain")}
            </button>
          </div>
        )}

        {/* ARTICLES */}
        {!loading &&
          !error &&
          filteredArticles.length > 0 && (
            <>
              {/* FEATURED ARTICLE */}
              {featuredArticle && (
                <section className="mb-10 grid gap-6 md:grid-cols-2">
                  <div className="relative min-h-[240px] overflow-hidden rounded-lg bg-black">
                    {featuredArticle.videoUrl ? (
                      <video
                        src={featuredArticle.videoUrl}
                        poster={featuredArticle.image}
                        controls
                        preload="metadata"
                        playsInline
                        className="h-full min-h-[240px] w-full object-cover"
                      />
                    ) : featuredArticle.image ? (
                      <img
                        src={featuredArticle.image}
                        alt={featuredArticle.title || ""}
                        className="h-full min-h-[240px] w-full object-cover"
                      />
                    ) : (
                      <div className="flex min-h-[240px] items-center justify-center text-white">
                        <FiImage size={45} />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#a71920]">
                      {t("category.featuredStory")}
                    </span>

                    <h2 className="mt-3 font-serif text-2xl font-black leading-tight sm:text-3xl">
                      {featuredArticle.title}
                    </h2>

                    <p
                      className="mt-4 text-sm leading-7 sm:text-base"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {featuredArticle.description}
                    </p>

                    <p
                      className="mt-4 text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <FiCalendar className="mr-2 inline" />
                      {formatDate(featuredArticle.publishedAt)}
                    </p>

                    <Link
                      to={`/news/${featuredArticle.id}`}
                      className="mt-6 inline-flex items-center gap-2 font-bold text-[#a71920]"
                    >
                      {t("category.readFullStory")}
                      <FiArrowRight />
                    </Link>

                    {/* FEATURED HASHTAGS */}
                    {Array.isArray(featuredArticle.hashtags) &&
                      featuredArticle.hashtags.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {featuredArticle.hashtags.map(
                            (tag, index) => (
                              <span
                                key={`${tag}-${index}`}
                                className="text-xs font-semibold text-[#a71920]"
                              >
                                #{String(tag).replace(/^#/, "")}
                              </span>
                            )
                          )}
                        </div>
                      )}
                  </div>
                </section>
              )}

              {/* LATEST NEWS */}
              <section>
                <div
                  className="mb-6 flex items-center justify-between border-b pb-3"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <h2 className="font-serif text-2xl font-black">
                    {t("common.latestNews")}
                  </h2>

                  <span className="text-xs font-semibold text-[#a71920]">
                    {t("category.storyCount", {
                      count: filteredArticles.length,
                    })}
                  </span>
                </div>

                {remainingArticles.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {remainingArticles.map((article) => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                      />
                    ))}
                  </div>
                ) : (
                  <p
                    className="py-8 text-center text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t("category.onlyLatestStory")}
                  </p>
                )}
              </section>
            </>
          )}

        {/* EMPTY STATE */}
        {!loading &&
          !error &&
          filteredArticles.length === 0 && (
            <div className="py-20 text-center">
              <FiImage className="mx-auto text-4xl text-gray-400" />

              <h2 className="mt-4 text-xl font-bold">
                {t("category.noStories", {
                  region: regionName,
                })}
              </h2>

              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("category.noStoriesDescription")}
              </p>

              <Link
                to="/"
                className="mt-5 inline-flex items-center gap-2 font-bold text-[#a71920]"
              >
                {t("common.backToHome")}
                <FiArrowRight />
              </Link>
            </div>
          )}
      </div>
    </main>
  );
}

export default CategoryPage;

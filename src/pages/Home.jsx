
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Header from "../components/Header";
import BreakingNews from "../components/BreakingNews";
import Footer from "../components/Footer";
import NewsCard from "../components/NewsCard";

import { useDateFilter } from "../context/DateFilterContext";
import { useNewsRegion } from "../context/NewsRegionContext";
import { filterNewsByRegion } from "../utils/filterNewsByRegion";

import { getAllNews } from "../services/newsService";

import {
  FiClock,
  FiGlobe,
  FiTrendingUp,
  FiArrowRight,
  FiAlertCircle,
} from "react-icons/fi";

function Home() {
  const { t, i18n } = useTranslation();

  const { selectedDate } = useDateFilter();
  const { region } = useNewsRegion();

  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Format the date according to the selected website language
  const localeMap = {
    en: "en-IN",
    hi: "hi-IN",
    ta: "ta-IN",
    ml: "ml-IN",
  };

  const currentLanguage = (
    i18n.resolvedLanguage || i18n.language || "en"
  ).split("-")[0];

  const dateLocale = localeMap[currentLanguage] || "en-IN";

  const currentDate = selectedDate
    ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
        dateLocale,
        {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : new Date().toLocaleDateString(dateLocale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });

  // Fetch published news from the API
  useEffect(() => {
    let isMounted = true;

    const fetchNews = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllNews();

        // Supports an array or an object containing articles
        const newsData = Array.isArray(response)
          ? response
          : response?.articles || [];

        if (isMounted) {
          setArticles(newsData);
        }
      } catch (err) {
        console.error("Error fetching news:", err);

        if (isMounted) {
          setError(t("home.loadError"));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      isMounted = false;
    };
  }, [t]);

  // Filter articles according to the selected region
  const filteredArticles = filterNewsByRegion(articles, region);

  // Featured categories
  const featuredCategories = [
    {
      name: t("nav.world"),
      path: "/world",
      description: t("home.worldDescription"),
    },
    {
      name: t("nav.business"),
      path: "/business",
      description: t("home.businessDescription"),
    },
    {
      name: t("nav.technology"),
      path: "/technology",
      description: t("home.technologyDescription"),
    },
  ];

  const isIndia = region === "india";

  return (
    <div
      className="min-h-screen w-full transition-colors duration-300"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      {/* HEADER */}
      <Header />

      {/* BREAKING NEWS */}
      <BreakingNews />

      {/* MAIN CONTENT */}
      <main
        className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12"
        style={{
          backgroundColor: "var(--bg-primary)",
          color: "var(--text-primary)",
        }}
      >
        {/* DATE AND EDITION BAR */}
        <section
          className="flex flex-wrap justify-between items-center gap-3 py-5 border-b"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div
            className="flex items-center gap-2 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            <FiGlobe style={{ color: "var(--accent-color)" }} />

            <span className="font-semibold uppercase tracking-wider">
              {isIndia
                ? t("home.indiaCoverage")
                : t("home.internationalCoverage")}
            </span>
          </div>

          <div
            className="flex items-center gap-3 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            <FiClock />

            <span>{currentDate}</span>

            <span className="hidden sm:block">|</span>

            <span
              className="hidden sm:block font-semibold"
              style={{ color: "var(--accent-color)" }}
            >
              {t("home.digitalEdition")}
            </span>
          </div>
        </section>

        {/* HERO SECTION */}
        <section className="py-14 sm:py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <p
              className="text-xs font-bold uppercase tracking-[4px] mb-5"
              style={{ color: "var(--accent-color)" }}
            >
              {t("home.welcome")}
            </p>

            <h1
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {t("home.heroTitle")}
              <span
                className="block"
                style={{ color: "var(--accent-color)" }}
              >
                {t("home.heroSubtitle")}
              </span>
            </h1>

            <p
              className="text-sm sm:text-base md:text-lg leading-8 mt-7 max-w-2xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              {isIndia
                ? t("home.indiaDescription")
                : t("home.internationalDescription")}
            </p>

            {/* EXPLORE NEWS BUTTON */}
            <button
              type="button"
              onClick={() => navigate("/world")}
              className="mt-9 inline-flex items-center gap-3 text-white px-8 py-3.5 rounded-lg font-bold text-sm cursor-pointer hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              style={{ backgroundColor: "var(--accent-color)" }}
            >
              {t("home.exploreNews")}
              <FiArrowRight />
            </button>
          </div>
        </section>

        {/* FEATURED STORIES */}
        <section
          className="py-12 border-t"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-[3px] mb-2"
                style={{ color: "var(--accent-color)" }}
              >
                {t("home.discover")}
              </p>

              <h2
                className="text-3xl sm:text-4xl font-black"
                style={{ color: "var(--text-primary)" }}
              >
                {t("home.featuredStories")}
              </h2>
            </div>

            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--text-muted)" }}
            >
              {t("home.exploreSections")}
            </span>
          </div>

          {/* CATEGORY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCategories.map((category) => (
              <Link
                to={category.path}
                key={category.path}
                className="group block rounded-xl border p-8 min-h-[210px] flex flex-col justify-between cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                style={{
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-primary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div>
                  <div
                    className="w-10 h-1 rounded-full mb-5 transition-all duration-300 group-hover:w-16"
                    style={{
                      backgroundColor: "var(--accent-color)",
                    }}
                  />

                  <h3
                    className="text-xl font-bold transition-colors duration-300 group-hover:text-[var(--accent-color)]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {category.name}
                  </h3>

                  <p
                    className="text-sm mt-3 leading-6"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {category.description}
                  </p>
                </div>

                <span
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mt-6"
                  style={{ color: "var(--accent-color)" }}
                >
                  {t("home.exploreSection")}

                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* LATEST UPDATES */}
        <section
          className="py-12 border-t"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div className="mb-8">
            <p
              className="text-xs font-bold uppercase tracking-[3px] mb-2"
              style={{ color: "var(--accent-color)" }}
            >
              {t("home.stayUpdated")}
            </p>

            <h2
              className="text-3xl sm:text-4xl font-black"
              style={{ color: "var(--text-primary)" }}
            >
              {t("home.latestUpdates")}
            </h2>

            <p
              className="text-sm mt-2"
              style={{ color: "var(--text-secondary)" }}
            >
              {isIndia
                ? t("home.showingIndiaNews")
                : t("home.showingInternationalNews")}
            </p>
          </div>

          {/* LOADING */}
          {loading ? (
            <div
              className="py-12 text-center"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("home.loadingNews")}
            </div>
          ) : error ? (
            /* ERROR */
            <div className="py-12 text-center">
              <FiAlertCircle
                size={30}
                className="mx-auto mb-3"
                style={{ color: "var(--accent-color)" }}
              />

              <p style={{ color: "var(--text-secondary)" }}>
                {error}
              </p>
            </div>
          ) : filteredArticles.length > 0 ? (
            /* NEWS CARDS */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                />
              ))}
            </div>
          ) : (
            /* EMPTY STATE */
            <div
              className="py-12 text-center rounded-xl border"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <FiGlobe size={35} className="mx-auto mb-4" />

              <h3
                className="text-lg font-bold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {isIndia
                  ? t("home.noIndiaNews")
                  : t("home.noInternationalNews")}
              </h3>

              <p className="text-sm">
                {t("home.noPublishedArticles")}
              </p>
            </div>
          )}
        </section>

        {/* READER FAVORITES */}
        <section
          className="py-12 border-t"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div
            className="rounded-2xl p-8 sm:p-12 md:p-14 border transition-colors duration-300"
            style={{
              backgroundColor: "var(--bg-tertiary)",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="flex items-center gap-3 text-xs font-bold uppercase tracking-[3px] mb-6"
              style={{ color: "var(--accent-color)" }}
            >
              <FiTrendingUp size={18} />
              {t("home.readerFavorites")}
            </div>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-black"
              style={{ color: "var(--text-primary)" }}
            >
              {t("home.exploreMoreStories")}
            </h2>

            <p
              className="text-sm leading-7 mt-5 max-w-2xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("home.readerFavoritesDescription")}
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default Home;


import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  FiSearch,
  FiMenu,
  FiX,
  FiChevronRight,
  FiCloud,
  FiSun,
  FiMoon,
  FiCloudRain,
  FiCloudSnow,
  FiCloudLightning,
  FiWind,
  FiDroplet,
  FiMapPin,
  FiRefreshCw,
} from "react-icons/fi";

import DateFilter from "./DateFilter";
import LanguageSwitcher from "./common/LanguageSwitcher";

import { useTheme } from "../context/ThemeContext";
import { useNewsRegion } from "../context/NewsRegionContext";

const categories = [
  { key: "world", path: "/world" },
  { key: "india", path: "/india" },
  { key: "politics", path: "/politics" },
  { key: "business", path: "/business" },
  { key: "technology", path: "/technology" },
  { key: "sports", path: "/sports" },
  { key: "entertainment", path: "/entertainment" },
  { key: "science", path: "/science" },
  { key: "health", path: "/health" },
  { key: "education", path: "/education" },
  { key: "culture", path: "/culture" },
  { key: "lifestyle", path: "/lifestyle" },
  { key: "opinion", path: "/opinion" },
  { key: "inPictures", path: "/in-pictures" },
  { key: "longform", path: "/longform" },
];

const dateLocales = {
  en: "en-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  ml: "ml-IN",
};

function Header({ onSearch }) {
  const { t, i18n } = useTranslation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [showWeather, setShowWeather] = useState(false);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  const { region, setRegion } = useNewsRegion();

  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const language = (i18n.resolvedLanguage || i18n.language || "en")
    .split("-")[0];

  const currentDate = new Date().toLocaleDateString(
    dateLocales[language] || "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  // Weather condition
  const getWeatherCondition = (code) => {
    if (code === 0) return t("header.weather.clearSky");
    if ([1, 2].includes(code)) return t("header.weather.partlyCloudy");
    if (code === 3) return t("header.weather.overcast");
    if ([45, 48].includes(code)) return t("header.weather.foggy");
    if ([51, 53, 55, 56, 57].includes(code)) {
      return t("header.weather.drizzle");
    }
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
      return t("header.weather.rainy");
    }
    if ([71, 73, 75, 77, 85, 86].includes(code)) {
      return t("header.weather.snowy");
    }
    if ([95, 96, 99].includes(code)) {
      return t("header.weather.thunderstorm");
    }

    return t("header.weather.unknown");
  };

  // Weather icons
  const getWeatherIcon = (code, size = 22) => {
    if (code === 0) return <FiSun size={size} />;

    if ([1, 2, 3, 45, 48].includes(code)) {
      return <FiCloud size={size} />;
    }

    if (
      [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)
    ) {
      return <FiCloudRain size={size} />;
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
      return <FiCloudSnow size={size} />;
    }

    if ([95, 96, 99].includes(code)) {
      return <FiCloudLightning size={size} />;
    }

    return <FiCloud size={size} />;
  };

  // Fetch local weather
  const fetchWeather = () => {
    setWeatherLoading(true);
    setWeatherError("");

    if (!navigator.geolocation) {
      setWeatherError(t("header.weather.geolocationUnsupported"));
      setWeatherLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`
          );

          if (!response.ok) {
            throw new Error(t("header.weather.fetchError"));
          }

          const data = await response.json();

          setWeather({
            temperature: data.current.temperature_2m,
            feelsLike: data.current.apparent_temperature,
            humidity: data.current.relative_humidity_2m,
            windSpeed: data.current.wind_speed_10m,
            precipitation: data.current.precipitation,
            weatherCode: data.current.weather_code,
            isDay: data.current.is_day,
          });
        } catch (error) {
          setWeatherError(
            error.message || t("header.weather.generalError")
          );
        } finally {
          setWeatherLoading(false);
        }
      },
      (error) => {
        if (error.code === 1) {
          setWeatherError(t("header.weather.permissionDenied"));
        } else if (error.code === 2) {
          setWeatherError(t("header.weather.positionUnavailable"));
        } else if (error.code === 3) {
          setWeatherError(t("header.weather.timeout"));
        } else {
          setWeatherError(t("header.weather.locationError"));
        }

        setWeatherLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const handleWeatherClick = () => {
    const nextState = !showWeather;
    setShowWeather(nextState);

    if (nextState && !weather && !weatherLoading) {
      fetchWeather();
    }
  };

  // Search
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) return;

    if (onSearch) {
      onSearch(trimmedSearch);
    }

    setSearch("");
    setSearchOpen(false);
    setMenuOpen(false);
  };

  // Desktop category styling
  const desktopLinkStyle = ({ isActive }) =>
    `flex items-center justify-center whitespace-nowrap shrink-0 px-1.5 lg:px-2 xl:px-2.5 2xl:px-3 py-3 text-[9px] lg:text-[10px] xl:text-[11px] font-bold uppercase tracking-normal transition-colors border-b-[3px] cursor-pointer ${
      isActive
        ? "text-[#a71920] border-[#a71920]"
        : "border-transparent hover:text-[#a71920] hover:border-[#a71920]/40"
    }`;

  // Mobile category styling
  const mobileLinkStyle = ({ isActive }) =>
    `flex items-center justify-between px-4 py-3.5 text-sm font-semibold border-b transition-colors cursor-pointer ${
      isActive
        ? "text-[#a71920] bg-red-50 dark:bg-red-950/30 border-red-100 dark:border-red-900/40"
        : "border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
    }`;

  // Search form
  const SearchForm = ({ mobile = false }) => (
    <form
      onSubmit={handleSearch}
      className={`flex items-center border rounded-sm overflow-hidden focus-within:border-[#a71920] ${
        mobile ? "w-full" : "w-[210px]"
      }`}
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-color)",
      }}
    >
      <input
        type="text"
        placeholder={t("header.searchPlaceholder")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        autoFocus
        className="min-w-0 flex-1 px-3 py-2.5 text-sm outline-none"
        style={{
          backgroundColor: "var(--bg-card)",
          color: "var(--text-primary)",
        }}
      />

      <button
        type="submit"
        aria-label={t("header.submitSearch")}
        className="flex items-center justify-center cursor-pointer w-10 h-10 bg-[#a71920] text-white hover:bg-[#85141a] transition-colors"
      >
        <FiSearch size={17} />
      </button>
    </form>
  );

  return (
    <header
      className="w-full transition-colors duration-300"
      style={{
        backgroundColor: "var(--bg-card)",
        color: "var(--text-primary)",
      }}
    >
      {/* TOP INFORMATION BAR */}
      <div
        className="border-b"
        style={{
          backgroundColor: "var(--bg-tertiary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative min-h-[48px] flex flex-wrap items-center justify-between gap-3 py-2.5">

            {/* LEFT SIDE: DATE AND WEATHER */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              <span
                className="text-[10px] sm:text-xs font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                {currentDate}
              </span>

              <span
                className="hidden sm:block h-4 w-px"
                style={{ backgroundColor: "var(--border-color)" }}
              />

              {/* WEATHER BUTTON */}
              <button
                type="button"
                onClick={handleWeatherClick}
                className="group flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-amber-100 via-orange-100 to-red-100 text-amber-600 border border-orange-200 shadow-sm hover:shadow-md hover:scale-105 transition-all cursor-pointer"
                aria-label={t("header.viewWeather")}
                aria-expanded={showWeather}
              >
                <span className="relative flex items-center justify-center">
                  <FiSun
                    size={19}
                    className="absolute -top-1 -right-1 text-orange-500 group-hover:rotate-45 transition-transform"
                  />
                  <FiCloud
                    size={20}
                    className="relative mt-2 -ml-2 text-slate-600"
                  />
                </span>
              </button>

              <span
                className="hidden sm:block text-[10px] sm:text-[11px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("header.tagline")}
              </span>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center justify-end gap-2 sm:gap-4 ml-auto">

              {/* REGION SELECTOR */}
              <div
                className="flex items-center gap-0.5 p-0.5 rounded-full border w-fit shrink-0"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setRegion("india")}
                  aria-pressed={region === "india"}
                  className={`px-2 sm:px-3 py-1.5 rounded-full text-[9px] sm:text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                    region === "india"
                      ? "bg-[#a71920] text-white shadow-sm"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                  style={
                    region === "india"
                      ? {}
                      : { color: "var(--text-secondary)" }
                  }
                >
                  {t("header.indiaEdition")}
                </button>

                <button
                  type="button"
                  onClick={() => setRegion("international")}
                  aria-pressed={region === "international"}
                  className={`px-2 sm:px-3 py-1.5 rounded-full text-[9px] sm:text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                    region === "international"
                      ? "bg-[#a71920] text-white shadow-sm"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                  style={
                    region === "international"
                      ? {}
                      : { color: "var(--text-secondary)" }
                  }
                >
                  {t("header.internationalEdition")}
                </button>
              </div>

            {/* COMPACT DESKTOP LANGUAGE DROPDOWN */}
<div className="hidden sm:flex items-center shrink-0">
  <LanguageSwitcher />
</div>

              {/* THEME TOGGLE */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  isDark
                    ? t("header.switchLight")
                    : t("header.switchDark")
                }
                title={
                  isDark
                    ? t("header.switchLight")
                    : t("header.switchDark")
                }
                className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full border shadow-sm hover:scale-110 transition-all duration-300 cursor-pointer shrink-0"
                style={{
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-primary)",
                  borderColor: "var(--border-color)",
                }}
              >
                {isDark ? (
                  <FiSun size={17} className="text-amber-500" />
                ) : (
                  <FiMoon size={17} />
                )}
              </button>

              {/* TODAY'S PAPER */}
              <Link
                to="/"
                className="hidden sm:block text-[10px] sm:text-[11px] font-semibold hover:text-[#a71920] whitespace-nowrap"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("header.todaysPaper")}
              </Link>
            </div>

            {/* WEATHER POPUP */}
            {showWeather && (
              <div
                className="absolute left-0 top-full mt-2 z-50 w-[290px] border rounded-md shadow-xl p-4"
                style={{
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-primary)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold">
                    {t("header.localWeather")}
                  </h3>

                  <button
                    type="button"
                    onClick={() => setShowWeather(false)}
                    className="hover:text-[#a71920] cursor-pointer"
                    aria-label={t("common.close")}
                  >
                    <FiX size={18} />
                  </button>
                </div>

                {weatherLoading && (
                  <div
                    className="flex items-center gap-2 py-5 text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <FiRefreshCw className="animate-spin" />
                    {t("header.gettingWeather")}
                  </div>
                )}

                {weatherError && !weatherLoading && (
                  <div className="py-3">
                    <p className="text-sm text-red-600 mb-3">
                      {weatherError}
                    </p>

                    <button
                      type="button"
                      onClick={fetchWeather}
                      className="flex items-center gap-2 text-sm font-semibold text-[#a71920] cursor-pointer"
                    >
                      <FiRefreshCw size={14} />
                      {t("header.tryAgain")}
                    </button>
                  </div>
                )}

                {weather && !weatherLoading && (
                  <>
                    <div
                      className="flex items-center gap-3 border-b pb-4"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      <div className="text-[#a71920]">
                        {getWeatherIcon(weather.weatherCode, 38)}
                      </div>

                      <div>
                        <p className="text-3xl font-bold">
                          {Math.round(weather.temperature)}°C
                        </p>

                        <p
                          className="text-xs mt-1"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {getWeatherCondition(weather.weatherCode)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-4">
                      <div>
                        <p className="text-xs text-gray-500">
                          {t("header.feelsLike")}
                        </p>
                        <p className="text-sm font-bold mt-1">
                          {Math.round(weather.feelsLike)}°C
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          {t("header.humidity")}
                        </p>
                        <p className="flex items-center gap-1 text-sm font-bold mt-1">
                          <FiDroplet className="text-blue-500" />
                          {weather.humidity}%
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          {t("header.windSpeed")}
                        </p>
                        <p className="flex items-center gap-1 text-sm font-bold mt-1">
                          <FiWind />
                          {weather.windSpeed} km/h
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          {t("header.precipitation")}
                        </p>
                        <p className="text-sm font-bold mt-1">
                          {weather.precipitation} mm
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={fetchWeather}
                      className="flex items-center gap-2 mt-4 text-xs font-semibold text-[#a71920] cursor-pointer"
                    >
                      <FiRefreshCw size={13} />
                      {t("header.refreshWeather")}
                    </button>
                  </>
                )}

                <p
                  className="flex items-center gap-1 mt-3 pt-2 border-t text-[10px]"
                  style={{
                    borderColor: "var(--border-color)",
                    color: "var(--text-muted)",
                  }}
                >
                  <FiMapPin size={11} />
                  {t("header.browserLocation")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MASTHEAD */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative flex items-center justify-between py-7 sm:py-9 border-b"
          style={{ borderColor: "var(--border-color)" }}
        >
          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
            style={{ color: "var(--text-primary)" }}
            aria-label={t("header.toggleNavigation")}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={25} /> : <FiMenu size={25} />}
          </button>

          {/* CENTERED DIGITALY HEADING */}
          <Link
            to="/"
            onClick={closeMenu}
            className="absolute left-1/2 -translate-x-1/2 text-center group cursor-pointer"
          >
            <h1
              className="font-serif text-[29px] sm:text-[40px] md:text-[50px] leading-none font-black tracking-[-2px] whitespace-nowrap group-hover:text-[#a71920] transition-colors"
              style={{ color: "var(--text-primary)" }}
            >
              DIGITALY
            </h1>

            <p
              className="text-[8px] sm:text-[10px] font-semibold tracking-[3px] uppercase mt-2.5"
              style={{ color: "var(--text-muted)" }}
            >
              {t("header.tagline")}
            </p>
          </Link>

          {/* DESKTOP SEARCH AND DATE FILTER */}
          <div className="hidden md:flex items-center gap-3 ml-auto relative z-10">
            {searchOpen && <SearchForm />}

            <button
              type="button"
              onClick={() => setSearchOpen((previous) => !previous)}
              className="flex items-center justify-center w-10 h-10 rounded-full cursor-pointer transition-colors"
              style={{ color: "var(--text-primary)" }}
              aria-label={
                searchOpen
                  ? t("header.closeSearch")
                  : t("header.openSearch")
              }
              title={t("header.searchNews")}
            >
              {searchOpen ? <FiX size={20} /> : <FiSearch size={20} />}
            </button>

            <div className="[&_*]:cursor-pointer">
              <DateFilter />
            </div>
          </div>

          {/* MOBILE SEARCH ICON */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(true);
              setSearchOpen((previous) => !previous);
            }}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-md cursor-pointer"
            style={{ color: "var(--text-primary)" }}
            aria-label={t("header.openSearch")}
          >
            <FiSearch size={21} />
          </button>
        </div>
      </div>

      {/* DESKTOP CATEGORY NAVIGATION */}
      <div
        className="border-b-2 border-[#a71920]"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="max-w-[1500px] mx-auto px-1 sm:px-2 lg:px-4">
          <nav className="hidden md:flex w-full flex-nowrap items-center justify-between whitespace-nowrap">
            <NavLink to="/" end className={desktopLinkStyle}>
              {t("nav.home")}
            </NavLink>

            {categories.map((category) => (
              <NavLink
                key={category.path}
                to={category.path}
                className={desktopLinkStyle}
                title={t(`nav.${category.key}`)}
              >
                {t(`nav.${category.key}`)}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* MOBILE CATEGORY NAVIGATION */}
      {menuOpen && (
        <div
          className="md:hidden border-b shadow-lg"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="max-w-[1500px] mx-auto px-4 sm:px-6 py-5">

            {/* MOBILE SEARCH */}
            {searchOpen && (
              <div className="mb-5">
                <SearchForm mobile />
              </div>
            )}
{/* MOBILE LANGUAGE DROPDOWN */}
<div className="sm:hidden mb-5">
  <label
    className="block text-xs font-bold uppercase tracking-wide mb-2"
    style={{ color: "var(--text-secondary)" }}
  >
    {t("header.selectLanguage")}
  </label>

  <div className="w-full">
    <LanguageSwitcher />
  </div>
</div>

            <div className="flex items-center justify-between mb-4">
              <h3
                className="text-xs font-bold uppercase tracking-[2px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("header.exploreSections")}
              </h3>

              <button
                type="button"
                onClick={closeMenu}
                className="cursor-pointer"
                style={{ color: "var(--text-secondary)" }}
                aria-label={t("header.closeNavigation")}
              >
                <FiX size={19} />
              </button>
            </div>

            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
              <NavLink
                to="/"
                end
                onClick={closeMenu}
                className={mobileLinkStyle}
              >
                {t("nav.home")}
                <FiChevronRight />
              </NavLink>

              {categories.map((category) => (
                <NavLink
                  key={category.path}
                  to={category.path}
                  onClick={closeMenu}
                  className={mobileLinkStyle}
                >
                  {t(`nav.${category.key}`)}
                  <FiChevronRight />
                </NavLink>
              ))}
            </nav>

            {/* NEWS ARCHIVE */}
            <div
              className="mt-6 pt-5 border-t"
              style={{ borderColor: "var(--border-color)" }}
            >
              <p
                className="text-xs font-bold mb-4 tracking-wide"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("header.newsArchive")}
              </p>

              <div className="[&_*]:cursor-pointer">
                <DateFilter />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BREAKING NEWS STRIP */}
      <div
        className="border-b"
        style={{
          backgroundColor: "var(--bg-tertiary)",
          borderColor: "var(--border-color)",
        }}
      />
    </header>
  );
}

export default Header;

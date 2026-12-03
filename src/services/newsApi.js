
import axios from "axios";

const API_URL = "https://gnews.io/api/v4";

const API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

const newsApi = axios.create({
  baseURL: API_URL,
  params: {
    apikey: API_KEY,
  },
});

// Convert selected Indian date into an ISO date range.
const getDateRange = (selectedDate) => {
  if (!selectedDate) {
    return {};
  }

  const from = new Date(
    `${selectedDate}T00:00:00+05:30`
  ).toISOString();

  const to = new Date(
    `${selectedDate}T23:59:59.999+05:30`
  ).toISOString();

  return {
    from,
    to,
  };
};

// Get category-wise news for selected date.
export const getTopHeadlines = async (
  category = "general",
  selectedDate = ""
) => {
  try {
const dateRange = getDateRange(selectedDate);

const response = await newsApi.get("/top-headlines", {
  params: {
    category,
    country: "in",
    lang: "en",
    max: 10,
    ...dateRange,
  },
});

    return response.data.articles || [];
  } catch (error) {
    console.error("Get headlines error:", error);
    throw error;
  }
};

// Search news for selected date.
export const searchNews = async (
  query,
  selectedDate = ""
) => {
  try {
    const dateRange = getDateRange(selectedDate);

    const response = await newsApi.get("/search", {
      params: {
        q: query,
        country: "in",
        lang: "en",
        max: 10,
        ...dateRange,
      },
    });

    return response.data.articles || [];
  } catch (error) {
    console.error("Search news error:", error);
    throw error;
  }
};

export default newsApi;


import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const NewsRegionContext = createContext(null);

export function NewsRegionProvider({ children }) {
  const [region, setRegion] = useState(() => {
    return localStorage.getItem("digitaly-news-region") || "india";
  });

  useEffect(() => {
    localStorage.setItem("digitaly-news-region", region);
  }, [region]);

  return (
    <NewsRegionContext.Provider value={{ region, setRegion }}>
      {children}
    </NewsRegionContext.Provider>
  );
}

export function useNewsRegion() {
  const context = useContext(NewsRegionContext);

  if (!context) {
    throw new Error(
      "useNewsRegion must be used inside NewsRegionProvider"
    );
  }

  return context;
}

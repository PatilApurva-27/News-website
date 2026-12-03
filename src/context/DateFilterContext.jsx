
import {
  createContext,
  useContext,
  useState,
} from "react";

const DateFilterContext = createContext(null);

// Get today's date in YYYY-MM-DD format
const getLocalDate = (date) => {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Date Filter Provider
export function DateFilterProvider({ children }) {
  const [selectedDate, setSelectedDate] = useState(() =>
    getLocalDate(new Date())
  );

  return (
    <DateFilterContext.Provider
      value={{
        selectedDate,
        setSelectedDate,
      }}
    >
      {children}
    </DateFilterContext.Provider>
  );
}

// Custom Hook
export function useDateFilter() {
  const context = useContext(DateFilterContext);

  if (!context) {
    throw new Error(
      "useDateFilter must be used inside DateFilterProvider"
    );
  }

  return context;
}


import { useTheme } from "../context/ThemeContext";

import { FiSun, FiMoon } from "react-icons/fi";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex items-center justify-center w-9 h-9 rounded-full border shadow-sm hover:scale-110 transition-all duration-300 cursor-pointer"
      style={{
        backgroundColor: "var(--bg-card)",
        color: "var(--text-primary)",
        borderColor: "var(--border-color)",
      }}
    >
      {isDark ? (
        <FiSun size={19} className="text-amber-500" />
      ) : (
        <FiMoon size={19} />
      )}
    </button>
  );
}

export default ThemeToggle;

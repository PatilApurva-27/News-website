
import { useEffect, useState } from "react";
import {
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiCheck,
} from "react-icons/fi";

import { useDateFilter } from "../context/DateFilterContext";

function DateFilter() {
  const { selectedDate, setSelectedDate } = useDateFilter();

  const [isOpen, setIsOpen] = useState(false);
  const [draftDate, setDraftDate] = useState(selectedDate);

  const getLocalDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayString = getLocalDateString(today);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const yesterdayString = getLocalDateString(yesterday);

  const selectedDateObject = new Date(`${draftDate}T00:00:00`);

  const [currentMonth, setCurrentMonth] = useState(
    selectedDateObject.getMonth()
  );

  const [currentYear, setCurrentYear] = useState(
    selectedDateObject.getFullYear()
  );

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const years = Array.from(
    { length: 11 },
    (_, index) => today.getFullYear() - index
  );

  useEffect(() => {
    if (isOpen) {
      setDraftDate(selectedDate);

      const date = new Date(`${selectedDate}T00:00:00`);

      setCurrentMonth(date.getMonth());
      setCurrentYear(date.getFullYear());
    }
  }, [isOpen, selectedDate]);

  const daysInMonth = new Date(
    currentYear,
    currentMonth + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentYear,
    currentMonth,
    1
  ).getDay();

  const calendarDays = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const isFutureDate = (day) => {
    if (!day) return false;

    const date = new Date(currentYear, currentMonth, day);
    date.setHours(0, 0, 0, 0);

    return date > today;
  };

  const changeMonth = (direction) => {
    const newDate = new Date(currentYear, currentMonth + direction, 1);

    const nextMonthDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    if (newDate > nextMonthDate) return;

    setCurrentMonth(newDate.getMonth());
    setCurrentYear(newDate.getFullYear());
  };

  const selectDate = (dateString) => {
    setDraftDate(dateString);

    const date = new Date(`${dateString}T00:00:00`);

    setCurrentMonth(date.getMonth());
    setCurrentYear(date.getFullYear());
  };

  const selectToday = () => {
    selectDate(todayString);
  };

  const selectYesterday = () => {
    selectDate(yesterdayString);
  };

  const handleMonthChange = (e) => {
    const month = Number(e.target.value);

    const selectedMonthDate = new Date(currentYear, month, 1);
    const latestMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    if (selectedMonthDate <= latestMonth) {
      setCurrentMonth(month);
    }
  };

  const handleYearChange = (e) => {
    const year = Number(e.target.value);

    const selectedMonthDate = new Date(year, currentMonth, 1);
    const latestMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );

    if (selectedMonthDate <= latestMonth) {
      setCurrentYear(year);
    }
  };

  const handleApply = () => {
    setSelectedDate(draftDate);
    setIsOpen(false);
  };

  const handleClose = () => {
    setDraftDate(selectedDate);
    setIsOpen(false);
  };

  const formattedSelectedDate = new Date(
    `${selectedDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const formattedDraftDate = new Date(
    `${draftDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const isPreviousMonthDisabled =
    currentYear === years[years.length - 1] &&
    currentMonth === 0;

  const isNextMonthDisabled =
    currentYear === today.getFullYear() &&
    currentMonth === today.getMonth();

  return (
    <div className="relative inline-block">

      {/* DATE FILTER BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className={`group flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 cursor-pointer ${
          isOpen
            ? "bg-red-50 border-[#a71920] shadow-sm"
            : "bg-white border-gray-200 hover:border-[#a71920] hover:bg-red-50"
        }`}
        aria-expanded={isOpen}
        aria-label="Open news archive date filter"
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-md bg-red-100 text-[#a71920] group-hover:bg-[#a71920] group-hover:text-white transition-colors">
          <FiCalendar size={17} />
        </span>

        <span className="flex flex-col items-start">
          <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">
            News Archive
          </span>

          <span className="text-xs font-bold text-gray-800">
            {formattedSelectedDate}
          </span>
        </span>

        <FiChevronRight
          size={15}
          className={`ml-1 text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-90 text-[#a71920]" : ""
          }`}
        />
      </button>

      {/* CALENDAR POPUP */}
      {isOpen && (
        <>
          {/* DESKTOP AND MOBILE CALENDAR */}
          <div className="absolute right-0 top-full mt-3 z-[100] w-[320px] sm:w-[350px] bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden">

            {/* POPUP HEADER */}
            <div className="bg-gradient-to-r from-[#8f151b] to-[#bd2932] px-5 py-4 text-white">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[2px] text-red-100 font-semibold">
                    DIGITALY
                  </p>

                  <h3 className="text-lg font-bold mt-1">
                    News Archive
                  </h3>

                  <p className="text-xs text-red-100 mt-1">
                    Browse news by date
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
                  aria-label="Close date filter"
                >
                  <FiX size={17} />
                </button>
              </div>
            </div>

            <div className="p-4">

              {/* QUICK DATE SELECTION */}
              <div className="mb-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Quick Select
                </p>

                <div className="grid grid-cols-2 gap-2">

                  <button
                    type="button"
                    onClick={selectToday}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      draftDate === todayString
                        ? "bg-red-50 border-[#a71920] text-[#a71920]"
                        : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-red-50 hover:border-red-200 hover:text-[#a71920]"
                    }`}
                  >
                    <FiCalendar size={14} />
                    Today
                  </button>

                  <button
                    type="button"
                    onClick={selectYesterday}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      draftDate === yesterdayString
                        ? "bg-red-50 border-[#a71920] text-[#a71920]"
                        : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-red-50 hover:border-red-200 hover:text-[#a71920]"
                    }`}
                  >
                    <FiCalendar size={14} />
                    Yesterday
                  </button>

                </div>
              </div>

              {/* MONTH AND YEAR SELECTORS */}
              <div className="flex items-center justify-between gap-2 mb-4">

                <div className="flex items-center gap-2">

                  <select
                    value={currentMonth}
                    onChange={handleMonthChange}
                    className="w-[125px] px-2 py-2 text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#a71920] cursor-pointer"
                    aria-label="Select month"
                  >
                    {monthNames.map((month, index) => {
                      const monthDate = new Date(currentYear, index, 1);
                      const latestMonth = new Date(
                        today.getFullYear(),
                        today.getMonth(),
                        1
                      );

                      return (
                        <option
                          key={month}
                          value={index}
                          disabled={monthDate > latestMonth}
                        >
                          {month}
                        </option>
                      );
                    })}
                  </select>

                  <select
                    value={currentYear}
                    onChange={handleYearChange}
                    className="w-[85px] px-2 py-2 text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#a71920] cursor-pointer"
                    aria-label="Select year"
                  >
                    {years.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>

                </div>

                {/* MONTH NAVIGATION */}
                <div className="flex items-center gap-1">

                  <button
                    type="button"
                    onClick={() => changeMonth(-1)}
                    disabled={isPreviousMonthDisabled}
                    className="flex items-center justify-center w-8 h-8 rounded-lg border border-gray-200 text-gray-600 hover:bg-red-50 hover:text-[#a71920] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Previous month"
                  >
                    <FiChevronLeft size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => changeMonth(1)}
                    disabled={isNextMonthDisabled}
                    className="flex items-center justify-center w-8 h-8 rounded-lg border border-gray-200 text-gray-600 hover:bg-red-50 hover:text-[#a71920] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Next month"
                  >
                    <FiChevronRight size={17} />
                  </button>

                </div>
              </div>

              {/* WEEKDAY HEADINGS */}
              <div className="grid grid-cols-7 mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="text-center text-[10px] font-bold text-gray-400 py-2"
                    >
                      {day}
                    </div>
                  )
                )}
              </div>

              {/* CALENDAR DAYS */}
              <div className="grid grid-cols-7 gap-y-1">

                {calendarDays.map((day, index) => {
                  if (!day) {
                    return (
                      <div key={`empty-${index}`} />
                    );
                  }

                  const date = new Date(
                    currentYear,
                    currentMonth,
                    day
                  );

                  const dateString = getLocalDateString(date);
                  const isSelected = draftDate === dateString;
                  const isToday = todayString === dateString;
                  const isDisabled = isFutureDate(day);

                  return (
                    <button
                      key={dateString}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => selectDate(dateString)}
                      className={`relative mx-auto flex items-center justify-center w-9 h-9 rounded-full text-xs font-semibold transition-all duration-150 ${
                        isDisabled
                          ? "text-gray-300 cursor-not-allowed"
                          : isSelected
                          ? "bg-[#a71920] text-white shadow-md scale-105 cursor-pointer"
                          : isToday
                          ? "bg-red-50 text-[#a71920] border border-red-200 hover:bg-red-100 cursor-pointer"
                          : "text-gray-700 hover:bg-red-50 hover:text-[#a71920] cursor-pointer"
                      }`}
                    >
                      {day}

                      {isToday && !isSelected && (
                        <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#a71920]" />
                      )}
                    </button>
                  );
                })}

              </div>

              {/* SELECTED DATE FOOTER */}
              <div className="mt-4 pt-4 border-t border-gray-100">

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                      Selected Date
                    </p>

                    <p className="text-sm font-bold text-gray-800 mt-1">
                      {formattedDraftDate}
                    </p>
                  </div>

                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-red-50 text-[#a71920]">
                    <FiCalendar size={17} />
                  </span>
                </div>

                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 py-2.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleApply}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#a71920] text-white text-xs font-bold hover:bg-[#85141a] shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <FiCheck size={15} />
                    Apply Date
                  </button>

                </div>
              </div>

            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default DateFilter;

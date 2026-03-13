import React, { useState, useEffect } from "react";
import { addMonths, startOfYear, format } from "date-fns";
import { MiniCalendar } from "./components/MiniCalendar";
import { DetailPanel } from "./components/DetailPanel";

interface Holiday {
  date: string;
  name: string;
}

function App() {
  const currentYear = new Date();
  const startOfCurrentYear = startOfYear(currentYear);
  const months = Array.from({ length: 12 }, (_, i) =>
    addMonths(startOfCurrentYear, i)
  );

  const [holidays, setHolidays] = useState<Record<string, string>>({});
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  useEffect(() => {
    // Fetch holidays from backend
    const fetchHolidays = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/holidays");
        if (response.ok) {
          const data: Holiday[] = await response.json();
          const holidayMap: Record<string, string> = {};
          data.forEach((h) => {
            holidayMap[h.date] = h.name;
          });
          setHolidays(holidayMap);
        }
      } catch (error) {
        console.error("Failed to fetch holidays:", error);
      }
    };

    fetchHolidays();
  }, []);

  const handleAddHoliday = (date: Date, name: string) => {
    const dateStr = format(date, "yyyy-MM-dd");
    // TODO: Save to backend
    setHolidays((prev) => ({ ...prev, [dateStr]: name }));
    alert(`Added holiday: ${name} on ${dateStr} (Local only for now)`);
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 p-2 sm:p-4 overflow-hidden">
      <div className="grid h-full w-full grid-cols-12 gap-2 sm:gap-4">
        {/* Left Side: 12 Month Grid (9 columns) */}
        <div className="col-span-12 md:col-span-9 grid grid-cols-4 grid-rows-3 gap-2 h-full">
          {months.map((month) => (
            <MiniCalendar
              key={month.toISOString()}
              month={month}
              holidays={holidays}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              className="h-full min-h-0"
            />
          ))}
        </div>

        {/* Right Side: Detail Panel (3 columns) */}
        <div className="hidden md:block col-span-3 h-full">
          <DetailPanel
            selectedDate={selectedDate}
            holidays={holidays}
            onAddHoliday={handleAddHoliday}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

import React from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isBefore,
  startOfToday,
  isSaturday,
  isSunday,
  isSameDay,
} from "date-fns";
import { cn } from "@/lib/utils";

interface MiniCalendarProps {
  month: Date;
  className?: string;
  holidays: Record<string, string>; // "YYYY-MM-DD": "Name"
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

export const MiniCalendar: React.FC<MiniCalendarProps> = ({
  month,
  className,
  holidays,
  selectedDate,
  onSelectDate,
}) => {
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const weeks = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = startOfToday();

  return (
    <div
      className={cn(
        "flex flex-col border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm",
        className
      )}
    >
      {/* Header */}
      <div className="bg-cyan-300 text-white font-bold py-1 px-3 text-sm truncate">
        {format(month, "MMMM")}
      </div>

      <div className="p-2 flex-1 flex flex-col min-h-0">
        {/* Days Header */}
        <div className="grid grid-cols-7 mb-1 shrink-0">
          {weeks.map((week) => (
            <div
              key={week}
              className="text-center text-[10px] text-gray-400 font-medium"
            >
              {week}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 flex-1 auto-rows-fr min-h-0">
          {days.map((day) => {
            const dateStr = format(day, "yyyy-MM-dd");
            const isCurrentMonth = isSameMonth(day, monthStart);
            const isTodayDate = isToday(day);
            const isPastDate = isBefore(day, today);
            const isSat = isSaturday(day);
            const isSun = isSunday(day);
            const isHoliday = !!holidays[dateStr];
            const isSelected = isSameDay(day, selectedDate);

            return (
              <div
                key={day.toISOString()}
                onClick={() => onSelectDate(day)}
                title={isHoliday ? holidays[dateStr] : format(day, "PPP")}
                className={cn(
                  "flex items-center justify-center text-[10px] rounded-sm cursor-pointer transition-colors relative",
                  "hover:bg-gray-100",
                  !isCurrentMonth && "text-gray-300",
                  
                  // Default text colors
                  isCurrentMonth && "text-gray-700",
                  isCurrentMonth && isSat && "text-blue-500",
                  isCurrentMonth && (isSun || isHoliday) && "text-red-500 font-medium", // Holidays are red
                  
                  // Past dates (greyed out)
                  isPastDate && "bg-gray-200 text-gray-400",
                  
                  // Today (highlighted)
                  isTodayDate && "bg-cyan-100 text-cyan-600 font-bold ring-1 ring-cyan-300",

                  // Selected (border)
                  isSelected && "ring-2 ring-cyan-500 z-10"
                )}
              >
                {format(day, "d")}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { format } from "date-fns";

interface DetailPanelProps {
  selectedDate: Date;
  holidays: Record<string, string>;
  onAddHoliday: (date: Date, name: string) => void;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({
  selectedDate,
  holidays,
  onAddHoliday,
}) => {
  const dateStr = format(selectedDate, "yyyy-MM-dd");
  const holidayName = holidays[dateStr];

  const handleAddClick = () => {
    const name = window.prompt("Enter holiday name:");
    if (name) {
      onAddHoliday(selectedDate, name);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg">
      <div className="bg-cyan-300 text-white font-bold py-3 px-4 text-lg flex justify-between items-center">
        <span>Detail View</span>
        <button 
          onClick={handleAddClick}
          className="bg-white/20 hover:bg-white/30 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold transition-colors pb-1"
          title="Add Holiday"
        >
          +
        </button>
      </div>
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="space-y-4">
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
            <h3 className="font-semibold text-gray-800 text-lg">
              {format(selectedDate, "yyyy-MM-dd")} ({format(selectedDate, "EEEE")})
            </h3>
            
            {holidayName ? (
              <div className="mt-3 p-2 bg-red-50 text-red-600 rounded border border-red-100 font-medium flex items-center gap-2">
                <span>🔴</span> {holidayName}
              </div>
            ) : (
              <p className="text-sm text-gray-500 mt-2">
                No events scheduled for this day.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

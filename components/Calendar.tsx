import React, { useState, useMemo } from 'react';
import { DiaryEntry } from '../types';

interface CalendarProps {
  entries: DiaryEntry[];
  onSelectDate: (dateStr: string) => void;
  selectedDateStr?: string;
  className?: string;
  onClose?: () => void;
}

export const Calendar: React.FC<CalendarProps> = ({ 
  entries, 
  onSelectDate, 
  selectedDateStr,
  className = "",
  onClose
}) => {
  // Initialize with current date or selected date
  const [viewDate, setViewDate] = useState(() => {
    if (selectedDateStr) {
      const [y, m] = selectedDateStr.split('-').map(Number);
      return new Date(y, m - 1, 1);
    }
    return new Date();
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  // Helper to change months
  const changeMonth = (delta: number) => {
    setViewDate(new Date(year, month + delta, 1));
  };

  // Calendar Logic
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun
  
  // Adjust for Monday start if desired, but Standard US (Sun start) is often easier for generic calendars. 
  // Let's stick to standard grid.

  // Optimization: Set of dates with entries
  const entryDates = useMemo(() => new Set(entries.map(e => e.id)), [entries]);

  // Generate grid days
  const days = [];
  // Empty slots for previous month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  // Days of current month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const monthNames = ["January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"];

  return (
    <div className={`bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-6 w-[320px] text-gray-800 ${className}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={() => changeMonth(-1)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-800"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
        </button>
        
        <div className="text-center">
            <h2 className="font-serif text-lg font-semibold tracking-wide text-gray-800">
                {monthNames[month]}
            </h2>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest">{year}</p>
        </div>

        <button 
          onClick={() => changeMonth(1)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-800"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-2">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
            <div key={d} className="text-center text-[10px] text-gray-400 font-bold font-sans">
                {d}
            </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, idx) => {
            if (day === null) return <div key={`empty-${idx}`} />;
            
            // Format YYYY-MM-DD
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasEntry = entryDates.has(dateStr);
            const isSelected = selectedDateStr === dateStr;
            const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();

            return (
                <button
                    key={dateStr}
                    onClick={() => hasEntry && onSelectDate(dateStr)}
                    disabled={!hasEntry}
                    className={`
                        relative h-9 w-9 flex flex-col items-center justify-center rounded-full transition-all duration-300
                        ${isSelected ? 'bg-gray-800 text-white shadow-lg' : ''}
                        ${!isSelected && hasEntry ? 'hover:bg-gray-100 text-gray-700 cursor-pointer' : ''}
                        ${!isSelected && !hasEntry ? 'text-gray-300 cursor-default' : ''}
                    `}
                >
                    <span className={`text-xs font-medium ${isToday && !isSelected ? 'text-blue-500 font-bold' : ''}`}>{day}</span>
                    
                    {/* Entry Indicator Dot */}
                    {hasEntry && !isSelected && (
                        <span className="absolute bottom-1.5 w-1 h-1 bg-gray-400 rounded-full"></span>
                    )}
                </button>
            );
        })}
      </div>

      {/* Close Button (Mobile primarily) */}
      {onClose && (
        <button 
            onClick={onClose}
            className="mt-6 w-full py-2 text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-gray-600 border-t border-gray-100 transition-colors"
        >
            Close View
        </button>
      )}
    </div>
  );
};
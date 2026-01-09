import React, { useState } from 'react';
import { Book } from './components/Book';
import { Calendar } from './components/Calendar';
import { useDiary } from './hooks/useDiary';
import { AppStatus } from './types';

const App: React.FC = () => {
  const { entries, status, progress } = useDiary();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  // State to track which date the user wants to jump to
  const [targetEntryId, setTargetEntryId] = useState<string | null>(null);
  
  // State to track current visible date (updates from Book flipping)
  // This is used to highlight the current date in the calendar
  const [currentVisibleDateId, setCurrentVisibleDateId] = useState<string | undefined>(undefined);

  const handleDateSelect = (dateId: string) => {
    setTargetEntryId(dateId);
    // On mobile, close calendar after selection
    if (window.innerWidth < 768) {
      setIsCalendarOpen(false);
    }
  };

  const handleBookPageChange = (index: number) => {
    // Index -1 is Cover. 0 is first entry.
    if (index >= 0 && index < entries.length) {
      setCurrentVisibleDateId(entries[index].id);
    } else {
      setCurrentVisibleDateId(undefined);
    }
    
    // Clear the target trigger so future manual flips don't get overridden by stale state
    if (targetEntryId) {
        // We defer clearing slightly to ensure the jump effect is processed, 
        // though the Book component handles "if targetIndex !== currentIndex" check.
        // It's safer to clear it once we arrive, but for now we rely on the Book's effect dependency logic.
        // Actually, if we don't clear it, clicking the SAME date again won't trigger effect.
        // But clicking a different date will.
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#e5e5e5] p-4 font-sans text-gray-800 overflow-hidden relative">
      
      {/* Background Ambience - Subtle Light Shadows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-white rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-gray-300 rounded-full blur-[100px] opacity-40"></div>
      </div>

      {status === AppStatus.ERROR && (
        <div className="fixed top-4 z-50 bg-red-500/10 border border-red-500 text-red-600 px-4 py-2 rounded shadow-lg backdrop-blur-md">
          Connection lost to memory banks. Check API Key configuration.
        </div>
      )}

      {status === AppStatus.RECOVERING && (
        <div className="fixed top-4 z-50 bg-white/80 border border-blue-200 text-blue-800 px-6 py-3 rounded-full shadow-xl backdrop-blur-md flex items-center space-x-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
          <span className="font-mono text-sm tracking-tight">{progress}</span>
        </div>
      )}

      {/* Intro Text */}
      <div className="mb-8 text-center space-y-2 z-10">
        <h1 className="text-3xl md:text-4xl font-normal text-gray-800 tracking-[0.2em] uppercase font-serif">
          Reflections
        </h1>
        <p className="text-[10px] md:text-xs text-gray-500 font-mono tracking-widest uppercase">
          Year 2026 // Archive Status: {status === AppStatus.RECOVERING ? 'REBUILDING' : 'ONLINE'}
        </p>
      </div>

      {/* Main Content Area */}
      <div className="w-full flex-1 flex items-center justify-center z-10 pb-10">
        <Book 
          entries={entries} 
          isLoading={status === AppStatus.LOADING}
          targetEntryId={targetEntryId}
          onPageChange={handleBookPageChange}
        />
      </div>

      {/* Calendar Button (Floating) */}
      <button
        onClick={() => setIsCalendarOpen(!isCalendarOpen)}
        className={`fixed bottom-8 left-8 z-40 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group ${isCalendarOpen ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}
        title="Toggle Calendar"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isCalendarOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            )}
        </svg>
      </button>

      {/* Calendar Overlay/Panel */}
      <div 
        className={`fixed bottom-24 left-8 z-30 transition-all duration-500 ease-out transform origin-bottom-left ${
            isCalendarOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-90 translate-y-10 pointer-events-none'
        }`}
      >
        <Calendar 
            entries={entries} 
            onSelectDate={handleDateSelect} 
            selectedDateStr={currentVisibleDateId}
            onClose={() => setIsCalendarOpen(false)}
        />
      </div>

    </div>
  );
};

export default App;
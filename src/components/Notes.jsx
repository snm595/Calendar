import { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';

export default function Notes({ darkMode, currentDate }) {
  const [notes, setNotes] = useState('');
  const textareaRef = useRef(null);
  const lastMonth = useRef(null);

  // Get month-specific storage key
  const getMonthKey = () => `wall-calendar-notes-${format(currentDate, 'yyyy-MM')}`;

  // Load notes from localStorage on mount or when month changes
  useEffect(() => {
    const monthKey = getMonthKey();
    const currentMonth = format(currentDate, 'yyyy-MM');
    
    console.log('Loading notes for month:', monthKey);
    const savedNotes = localStorage.getItem(monthKey);
    console.log('Found saved notes:', savedNotes);
    
    // Only clear notes if month actually changed
    if (lastMonth.current && lastMonth.current !== currentMonth) {
      console.log('Month changed from', lastMonth.current, 'to', currentMonth);
      if (savedNotes) {
        setNotes(savedNotes);
      } else {
        setNotes('');
      }
    } else if (!lastMonth.current) {
      // Initial load
      console.log('Initial load, setting notes:', savedNotes || '');
      setNotes(savedNotes || '');
    }
    
    lastMonth.current = currentMonth;
  }, [currentDate]);

  // Save notes to localStorage on change (but not on initial load)
  useEffect(() => {
    if (lastMonth.current) { // Only save after initial load
      const monthKey = getMonthKey();
      console.log('Saving notes for month:', monthKey, 'Content:', notes);
      localStorage.setItem(monthKey, notes);
    }
  }, [notes, currentDate]);

  return (
    <div className="flex flex-col h-full" id="notes-section">
      {/* Notes header */}
      <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-6 ${
        darkMode ? 'text-gray-500' : 'text-gray-400'
      }`}>
        Notes
      </h3>

      {/* Lined textarea */}
      <div className="relative flex-1 min-h-[200px] md:min-h-[350px]">
        <textarea
          ref={textareaRef}
          id="notes-textarea"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Start writing..."
          className={`
            note-lines w-full h-full resize-none
            bg-transparent border-none outline-none
            text-sm leading-[32px] pt-0 px-1
            placeholder:italic font-medium
            ${darkMode
              ? 'text-gray-200 placeholder:text-gray-700'
              : 'text-gray-800 placeholder:text-gray-300'
            }
          `}
          aria-label="Calendar notes"
        />
        {/* Left margin line */}
        <div className={`absolute top-0 bottom-0 left-0 w-px ${
          darkMode ? 'bg-rose-900/40' : 'bg-rose-100'
        }`} />
      </div>

      {/* Save indicator */}
      <div className={`mt-4 text-[10px] font-bold tracking-tight flex items-center gap-1.5 uppercase opacity-40 ${
        darkMode ? 'text-gray-500' : 'text-gray-400'
      }`}>
        <svg className="w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Saved Locally
      </div>
    </div>
  );
}

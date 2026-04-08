import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isAfter,
  isBefore,
  addMonths,
  subMonths,
} from 'date-fns';
import DateCell from './DateCell';
import EventModal from './EventModal';

const EVENTS_STORAGE_KEY = 'wall-calendar-events';

export default function Calendar({ darkMode, currentDate, setCurrentDate }) {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [events, setEvents] = useState([]);
  const [modalDate, setModalDate] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load events from localStorage
  useEffect(() => {
    try {
      console.log('=== Loading Events ===');
      const saved = localStorage.getItem(EVENTS_STORAGE_KEY);
      console.log('Raw localStorage value:', saved);
      
      if (saved) {
        const parsedEvents = JSON.parse(saved);
        console.log('Parsed events:', parsedEvents);
        setEvents(parsedEvents);
      } else {
        console.log('No saved events found in localStorage');
      }
      
      setIsLoaded(true);
      console.log('Events loaded, isLoaded set to true');
    } catch (e) {
      console.error('Failed to load events:', e);
      setIsLoaded(true);
    }
  }, []);

  // Save events to localStorage (only after initial load)
  useEffect(() => {
    if (isLoaded) {
      console.log('=== Saving Events ===');
      console.log('Current events:', events);
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
      console.log('Events saved to localStorage');
    }
  }, [events, isLoaded]);

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const days = [];
    let day = calStart;
    while (day <= calEnd) {
      days.push(day);
      day = addDays(day, 1);
    }
    return days;
  }, [currentDate]);

  // Clear selection when month changes to avoid confusion
  useEffect(() => {
    setStartDate(null);
    setEndDate(null);
  }, [currentDate.getMonth(), currentDate.getFullYear()]);

  // Build a lookup map for events by date key
  const eventsByDate = useMemo(() => {
    const map = {};
    events.forEach((ev) => {
      if (!map[ev.date]) map[ev.date] = [];
      map[ev.date].push(ev);
    });
    return map;
  }, [events]);

  // Handle date click - implements exact range selection logic
  const handleDateClick = (date) => {
    if (!startDate || (startDate && endDate)) {
      // First click -> sets start date
      setStartDate(date);
      setEndDate(null);
    } else {
      if (isBefore(date, startDate)) {
        // If second click is before start -> reset start to that date
        setStartDate(date);
        setEndDate(null);
      } else if (isSameDay(date, startDate)) {
        // If same date clicked twice -> treat as single-day range
        setEndDate(date);
      } else {
        // Second click -> sets end date
        setEndDate(date);
      }
    }
  };

  // Double click / long press opens event modal
  const handleDateDoubleClick = useCallback((date) => {
    setModalDate(date);
  }, []);

  // Handle adding event for selected range
  const handleAddRangeEvent = useCallback(() => {
    if (startDate && endDate) {
      // Create a temporary date for the modal (use start date)
      setModalDate(startDate);
    }
  }, [startDate, endDate]);

  // Event CRUD
  const handleSaveEvent = useCallback((event) => {
    console.log('=== handleSaveEvent Called ===');
    console.log('Event to save:', event);
    setEvents((prev) => {
      const newEvents = [...prev, event];
      console.log('New events array:', newEvents);
      return newEvents;
    });
  }, []);

  const handleDeleteEvent = useCallback((eventId) => {
    console.log('=== handleDeleteEvent Called ===');
    console.log('Event ID to delete:', eventId);
    setEvents((prev) => {
      const newEvents = prev.filter((e) => e.id !== eventId);
      console.log('Events after deletion:', newEvents);
      return newEvents;
    });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalDate(null);
  }, []);

  // Check if a date is in the selected range
  const isInRange = (date) => {
    if (!startDate || !endDate) return false;
    return isAfter(date, startDate) && isBefore(date, endDate);
  };

  const today = new Date();
  const weekdays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const goToPrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const goToToday = () => {
    setCurrentDate(new Date());
    setStartDate(null);
    setEndDate(null);
  };

  const clearSelection = () => {
    setStartDate(null);
    setEndDate(null);
  };

  return (
    <div className="flex flex-col h-full" id="calendar-section">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-1.5">
          <button
            id="prev-month-btn"
            onClick={goToPrevMonth}
            className={`p-2.5 rounded-xl transition-all duration-300 ${
              darkMode
                ? 'hover:bg-gray-800 text-gray-400 hover:text-white border border-transparent hover:border-gray-700'
                : 'hover:bg-gray-50 text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-200'
            }`}
            aria-label="Previous month"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            id="next-month-btn"
            onClick={goToNextMonth}
            className={`p-2.5 rounded-xl transition-all duration-300 ${
              darkMode
                ? 'hover:bg-gray-800 text-gray-400 hover:text-white border border-transparent hover:border-gray-700'
                : 'hover:bg-gray-50 text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-200'
            }`}
            aria-label="Next month"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="today-btn"
            onClick={goToToday}
            className={`text-[10px] md:text-xs px-4 py-2 rounded-full font-bold tracking-widest uppercase transition-all duration-300 ${
              darkMode
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200 shadow-sm'
            }`}
          >
            Today
          </button>
          {(startDate || endDate) && (
            <button
              id="clear-selection-btn"
              onClick={clearSelection}
              className={`text-[10px] md:text-xs px-4 py-2 rounded-full font-bold tracking-widest uppercase transition-all duration-300 ${
                darkMode
                  ? 'bg-primary-950/40 text-primary-400 hover:bg-primary-900/60 border border-primary-900/50'
                  : 'bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200 shadow-sm'
              }`}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {weekdays.map((day, i) => (
          <div
            key={day}
            className={`text-center text-[10px] font-black tracking-[0.2em] py-2 ${
              i >= 5
                ? (darkMode ? 'text-rose-400' : 'text-rose-600')
                : (darkMode ? 'text-gray-500' : 'text-gray-400')
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date, index) => {
          const dateKey = format(date, 'yyyy-MM-dd');
          const dateEvents = eventsByDate[dateKey] || [];
          return (
            <DateCell
              key={index}
              date={date}
              isCurrentMonth={isSameMonth(date, currentDate)}
              isToday={isSameDay(date, today) && isSameMonth(currentDate, today)}
              isStartDate={startDate && isSameDay(date, startDate)}
              isEndDate={endDate && isSameDay(date, endDate)}
              isInRange={isInRange(date)}
              events={dateEvents}
              onClick={handleDateClick}
              onDoubleClick={handleDateDoubleClick}
              darkMode={darkMode}
            />
          );
        })}
      </div>

      {/* Selection info */}
      {startDate && (
        <div className={`mt-4 pt-3 border-t text-xs ${
          darkMode ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-500'
        }`}>
          <div className="flex items-center gap-2 flex-wrap mb-3">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-primary-600 inline-block" />
              {format(startDate, 'MMM d, yyyy')}
            </span>
            {endDate && !isSameDay(startDate, endDate) && (
              <>
                <span>to</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-primary-600 inline-block" />
                  {format(endDate, 'MMM d, yyyy')}
                </span>
              </>
            )}
          </div>
          
          {/* Add Event for Range button */}
          {startDate && endDate && !isSameDay(startDate, endDate) && (
            <button
              id="add-range-event-btn"
              onClick={handleAddRangeEvent}
              className={`w-full py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 ${
                darkMode
                  ? 'bg-primary-600/20 text-primary-400 hover:bg-primary-600/30 border border-primary-600/30'
                  : 'bg-primary-50 text-primary-600 hover:bg-primary-100 border border-primary-200'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add Event for Selected Period
              </span>
            </button>
          )}
        </div>
      )}

      {/* Event Modal */}
      {modalDate && (
        <EventModal
          date={modalDate}
          events={events}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
          onClose={handleCloseModal}
          darkMode={darkMode}
          startDate={startDate}
          endDate={endDate}
        />
      )}
    </div>
  );
}

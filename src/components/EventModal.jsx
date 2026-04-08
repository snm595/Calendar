import { useState, useEffect, useRef } from 'react';
import { format, addDays, isBefore, isSameDay } from 'date-fns';

export default function EventModal({ date, events, onSave, onDelete, onClose, darkMode, startDate, endDate }) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const inputRef = useRef(null);
  const modalRef = useRef(null);

  const colors = [
    { value: '#3b82f6', name: 'Blue' },
    { value: '#10b981', name: 'Green' },
    { value: '#f59e0b', name: 'Amber' },
    { value: '#ef4444', name: 'Red' },
    { value: '#8b5cf6', name: 'Purple' },
    { value: '#ec4899', name: 'Pink' },
  ];

  useEffect(() => {
    // Focus input on mount
    setTimeout(() => inputRef.current?.focus(), 100);

    // Close on Escape
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    console.log('=== EventModal handleSubmit Called ===');
    console.log('Title:', title.trim());
    console.log('Time:', time || null);
    console.log('Color:', color);
    console.log('Date:', format(date, 'yyyy-MM-dd'));
    console.log('isRangeEvent:', startDate && endDate && !isSameDay(startDate, endDate));

    // Check if this is a range event
    if (startDate && endDate && !isSameDay(startDate, endDate)) {
      // Create events for all dates in the range
      let currentDate = new Date(startDate);
      while (isBefore(currentDate, endDate) || isSameDay(currentDate, endDate)) {
        const event = {
          id: `${Date.now()}-${format(currentDate, 'yyyy-MM-dd')}`,
          title: title.trim(),
          time: time || null,
          color,
          date: format(currentDate, 'yyyy-MM-dd'),
        };
        console.log('Calling onSave with range event:', event);
        onSave(event);
        currentDate = addDays(currentDate, 1);
      }
    } else {
      // Single date event
      const event = {
        id: Date.now().toString(),
        title: title.trim(),
        time: time || null,
        color,
        date: format(date, 'yyyy-MM-dd'),
      };
      console.log('Calling onSave with single event:', event);
      onSave(event);
    }

    setTitle('');
    setTime('');
    setColor('#3b82f6');
  };

  const dateEvents = events.filter(
    (ev) => ev.date === format(date, 'yyyy-MM-dd')
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={handleBackdropClick}
      id="event-modal-backdrop"
    >
      <div
        ref={modalRef}
        className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 scale-100 ${
          darkMode
            ? 'bg-gray-800 ring-1 ring-white/10'
            : 'bg-white ring-1 ring-gray-200'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={`Events for ${format(date, 'MMMM d, yyyy')}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700"
          style={{ borderColor: darkMode ? '#374151' : '#e5e7eb' }}
        >
          <div>
            <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {startDate && endDate && !isSameDay(startDate, endDate) 
                ? 'Event for Selected Period' 
                : format(date, 'EEEE')
              }
            </h3>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {startDate && endDate && !isSameDay(startDate, endDate)
                ? `${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d, yyyy')}`
                : format(date, 'MMMM d, yyyy')
              }
            </p>
          </div>
          <button
            id="close-event-modal"
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
            }`}
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Existing events */}
        {dateEvents.length > 0 && (
          <div className="px-6 py-3 max-h-48 overflow-y-auto"
            style={{ borderBottom: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}` }}
          >
            <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
              darkMode ? 'text-gray-500' : 'text-gray-400'
            }`}>
              Events ({dateEvents.length})
            </p>
            <div className="space-y-2">
              {dateEvents.map((event) => (
                <div
                  key={event.id}
                  className={`group flex items-center gap-3 p-2.5 rounded-xl transition-all ${
                    darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: event.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${
                      darkMode ? 'text-gray-200' : 'text-gray-800'
                    }`}>
                      {event.title}
                    </p>
                    {event.time && (
                      <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        {event.time}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => onDelete(event.id)}
                    className={`opacity-0 group-hover:opacity-100 p-1.5 rounded-lg transition-all ${
                      darkMode
                        ? 'hover:bg-red-900/50 text-red-400'
                        : 'hover:bg-red-50 text-red-400'
                    }`}
                    aria-label={`Delete event: ${event.title}`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add event form */}
        <form onSubmit={handleSubmit} className="px-6 py-4">
          <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>
            Add Event
          </p>

          {/* Title input */}
          <input
            ref={inputRef}
            id="event-title-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event title..."
            className={`w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all border ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-500 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30'
                : 'bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30'
            }`}
          />

          {/* Time + Color row */}
          <div className="flex items-center gap-3 mt-3">
            <input
              id="event-time-input"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={`flex-1 px-4 py-2.5 rounded-xl text-sm outline-none transition-all border ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-primary-500'
                  : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-primary-500'
              }`}
            />

            {/* Color picker */}
            <div className="flex gap-1.5">
              {colors.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setColor(c.value)}
                  className={`w-6 h-6 rounded-full transition-all ${
                    color === c.value ? 'ring-2 ring-offset-2 scale-110' : 'hover:scale-110'
                  }`}
                  style={{
                    backgroundColor: c.value,
                    ringColor: c.value,
                    '--tw-ring-offset-color': darkMode ? '#1f2937' : '#ffffff',
                  }}
                  aria-label={`Color: ${c.name}`}
                />
              ))}
            </div>
          </div>

          {/* Submit button */}
          <button
            id="add-event-btn"
            type="submit"
            disabled={!title.trim()}
            className={`w-full mt-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              title.trim()
                ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/25 active:scale-[0.98]'
                : darkMode
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {startDate && endDate && !isSameDay(startDate, endDate)
              ? 'Add Event to All Selected Days'
              : 'Add Event'
            }
          </button>
        </form>
      </div>
    </div>
  );
}

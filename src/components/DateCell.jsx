import { isWeekend } from 'date-fns';

export default function DateCell({
  date,
  isCurrentMonth,
  isToday,
  isStartDate,
  isEndDate,
  isInRange,
  events = [],
  onClick,
  onDoubleClick,
  darkMode,
}) {
  const weekend = isWeekend(date);
  const dayNumber = date.getDate();
  const hasEvents = events.length > 0;

  const handleClick = () => {
    if (isCurrentMonth) {
      onClick(date);
    }
  };

  const handleDoubleClick = (e) => {
    e.preventDefault();
    if (isCurrentMonth && onDoubleClick) {
      onDoubleClick(date);
    }
  };

  // Build class names
  let cellClasses = `
    relative flex flex-col items-center justify-center
    w-full aspect-square rounded-lg cursor-pointer
    text-sm font-medium transition-all duration-200 ease-out
    select-none
  `;

  if (!isCurrentMonth) {
    cellClasses += darkMode
      ? ' text-gray-600 cursor-default'
      : ' text-gray-300 cursor-default';
  } else if (isStartDate || isEndDate) {
    cellClasses += ' bg-primary-600 text-white shadow-lg shadow-primary-500/30 scale-105 date-select-animation z-10';
  } else if (isInRange) {
    cellClasses += darkMode
      ? ' bg-primary-900/50 text-primary-200 range-animation'
      : ' bg-primary-100 text-primary-700 range-animation';
  } else if (isToday) {
    cellClasses += darkMode
      ? ' ring-2 ring-primary-400 text-primary-300 font-bold'
      : ' ring-2 ring-primary-500 text-primary-600 font-bold';
  } else if (weekend) {
    cellClasses += darkMode
      ? ' text-red-400'
      : ' text-weekend';
  } else {
    cellClasses += darkMode
      ? ' text-gray-200'
      : ' text-text-primary';
  }

  if (isCurrentMonth && !isStartDate && !isEndDate) {
    cellClasses += darkMode
      ? ' hover:bg-gray-700/50'
      : ' hover:bg-gray-100';
  }

  // Limit displayed dots to 3
  const displayEvents = events.slice(0, 3);

  return (
    <div className="relative group">
      <button
        id={`date-cell-${date.toISOString().split('T')[0]}`}
        className={cellClasses}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        disabled={!isCurrentMonth}
        aria-label={`${isCurrentMonth ? 'Select' : ''} ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${hasEvents ? `, ${events.length} event${events.length > 1 ? 's' : ''}` : ''}`}
        aria-pressed={isStartDate || isEndDate}
      >
        {/* Range connector backgrounds */}
        {isInRange && (
          <span className={`absolute inset-0 rounded-lg ${darkMode ? 'bg-primary-900/30' : 'bg-primary-50'}`} />
        )}
        {isStartDate && (
          <span className={`absolute inset-y-0 right-0 w-1/2 ${darkMode ? 'bg-primary-900/30' : 'bg-primary-50'} ${isEndDate ? 'hidden' : ''}`} />
        )}
        {isEndDate && !isStartDate && (
          <span className={`absolute inset-y-0 left-0 w-1/2 ${darkMode ? 'bg-primary-900/30' : 'bg-primary-50'}`} />
        )}

        <span className="relative z-10">{dayNumber}</span>

        {/* Event indicator dots */}
        {hasEvents && isCurrentMonth && (
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5 z-10">
            {displayEvents.map((ev, i) => (
              <span
                key={i}
                className="w-1 h-1 rounded-full"
                style={{
                  backgroundColor: (isStartDate || isEndDate)
                    ? 'rgba(255,255,255,0.8)'
                    : ev.color,
                }}
              />
            ))}
            {events.length > 3 && (
              <span className={`text-[6px] leading-none ${
                (isStartDate || isEndDate) ? 'text-white/80' : darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>+</span>
            )}
          </div>
        )}

        {/* Today indicator dot (only if no events) */}
        {isToday && !isStartDate && !isEndDate && !hasEvents && (
          <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
            darkMode ? 'bg-primary-400' : 'bg-primary-500'
          }`} />
        )}
      </button>

      {/* Event hover tooltip */}
      {hasEvents && isCurrentMonth && (
        <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 rounded-lg shadow-lg border z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none min-w-[150px] ${
          darkMode 
            ? 'bg-gray-800 border-gray-700 text-gray-200' 
            : 'bg-white border-gray-200 text-gray-800'
        }`}>
          <div className="text-xs font-semibold mb-1">
            {events.length} event{events.length > 1 ? 's' : ''}
          </div>
          <div className="space-y-1">
            {events.slice(0, 3).map((event, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span 
                  className="w-2 h-2 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: event.color }}
                />
                <span className="truncate">{event.title}</span>
              </div>
            ))}
            {events.length > 3 && (
              <div className="text-xs italic opacity-70">
                +{events.length - 3} more...
              </div>
            )}
          </div>
          {/* Tooltip arrow */}
          <div className={`absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 rotate-45 ${
            darkMode ? 'bg-gray-800 border-r border-b border-gray-700' : 'bg-white border-r border-b border-gray-200'
          }`} />
        </div>
      )}
    </div>
  );
}

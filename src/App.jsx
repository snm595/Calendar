import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Calendar from './components/Calendar';
import Notes from './components/Notes';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [scale, setScale] = useState(1);

  // Calculate scale based on viewport
  useEffect(() => {
    const calculateScale = () => {
      const calendarHeight = 950; // Total height including nail and loop
      const calendarWidth = 920;  // max-w-4xl (896px) + some horizontal margin

      const viewportHeight = window.innerHeight * 0.95;
      const viewportWidth = window.innerWidth * 0.95;

      const heightScale = viewportHeight / calendarHeight;
      const widthScale = viewportWidth / calendarWidth;

      const newScale = Math.min(1, heightScale, widthScale);
      setScale(newScale);

      // Set CSS variable
      document.documentElement.style.setProperty('--scale', newScale.toString());
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);
    return () => window.removeEventListener('resize', calculateScale);
  }, []);

  // Clear notes when month changes
  useEffect(() => {
    const currentMonth = format(currentDate, 'yyyy-MM');
    const savedMonth = localStorage.getItem('wall-calendar-current-month');

    if (savedMonth && savedMonth !== currentMonth) {
      // Month changed, clear the notes
      localStorage.removeItem('wall-calendar-notes');
    }

    // Save current month
    localStorage.setItem('wall-calendar-current-month', currentMonth);
  }, [currentDate]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark bg-gray-950' : 'bg-gradient-to-br from-gray-100 via-gray-50 to-blue-50'
      }`}>
      {/* Background pattern */}
      <div className="fixed inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${darkMode ? '#fff' : '#000'} 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative max-w-4xl mx-auto px-3 sm:px-4 py-2 md:py-4 h-screen flex items-start justify-center pt-8 sm:pt-10">
        {/* Dark mode toggle */}
        <div className="fixed top-4 right-4 z-50">
          <button
            id="dark-mode-toggle"
            onClick={toggleDarkMode}
            className={`group flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${darkMode
                ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700 shadow-lg shadow-gray-900/50'
                : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md shadow-gray-200/50'
              }`}
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
          >
            {darkMode ? (
              <svg className="w-4 h-4 transition-transform group-hover:rotate-45" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>
            ) : (
              <svg className="w-4 h-4 transition-transform group-hover:-rotate-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            )}
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>

        {/* Hanging assembly: nail -> thread -> calendar */}
        <div className="flex flex-col items-center" style={{
          transform: 'scale(var(--scale, 1))',
          transformOrigin: 'top center'
        }}>

          {/* Nail and Loop Assembly */}
          <div className="nail-loop-assembly">
            {/* The wire loop hanging from the nail - Back Part (behind card) */}
            <div className="hanging-loop-container-back">
              <svg className="hanging-loop-svg" viewBox="0 0 40 80" preserveAspectRatio="xMidYMid meet">
                <path 
                  d="M 20 4 C 20 4, 30 15, 33 40" 
                  fill="none" 
                  stroke={darkMode ? '#333' : '#555'} 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M 7 40 C 10 15, 20 4, 20 4" 
                  fill="none" 
                  stroke={darkMode ? '#333' : '#555'} 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                />
              </svg>
            </div>

            {/* The wire loop hanging from the nail - Front Part (in front of card) */}
            <div className="hanging-loop-container-front">
              <svg className="hanging-loop-svg" viewBox="0 0 40 80" preserveAspectRatio="xMidYMid meet">
                {/* 3D Wire Shadow on Card */}
                <path 
                  d="M 33 40 C 35 60, 25 72, 20 72 C 15 72, 5 60, 7 40" 
                  fill="none" 
                  stroke="rgba(0,0,0,0.15)" 
                  strokeWidth="3.5" 
                  transform="translate(1, 1)"
                />
                {/* Main wire loop - Front */}
                <path 
                  d="M 33 40 C 35 60, 25 72, 20 72 C 15 72, 5 60, 7 40" 
                  fill="none" 
                  stroke={darkMode ? '#444' : '#666'} 
                  strokeWidth="2.8" 
                  strokeLinecap="round" 
                />
                {/* Metallic Highlight */}
                <path 
                  d="M 32 40 C 33 55, 25 68, 20 68" 
                  fill="none" 
                  stroke={darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.4)'} 
                  strokeWidth="1.2" 
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* The nail hammered into the wall - on top of the wire */}
            <div className="wall-nail" id="wall-nail">
              <svg width="40" height="40" viewBox="0 0 40 40" className="nail-svg">
                <defs>
                  <radialGradient id="nailMetalGrad" cx="40%" cy="35%" r="60%">
                    <stop offset="0%" stopColor={darkMode ? '#aaa' : '#ccc'} />
                    <stop offset="30%" stopColor={darkMode ? '#888' : '#aaa'} />
                    <stop offset="70%" stopColor={darkMode ? '#555' : '#777'} />
                    <stop offset="100%" stopColor={darkMode ? '#333' : '#555'} />
                  </radialGradient>
                  <filter id="nailBlur"><feGaussianBlur stdDeviation="0.8" /></filter>
                </defs>
                {/* Subtle wall shadow from nail */}
                <ellipse cx="21" cy="20" rx="9" ry="4" fill="rgba(0,0,0,0.2)" filter="url(#nailBlur)" />
                {/* Nail head */}
                <circle cx="20" cy="18" r="8" fill="url(#nailMetalGrad)" stroke={darkMode ? '#333' : '#555'} strokeWidth="0.5" />
                {/* Inner detail for 3D effect */}
                <circle cx="20" cy="18" r="5" fill="none" stroke={darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)'} strokeWidth="0.3" />
                {/* Specular highlight */}
                <circle cx="16" cy="14" r="1.5" fill="white" opacity="0.3" filter="url(#nailBlur)" />
              </svg>
            </div>
          </div>

          
          {/* Calendar card hanging from thread */}
          <div 
            className={`rounded-xl sm:rounded-2xl transition-all duration-500 w-full max-w-full sm:max-w-4xl ${
              darkMode
                ? 'bg-surface-dark shadow-2xl shadow-black/50 ring-1 ring-white/5'
                : 'bg-surface shadow-2xl shadow-gray-300/40 ring-1 ring-gray-200/50'
            }`}
            style={{
              transformOrigin: 'top center'
            }}
          >
            {/* Top hanging bar like the reference */}
            <div className={`h-6 w-full rounded-t-2xl border-b flex items-center justify-center relative translate-y-[-1px] ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-200'
              }`}>
              {/* Realistic Grommet/Eyelet */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg width="24" height="24" viewBox="0 0 24 24" className="overflow-visible">
                  <defs>
                    <radialGradient id="grommetMetal" cx="45%" cy="35%" r="60%">
                      <stop offset="0%" stopColor={darkMode ? '#d1d5db' : '#f3f4f6'} />
                      <stop offset="40%" stopColor={darkMode ? '#9ca3af' : '#d1d5db'} />
                      <stop offset="70%" stopColor={darkMode ? '#4b5563' : '#6b7280'} />
                      <stop offset="100%" stopColor={darkMode ? '#1f2937' : '#374151'} />
                    </radialGradient>
                    <filter id="grommetShadow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.3" />
                    </filter>
                    <filter id="innerHoleShadow">
                      <feFlood floodColor="black" floodOpacity="0.6" />
                      <feComposite operator="out" in2="SourceGraphic" />
                      <feGaussianBlur stdDeviation="1.5" />
                      <feComposite operator="atop" in2="SourceGraphic" />
                    </filter>
                  </defs>

                  {/* Outer shadow on paper */}
                  <circle cx="12" cy="12.5" r="7" fill="black" opacity="0.1" filter="blur(1px)" />

                  {/* Main Grommet Ring */}
                  <circle
                    cx="12"
                    cy="12"
                    r="6.5"
                    fill="url(#grommetMetal)"
                    stroke={darkMode ? '#374151' : '#9ca3af'}
                    strokeWidth="0.5"
                  />

                  {/* Inner bevel ring */}
                  <circle
                    cx="12"
                    cy="12"
                    r="4.5"
                    fill="none"
                    stroke={darkMode ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.1)'}
                    strokeWidth="1"
                  />

                  {/* The actual hole */}
                  <circle cx="12" cy="12" r="3.5" fill={darkMode ? '#0a0f1a' : '#222'} filter="url(#innerHoleShadow)" />

                  {/* Top highlight for 3D effect */}
                  <path
                    d="M 8 9 A 5 5 0 0 1 16 9"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.75"
                    strokeLinecap="round"
                    opacity="0.2"
                  />
                </svg>
              </div>

              {/* Side rivets (improved) */}
              <div className="absolute left-10 w-2 h-2 rounded-full shadow-sm" style={{ background: 'radial-gradient(circle at 30% 30%, #9ca3af, #4b5563)' }} />
              <div className="absolute right-10 w-2 h-2 rounded-full shadow-sm" style={{ background: 'radial-gradient(circle at 30% 30%, #9ca3af, #4b5563)' }} />
            </div>
            {/* Hero Image Section */}
            <div className="relative h-64 md:h-80 overflow-hidden" id="hero-section">
              <img
                src="/hero.png"
                alt="Mountain landscape at golden hour"
                className="w-full h-full object-cover"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

              {/* Geometric accent shapes like the reference */}
              <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
                {/* White triangle from left */}
                <div className={`absolute bottom-0 left-0 w-[45%] h-full ${darkMode ? 'bg-surface-dark' : 'bg-surface'
                  }`} style={{ clipPath: 'polygon(0 100%, 0 20%, 100% 100%)' }} />
                {/* Blue accent band */}
                <div className="absolute bottom-0 right-0 w-[70%] h-[80%] bg-gradient-to-r from-primary-500 to-primary-600"
                  style={{ clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
                />
                {/* White triangle overlay on blue */}
                <div className={`absolute bottom-0 left-[20%] w-[35%] h-[60%] ${darkMode ? 'bg-surface-dark' : 'bg-surface'
                  }`} style={{ clipPath: 'polygon(0 100%, 50% 0%, 100% 100%)' }} />
              </div>

              {/* Month & Year overlay */}
              <div className="absolute bottom-4 right-6 md:right-10 text-right z-10">
                <div className="text-white/90 text-lg md:text-xl font-light tracking-widest">
                  {format(currentDate, 'yyyy')}
                </div>
                <div className="text-white font-display text-3xl md:text-5xl font-bold tracking-wide uppercase">
                  {format(currentDate, 'MMMM')}
                </div>
              </div>
            </div>

            {/* Content Section: Notes + Calendar */}
            <div className={`p-5 md:p-8 ${darkMode ? 'bg-surface-dark' : 'bg-surface'}`}>
              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Notes - Left side */}
                <div className={`md:w-[280px] flex-shrink-0 order-2 md:order-1 pb-4 md:pb-0 md:pr-8 md:border-r ${darkMode ? 'border-gray-700' : 'border-gray-200'
                  }`}>
                  <Notes darkMode={darkMode} currentDate={currentDate} />
                </div>

                {/* Calendar - Right side */}
                <div className="flex-1 order-1 md:order-2">
                  <Calendar darkMode={darkMode} currentDate={currentDate} setCurrentDate={setCurrentDate} />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className={`text-center mt-4 text-xs ${darkMode ? 'text-gray-600' : 'text-gray-400'
            }`}>
            Wall Calendar &middot; {format(currentDate, 'yyyy')}
          </div>
        </div>{/* end hanging assembly */}
      </div>
    </div>
  );
}

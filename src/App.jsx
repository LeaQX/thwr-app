import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import landmarks from './landmarks';
import LandmarkPage from './LandmarkPage';
import PixelBackground from './PixelBackground';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'bukit', label: 'Bukits' },
  { key: 'lata', label: 'Rivers & Latas' },
  { key: 'denai', label: 'Trails (Denai)' },
  { key: 'gunung', label: 'Gunung' },
  { key: 'pos', label: 'Posts' },
];

const TYPE_COLORS = {
  bukit: '#5B7F3A',   // forest green
  lata: '#0284C7',    // water blue
  denai: '#B5651D',   // trail amber/brown
  gunung: '#7C3AED',  // mountain purple
  pos: '#004D46',     // checkpoint dark teal
};

function MapHome() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(landmarks[0]);
  const navigate = useNavigate();

     return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <PixelBackground />
            {/* Header */}
       <header className="relative z-10 bg-[#004d46] text-white px-6 py-4 flex items-center justify-between shadow-md">
        <div>
          <h1 className="text-xl font-bold tracking-wide">
            Tengku Hassanal Wildlife Reserve
          </h1>
          <p className="text-xs text-emerald-100 mt-0.5">
            Interactive Reserve Map
          </p>
        </div>
        <span className="text-xs bg-emerald-800/60 px-3 py-1 rounded-full">
          Ecotourism Prototype
        </span>
      </header>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto p-6 gap-6">
        {/* LEFT: Map + filters */}
        <div className="flex-1">
          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-4">
            {FILTERS.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 ${
                  filter === f.key
                    ? 'bg-[#004d46] text-white border-[#004d46] shadow-md'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-[#004d46]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Map container — floating outline shadow */}
          <div className="relative w-full">
            <img
              src="/map.png"
              alt="Reserve map"
              draggable={false}
              className="w-full h-auto block select-none"
              style={{
                filter:
                  'drop-shadow(0 18px 24px rgba(0, 77, 70, 0.28)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.18))',
              }}
            />

            {/* Pins */}
            {landmarks.map(lm => {
              const isVisible = filter === 'all' || lm.type === filter;
              const isSelected = selected?.id === lm.id;

              return (
                <button
                  key={lm.id}
                  onClick={() => isVisible && setSelected(lm)}
                  title={lm.name}
                  style={{
                    left: `${lm.x}%`,
                    top: `${lm.y}%`,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 focus:outline-none transition-all duration-500 ease-out ${
                    isVisible
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-50 -translate-y-3'
                  }`}
                >
                  {/* Floating ground shadow */}
                  <span
                    className={`absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-2 rounded-full bg-black/35 blur-[3px] transition-all duration-300 ease-out ${
                      isSelected
                        ? 'w-8 h-2 opacity-70 group-hover:w-9 group-hover:opacity-80'
                        : 'w-6 h-2 opacity-40 group-hover:w-8 group-hover:opacity-70'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Pin body */}
                  <span
                    style={{
                      background: TYPE_COLORS[lm.type] || '#004d46',
                    }}
                    className={`relative flex items-center justify-center w-9 h-9 rounded-full text-white text-sm transition-all duration-300 ease-out ${
                      isSelected
                        ? 'ring-4 ring-amber-300 scale-110 -translate-y-1.5 shadow-[0_10px_15px_-4px_rgba(0,0,0,0.45)]'
                        : 'ring-2 ring-white shadow-[0_6px_10px_-2px_rgba(0,0,0,0.35)] group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:shadow-[0_12px_16px_-4px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    📍
                  </span>
                </button>
              );
            })}

            {/* Legend inside map */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-2 rounded-lg text-xs flex flex-wrap gap-4 shadow-md">
              {Object.entries(TYPE_COLORS).map(([type, color]) => (
                <span key={type} className="flex items-center gap-1.5 capitalize">
                  <span
                    className="inline-block w-3 h-3 rounded-full"
                    style={{ background: color }}
                  />
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Side panel */}
        <aside className="w-full lg:w-80 bg-white rounded-2xl shadow-[0_12px_30px_-10px_rgba(0,0,0,0.15)] border border-stone-200 p-6 flex flex-col transition-all duration-300">
          {selected ? (
            <>
              <span className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
                {selected.type}
              </span>
              <h2 className="text-2xl font-bold text-stone-800 mt-1">
                {selected.name}
              </h2>
              <p className="text-stone-600 mt-2 text-sm leading-relaxed">
                {selected.summary}
              </p>

              <button
                onClick={() => navigate(`/landmark/${selected.id}`)}
                className="mt-5 w-full bg-[#004d46] hover:bg-[#003b35] text-white py-2.5 px-4 rounded-xl font-semibold text-sm transition-all duration-300 shadow hover:shadow-lg"
              >
                View full details →
              </button>

              <hr className="my-5 border-stone-200" />

              <p className="text-sm text-stone-500 leading-relaxed">
                {selected.background}
              </p>
            </>
          ) : (
            <p className="text-stone-500 text-sm">Select a pin on the map.</p>
          )}
        </aside>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MapHome />} />
      <Route path="/landmark/:id" element={<LandmarkPage />} />
    </Routes>
  );
}
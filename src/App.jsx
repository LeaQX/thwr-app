import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import landmarks from './landmarks';
import LandmarkPage from './LandmarkPage';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'trail', label: 'Trails' },
  { key: 'facility', label: 'Facilities' },
  { key: 'viewpoint', label: 'Viewpoints' },
];

const TYPE_COLORS = {
  trail: '#166534',      // green
  facility: '#004d46',   // dark teal
  viewpoint: '#b45309',  // amber
};

function MapHome() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(landmarks[0]);
  const navigate = useNavigate();

  const visible = landmarks.filter(
    lm => filter === 'all' || lm.type === filter
  );

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col">
      {/* Header */}
      <header className="bg-[#004d46] text-white px-6 py-4 flex items-center justify-between shadow-md">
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
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto p-6 gap-6">
        {/* LEFT: Map + filters */}
        <div className="flex-1">
          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-4">
            {FILTERS.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
                  filter === f.key
                    ? 'bg-[#004d46] text-white border-[#004d46]'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-[#004d46]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

                    {/* Map container with deep shadow */}
          <div className="relative bg-white rounded-2xl border border-stone-300/80 overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35),0_12px_25px_-10px_rgba(0,77,70,0.25)] hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.45)] transition-shadow duration-300">
            <img
              src="/map.png"
              alt="Reserve map"
              className="w-full h-auto block select-none drop-shadow-sm"
              draggable={false}
            />

            {/* Pins */}
            {visible.map(lm => {
              const isSelected = selected?.id === lm.id;
              return (
                <button
                  key={lm.id}
                  onClick={() => setSelected(lm)}
                  title={lm.name}
                  style={{
                    left: `${lm.x}%`,
                    top: `${lm.y}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 focus:outline-none"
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

                  {/* Pin body (lifts up on hover / selection) */}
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
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-2 rounded-lg text-xs flex gap-4 shadow-md">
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
        <aside className="w-full lg:w-80 bg-white rounded-2xl shadow-[0_12px_30px_-10px_rgba(0,0,0,0.15)] border border-stone-200 p-6 flex flex-col">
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
                className="mt-5 w-full bg-[#004d46] hover:bg-[#003b35] text-white py-2.5 px-4 rounded-xl font-semibold text-sm transition shadow"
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
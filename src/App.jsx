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
    <div className="min-h-screen bg-stone-50 flex flex-col">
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

          {/* Map container */}
          <div className="relative bg-white rounded-2xl shadow-lg border border-stone-200 overflow-hidden">
            <img
              src="/map.png"
              alt="Reserve map"
              className="w-full h-auto block"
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
                    background: TYPE_COLORS[lm.type] || '#004d46',
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full text-white flex items-center justify-center text-sm shadow-lg transition-transform hover:scale-110 ${
                    isSelected ? 'ring-4 ring-amber-300 scale-110' : 'ring-2 ring-white'
                  }`}
                >
                  📍
                </button>
              );
            })}

            {/* Legend inside map */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-2 rounded-lg text-xs flex gap-4 shadow">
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
        <aside className="w-full lg:w-80 bg-white rounded-2xl shadow-lg border border-stone-200 p-6 flex flex-col">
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
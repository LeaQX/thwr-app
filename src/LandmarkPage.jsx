import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import QRCode from 'react-qr-code';
import landmarks from './landmarks';

const TABS = ['Background', 'Gallery', 'Location', 'Booking'];

export default function LandmarkPage() {
  const { id } = useParams();
  const lm = landmarks.find(l => l.id === id);
  const [tab, setTab] = useState('Background');

  if (!lm) {
    return (
      <div className="p-10 text-center">
        <p className="text-stone-600">Landmark not found.</p>
        <Link to="/" className="text-[#004d46] underline mt-4 inline-block">
          ← Back to map
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-[#004d46] text-white px-6 py-4 shadow-md">
        <div className="max-w-3xl mx-auto">
          <Link to="/" className="text-emerald-100 text-sm hover:text-white">
            ← Back to map
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-6">
          <span className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
            {lm.type}
          </span>
          <h1 className="text-3xl font-bold text-stone-800 mt-1 mb-6">
            {lm.name}
          </h1>

          {/* Tabs */}
          <div className="flex gap-2 border-b border-stone-200 pb-4 mb-6 overflow-x-auto">
            {TABS.map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition whitespace-nowrap ${
                  tab === t
                    ? 'bg-[#004d46] text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Background Tab */}
          {tab === 'Background' && (
            <div className="space-y-4">
              <p className="text-stone-700 leading-relaxed">{lm.background}</p>
              {lm.activities?.length > 0 && (
                <div className="pt-2">
                  <h3 className="text-sm font-semibold text-stone-700 mb-2">
                    Activities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {lm.activities.map((act, i) => (
                      <span
                        key={i}
                        className="text-xs bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-full"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Gallery Tab */}
          {tab === 'Gallery' && (
            lm.gallery?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lm.gallery.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${lm.name} photo ${i + 1}`}
                    className="rounded-xl w-full h-48 object-cover shadow"
                  />
                ))}
              </div>
            ) : (
              <div className="p-10 bg-stone-100 rounded-xl text-center text-stone-500 text-sm">
                Photos coming soon.
              </div>
            )
          )}

          {/* Location Tab */}
          {tab === 'Location' && (
            <div className="space-y-3 text-stone-700 text-sm">
              {lm.location?.access && (
                <p>
                  <strong>How to get here:</strong> {lm.location.access}
                </p>
              )}
              {lm.location?.nearby?.length > 0 && (
                <p>
                  <strong>Nearby:</strong> {lm.location.nearby.join(', ')}
                </p>
              )}
            </div>
          )}

          {/* Booking Tab */}
          {tab === 'Booking' && (
            lm.booking?.required ? (
              <div className="text-center p-6 bg-stone-100 rounded-xl">
                <p className="text-stone-700 text-sm mb-4">
                  Scan this QR code with your phone to open the booking form:
                </p>
                <div className="bg-white p-4 inline-block rounded-xl shadow">
                  <QRCode value={lm.booking.url} size={200} />
                </div>
                <p className="mt-4 text-sm text-stone-600">
                  Or{' '}
                  <a
                    href={lm.booking.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#004d46] font-semibold underline"
                  >
                    tap here to open the form
                  </a>
                </p>
                <div className="mt-4 text-sm text-stone-600 space-y-1">
                  <p><strong>Price:</strong> {lm.booking.price}</p>
                  <p><strong>Hours:</strong> {lm.booking.hours}</p>
                </div>
              </div>
            ) : (
              <p className="text-stone-700">
                No booking required for this location. Just show up!
              </p>
            )
          )}
        </div>
      </main>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { deals } from '@/data/content';

export default function Deals() {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [resetKey, setResetKey] = useState(0);

  const prev = () => {
    setCurrent(c => (c - 1 + deals.length) % deals.length);
    setResetKey(k => k + 1);
  };

  const next = () => {
    setCurrent(c => (c + 1) % deals.length);
    setResetKey(k => k + 1);
  };

  // Auto-advance; resets whenever user manually navigates
  useEffect(() => {
    if (deals.length <= 1) return;
    const timer = setInterval(() => setCurrent(c => (c + 1) % deals.length), 4000);
    return () => clearInterval(timer);
  }, [resetKey]);

  // Keyboard controls for lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') setLightbox(l => l !== null ? (l - 1 + deals.length) % deals.length : null);
      if (e.key === 'ArrowRight') setLightbox(l => l !== null ? (l + 1) % deals.length : null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox]);

  if (deals.length === 0) return null;

  const prevIdx = (current - 1 + deals.length) % deals.length;
  const nextIdx = (current + 1) % deals.length;
  const showSides = deals.length > 1;

  return (
    <section id="deals" className="scroll-mt-48 py-16 bg-gradient-to-b from-amber-50/40 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl tracking-wide text-center mb-12 uppercase text-gray-900">Our Deals</h2>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={prev}
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition"
            aria-label="Previous deal"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex items-center gap-3 sm:gap-5 flex-1 justify-center overflow-hidden">
            {/* Previous peek */}
            {showSides && (
              <div
                className="hidden sm:block w-1/4 flex-shrink-0 opacity-40 hover:opacity-60 cursor-pointer transition-opacity"
                onClick={() => { setCurrent(prevIdx); setResetKey(k => k + 1); }}
              >
                <div className="h-64 bg-gray-100 rounded-sm overflow-hidden shadow">
                  <img src={deals[prevIdx].image} alt={deals[prevIdx].title} className="w-full h-full object-contain" />
                </div>
              </div>
            )}

            {/* Current (main) */}
            <div
              className="flex-1 sm:w-2/4 flex-shrink-0 cursor-pointer group relative"
              onClick={() => setLightbox(current)}
            >
              <div className="h-80 sm:h-96 bg-gray-100 rounded-sm overflow-hidden shadow-lg">
                <img
                  key={current}
                  src={deals[current].image}
                  alt={deals[current].title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/15 rounded-sm">
                <Expand className="w-8 h-8 text-white drop-shadow" />
              </div>
              {deals[current].title && (
                <p className="text-center mt-3 text-sm tracking-wide text-gray-700">{deals[current].title}</p>
              )}
            </div>

            {/* Next peek */}
            {showSides && (
              <div
                className="hidden sm:block w-1/4 flex-shrink-0 opacity-40 hover:opacity-60 cursor-pointer transition-opacity"
                onClick={() => { setCurrent(nextIdx); setResetKey(k => k + 1); }}
              >
                <div className="h-64 bg-gray-100 rounded-sm overflow-hidden shadow">
                  <img src={deals[nextIdx].image} alt={deals[nextIdx].title} className="w-full h-full object-contain" />
                </div>
              </div>
            )}
          </div>

          <button
            onClick={next}
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition"
            aria-label="Next deal"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Dot indicators */}
        {deals.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {deals.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); setResetKey(k => k + 1); }}
                className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-gray-800' : 'bg-gray-300'}`}
                aria-label={`Go to deal ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition"
            onClick={(e) => { e.stopPropagation(); setLightbox(l => l !== null ? (l - 1 + deals.length) % deals.length : null); }}
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <img
            src={deals[lightbox].image}
            alt={deals[lightbox].title}
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition"
            onClick={(e) => { e.stopPropagation(); setLightbox(l => l !== null ? (l + 1) % deals.length : null); }}
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>

          {deals[lightbox].title && (
            <p className="absolute bottom-6 left-0 right-0 text-center text-white text-sm tracking-wide">
              {deals[lightbox].title}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { masterclasses } from '@/data/content';

export default function Classes() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') setLightbox(i => i !== null ? (i - 1 + masterclasses.length) % masterclasses.length : null);
      if (e.key === 'ArrowRight') setLightbox(i => i !== null ? (i + 1) % masterclasses.length : null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox]);

  return (
    <section id="classes" className="scroll-mt-48 py-16 bg-gradient-to-b from-amber-50/60 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl tracking-wide text-center mb-12 uppercase text-gray-900">Classes</h2>

        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16 mb-16">
          {/* Poster */}
          <div className="w-full lg:w-1/2 flex-shrink-0">
            <img
              src="/images/classes.jpg"
              alt="Classes poster"
              className="w-full rounded-sm shadow-lg object-contain"
            />
          </div>

          {/* Text */}
          <div className="w-full lg:w-1/2 space-y-6 text-gray-700">
            <h3 className="text-xl tracking-wide uppercase text-gray-900">
              Sewing Classes
            </h3>
            <p className="text-sm leading-relaxed">
              Join us for hands-on classes. Perfect for beginners and anyone who is passionate about sewing.
            </p>
            <ul className="text-sm space-y-2">
              <li><span className="font-semibold uppercase tracking-wide">When:</span> Mon - Fri 9am - 9pm in group batches</li>
              <li><span className="font-semibold uppercase tracking-wide">Where:</span> Contact me for my home address</li>
            </ul>
            <p className="text-sm leading-relaxed">
              For bookings and enquiries, reach out to me on my <a href="#contact" className="underline hover:text-gray-900 transition">mobile</a> or Whatsapp.
            </p>
          </div>
        </div>

        {/* Masterclass grid */}
        <h3 className="text-xl tracking-wide text-center uppercase text-gray-800 mb-3">What You'll Learn</h3>
        <p className="text-center text-gray-500 text-sm tracking-wide mb-8">Click any guide to view the full step-by-step</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {masterclasses.map((mc, i) => (
            <button key={i} onClick={() => setLightbox(i)} className="group text-left focus:outline-none">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm shadow-sm border border-gray-100 bg-gray-50">
                <img
                  src={mc.image}
                  alt={mc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <Expand className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow" />
                </div>
              </div>
              <p className="mt-2 text-xs tracking-wide uppercase text-center text-gray-700">{mc.title}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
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
            onClick={(e) => { e.stopPropagation(); setLightbox(i => i !== null ? (i - 1 + masterclasses.length) % masterclasses.length : null); }}
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <div className="flex flex-col items-center gap-4" onClick={e => e.stopPropagation()}>
            <img
              src={masterclasses[lightbox].image}
              alt={masterclasses[lightbox].title}
              className="max-w-[85vw] max-h-[85vh] object-contain rounded-sm shadow-2xl"
            />
            <p className="text-white text-sm tracking-widest uppercase">{masterclasses[lightbox].title}</p>
          </div>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition"
            onClick={(e) => { e.stopPropagation(); setLightbox(i => i !== null ? (i + 1) % masterclasses.length : null); }}
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      )}
    </section>
  );
}



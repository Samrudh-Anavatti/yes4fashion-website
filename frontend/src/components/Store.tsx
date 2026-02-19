import { storeInfo } from '@/data/content';

export default function Store() {
  return (
    <section id="store" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl tracking-wide text-center mb-16 uppercase text-gray-900">Visit Our Store</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-sm overflow-hidden shadow-md border border-gray-100">
            <img src={storeInfo.image} alt="Yes4Fashion Store" className="w-full h-full object-cover" />
          </div>
          <div className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-sm p-10 shadow-sm border border-gray-100">
            <h3 className="text-xl tracking-wide mb-8 uppercase text-gray-900">Yes4Fashion</h3>
            <div className="space-y-6 text-gray-700">
              <p className="leading-relaxed text-sm">{storeInfo.description}</p>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-3">Address</p>
                {storeInfo.address.map((line, i) => (
                  <p key={i} className="text-sm">{line}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-3">Store Hours</p>
                {storeInfo.hours.map((line, i) => (
                  <p key={i} className="text-sm">{line}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

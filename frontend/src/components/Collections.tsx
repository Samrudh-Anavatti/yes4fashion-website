import { Link } from 'react-router';
import type { Product } from '@/data/content';
import ProductCard from './ProductCard';

interface CollectionsProps {
  featured: Product[];
}

export default function Collections({ featured }: CollectionsProps) {
  return (
    <section id="collections" className="scroll-mt-48 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl tracking-wide text-center mb-4 uppercase text-gray-900">Our Collections</h2>
        <p className="text-center text-gray-500 text-sm tracking-wide mb-14">Women's Saree · Women's Blouse · Women's Sets · Men's · Kids'</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featured.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/collection"
            className="inline-block text-xs tracking-wider uppercase px-10 py-3 border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition rounded-sm"
          >
            View Full Collection
          </Link>
        </div>
      </div>
    </section>
  );
}


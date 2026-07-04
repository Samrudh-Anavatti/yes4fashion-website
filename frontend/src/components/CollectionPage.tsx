import { useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import type { ProductCategory } from '@/data/content';
import ProductCard from './ProductCard';
import Header from './Header';
import Footer from './Footer';

interface CollectionPageProps {
  title: string;
  gradient: string;
  categories: ProductCategory[];
}

export default function CollectionPage({ title, gradient, categories }: CollectionPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header linkToHome />

      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm tracking-wide uppercase text-gray-700 hover:text-primary transition mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl tracking-wide text-center uppercase text-gray-900">{title}</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-32 last:mb-16">
              <div className="relative mb-12">
                <div className={`absolute inset-0 ${category.gradient ?? gradient} opacity-40 h-32 -z-10`} />
                <h2
                  className="text-2xl tracking-wide text-center py-8 uppercase"
                  style={{ color: category.color }}
                >
                  {category.name}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {category.items.map((item, index) => (
                  <ProductCard key={index} product={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

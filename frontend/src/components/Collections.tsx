import { Link } from 'react-router';
import type { Product } from '@/data/content';
import ProductCard from './ProductCard';

interface CategoryProps {
  title: string;
  titleColor: string;
  gradient: string;
  products: Product[];
  link: string;
  buttonStyle: 'primary' | 'secondary' | 'custom';
  buttonColor?: string;
  className?: string;
}

function Category({ title, titleColor, gradient, products, link, buttonStyle, buttonColor, className }: CategoryProps) {
  const buttonClasses =
    buttonStyle === 'primary'
      ? 'border-primary text-primary hover:bg-primary hover:text-white'
      : buttonStyle === 'secondary'
        ? 'border-secondary text-secondary hover:bg-secondary hover:text-white'
        : '';

  return (
    <div className={className}>
      <div className="relative mb-12">
        <div className={`absolute inset-0 ${gradient} opacity-40 h-32 -z-10`} />
        <div className="flex items-center justify-center gap-6 py-8">
          <h3 className="text-2xl tracking-wide uppercase" style={{ color: titleColor }}>
            {title}
          </h3>
          <Link
            to={link}
            className={`text-xs tracking-wider uppercase px-6 py-2 border-2 transition rounded-sm ${buttonClasses}`}
            style={
              buttonStyle === 'custom' && buttonColor
                ? { borderColor: buttonColor, backgroundColor: buttonColor, color: 'white' }
                : undefined
            }
            onMouseOver={
              buttonStyle === 'custom' && buttonColor
                ? (e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = buttonColor;
                  }
                : undefined
            }
            onMouseOut={
              buttonStyle === 'custom' && buttonColor
                ? (e) => {
                    e.currentTarget.style.backgroundColor = buttonColor;
                    e.currentTarget.style.color = 'white';
                  }
                : undefined
            }
          >
            View More
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
}

interface CollectionsProps {
  womensWear: Product[];
  mensWear: Product[];
  kidsWear: Product[];
}

export default function Collections({ womensWear, mensWear, kidsWear }: CollectionsProps) {
  return (
    <section id="collections" className="scroll-mt-48 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl tracking-wide text-center mb-20 uppercase text-gray-900">Our Collections</h2>

        <Category
          title="Women's Wear"
          titleColor="#8B1A1A"
          gradient="bg-gradient-to-r from-rose-100 via-red-50 to-amber-50"
          products={womensWear}
          link="/womens-wear"
          buttonStyle="custom"
          buttonColor="#8B1A1A"
          className="mb-32"
        />

        <Category
          title="Men's Wear"
          titleColor="#8B6914"
          gradient="bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-50"
          products={mensWear}
          link="/mens-wear"
          buttonStyle="custom"
          buttonColor="#8B6914"
          className="mb-32"
        />

        <Category
          title="Kids' Wear"
          titleColor="#A63030"
          gradient="bg-gradient-to-r from-red-100 via-pink-50 to-yellow-50"
          products={kidsWear}
          link="/kids-wear"
          buttonStyle="custom"
          buttonColor="#A63030"
          className="mb-16"
        />
      </div>
    </section>
  );
}

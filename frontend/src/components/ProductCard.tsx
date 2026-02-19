import type { Product } from '@/data/content';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[3/4] overflow-hidden rounded-sm mb-4 bg-white shadow-sm border border-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <h4 className="mb-2 text-sm tracking-wide uppercase text-gray-900">{product.title}</h4>
      <p className="text-xs text-gray-600 leading-relaxed">{product.description}</p>
    </div>
  );
}

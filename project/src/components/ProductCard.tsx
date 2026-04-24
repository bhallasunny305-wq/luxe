import { useState } from 'react';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const badgeColors: Record<string, string> = {
  New: 'bg-emerald-500',
  Sale: 'bg-red-500',
  Hot: 'bg-amber-500',
  Limited: 'bg-slate-900',
};

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const { addItem } = useCart();
  const [wishlist, setWishlist] = useState(false);
  const [added, setAdded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, product.sizes[0], product.colors[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100 hover:border-slate-200 hover:-translate-y-1"
      onClick={() => onClick(product)}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4] bg-slate-100">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
            <div className="text-center">
              <ShoppingBag size={40} className="text-slate-300 mx-auto mb-2" />
              <p className="text-slate-400 text-xs font-medium">{product.subCategory}</p>
            </div>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-white text-xs font-bold tracking-wide ${badgeColors[product.badge]}`}>
            {product.badge}
          </span>
        )}

        {/* Discount badge */}
        {discount > 0 && (
          <span className="absolute top-3 right-12 px-2.5 py-1 rounded-lg bg-red-500 text-white text-xs font-bold">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={e => { e.stopPropagation(); setWishlist(w => !w); }}
          className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-all duration-200 ${
            wishlist ? 'bg-red-50 text-red-500' : 'bg-white/90 text-slate-400 hover:text-red-500 hover:bg-red-50'
          }`}
        >
          <Heart size={16} fill={wishlist ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add */}
        <button
          onClick={handleAddToCart}
          className={`absolute bottom-3 left-3 right-3 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg
            ${added
              ? 'bg-emerald-500 text-white translate-y-0 opacity-100'
              : 'bg-slate-900 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-amber-500'
            }`}
        >
          <ShoppingBag size={15} />
          {added ? 'Added!' : 'Quick Add'}
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">{product.subCategory}</p>
        <h3 className="font-bold text-slate-900 text-sm leading-tight mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}
              />
            ))}
          </div>
          <span className="text-xs text-slate-500">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-black text-slate-900">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">${product.originalPrice}</span>
          )}
        </div>

        {/* Colors */}
        <div className="flex items-center gap-1 mt-2 flex-wrap">
          {product.colors.slice(0, 4).map(color => (
            <span
              key={color}
              className="text-xs text-slate-500 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100"
            >
              {color}
            </span>
          ))}
          {product.colors.length > 4 && (
            <span className="text-xs text-slate-400">+{product.colors.length - 4}</span>
          )}
        </div>
      </div>
    </div>
  );
}

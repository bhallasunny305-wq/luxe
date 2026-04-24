import { useState } from 'react';
import { X, Star, ShoppingBag, Heart, Check, Truck, RotateCcw } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [added, setAdded] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [colorError, setColorError] = useState(false);

  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAdd = () => {
    if (!selectedSize) { setSizeError(true); return; }
    if (!selectedColor) { setColorError(true); return; }
    addItem(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        onClick={onClose}
      >
        <div
          className="bg-white w-full sm:max-w-3xl rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          <div className="overflow-y-auto flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-square bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={e => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                />
                {product.badge && (
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-white text-xs font-bold ${
                    { New: 'bg-emerald-500', Sale: 'bg-red-500', Hot: 'bg-amber-500', Limited: 'bg-slate-900' }[product.badge]
                  }`}>
                    {product.badge}
                  </span>
                )}
                {discount > 0 && (
                  <span className="absolute top-4 left-20 px-3 py-1 rounded-lg bg-red-500 text-white text-xs font-bold">
                    -{discount}%
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="p-6 flex flex-col">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{product.subCategory}</p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setWishlist(w => !w)}
                      className={`p-2 rounded-full transition-colors ${wishlist ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}
                    >
                      <Heart size={18} fill={wishlist ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={onClose}
                      className="p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <h2 className="text-xl font-black text-slate-900 leading-tight mb-3">{product.name}</h2>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'} />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-slate-700">{product.rating}</span>
                  <span className="text-sm text-slate-400">({product.reviews.toLocaleString()} reviews)</span>
                </div>

                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-slate-900">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-slate-400 line-through">${product.originalPrice}</span>
                  )}
                  {discount > 0 && (
                    <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-lg">Save {discount}%</span>
                  )}
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-5">{product.description}</p>

                {/* Color */}
                <div className="mb-4">
                  <p className={`text-sm font-bold mb-2 ${colorError ? 'text-red-500' : 'text-slate-700'}`}>
                    Color {colorError && <span className="font-normal">— please select</span>}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => { setSelectedColor(color); setColorError(false); }}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border-2 transition-all ${
                          selectedColor === color
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div className="mb-5">
                  <p className={`text-sm font-bold mb-2 ${sizeError ? 'text-red-500' : 'text-slate-700'}`}>
                    Size {sizeError && <span className="font-normal">— please select</span>}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => { setSelectedSize(size); setSizeError(false); }}
                        className={`min-w-[44px] px-3 py-1.5 rounded-lg text-sm font-bold border-2 transition-all ${
                          selectedSize === size
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleAdd}
                  className={`w-full py-4 rounded-xl font-black text-sm tracking-wide flex items-center justify-center gap-2 transition-all duration-200 ${
                    added
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-900 text-white hover:bg-amber-500'
                  }`}
                >
                  {added ? <><Check size={16} /> Added to Bag</> : <><ShoppingBag size={16} /> Add to Bag</>}
                </button>

                <div className="mt-4 flex items-center gap-6 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Truck size={14} />
                    <span>Free shipping over $75</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <RotateCcw size={14} />
                    <span>30-day returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

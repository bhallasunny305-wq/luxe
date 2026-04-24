import { useState, useMemo } from 'react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Product } from '../types';
import { getProductsByCategory } from '../data/products';
import ProductCard from './ProductCard';

interface ProductGridProps {
  category: string;
  searchQuery: string;
  onProductClick: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const sortLabels: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  rating: 'Highest Rated',
  newest: 'Newest Arrivals',
};

const categoryLabels: Record<string, string> = {
  all: 'All Products',
  men: "Men's Fashion",
  women: "Women's Fashion",
  children: "Kids' Collection",
};

export default function ProductGrid({ category, searchQuery, onProductClick }: ProductGridProps) {
  const [sort, setSort] = useState<SortOption>('featured');
  const [sortOpen, setSortOpen] = useState(false);
  const [subFilter, setSubFilter] = useState('All');

  const baseProducts = useMemo(() => getProductsByCategory(category), [category]);

  const subCategories = useMemo(() => {
    const cats = ['All', ...new Set(baseProducts.map(p => p.subCategory))];
    return cats;
  }, [baseProducts]);

  const filtered = useMemo(() => {
    let result = [...baseProducts];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (subFilter !== 'All') {
      result = result.filter(p => p.subCategory === subFilter);
    }

    switch (sort) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      case 'newest': return result.filter(p => p.badge === 'New').concat(result.filter(p => p.badge !== 'New'));
      default: return result;
    }
  }, [baseProducts, sort, subFilter, searchQuery]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {searchQuery ? `Results for "${searchQuery}"` : categoryLabels[category] || 'All Products'}
          </h2>
          <p className="text-slate-400 mt-1">{filtered.length} products</p>
        </div>

        {/* Sort */}
        <div className="relative">
          <button
            onClick={() => setSortOpen(o => !o)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:border-slate-300 transition-colors shadow-sm"
          >
            <SlidersHorizontal size={14} />
            {sortLabels[sort]}
            <ChevronDown size={14} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
          </button>
          {sortOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-20">
              {(Object.keys(sortLabels) as SortOption[]).map(opt => (
                <button
                  key={opt}
                  onClick={() => { setSort(opt); setSortOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    sort === opt ? 'text-amber-600 font-bold bg-amber-50' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {sortLabels[opt]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sub-category filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
        {subCategories.map(cat => (
          <button
            key={cat}
            onClick={() => setSubFilter(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              subFilter === cat
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">No products found</h3>
          <p className="text-slate-400">Try adjusting your filters or search query</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      )}
    </section>
  );
}

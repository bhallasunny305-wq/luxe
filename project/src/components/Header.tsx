import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onSearch: (query: string) => void;
}

const navItems = [
  { label: 'Men', value: 'men', sub: ['Shirts', 'Pants', 'Jackets', 'Shoes', 'Accessories'] },
  { label: 'Women', value: 'women', sub: ['Dresses', 'Tops', 'Pants', 'Jackets', 'Shoes', 'Bags'] },
  { label: 'Children', value: 'children', sub: ['T-Shirts', 'Dresses', 'Shoes', 'Jackets', 'Accessories'] },
];

export default function Header({ activeCategory, onCategoryChange, onSearch }: HeaderProps) {
  const { totalItems, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-slate-900 text-white text-center text-xs py-2 px-4 tracking-widest font-medium">
        FREE SHIPPING ON ORDERS OVER $75 &nbsp;|&nbsp; USE CODE: <span className="text-amber-400 font-bold">STYLE20</span> FOR 20% OFF
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-lg' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => onCategoryChange('all')}
              className="flex items-center gap-2 focus:outline-none"
            >
              <div className="w-8 h-8 bg-slate-900 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-slate-900">
                LUXE<span className="text-amber-500">STYLE</span>
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <button
                onClick={() => onCategoryChange('all')}
                className={`px-4 py-2 text-sm font-semibold tracking-wide transition-colors rounded-md ${
                  activeCategory === 'all'
                    ? 'text-amber-600 bg-amber-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                All
              </button>
              {navItems.map(item => (
                <div
                  key={item.value}
                  className="relative"
                  onMouseEnter={() => setHovered(item.value)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <button
                    onClick={() => onCategoryChange(item.value)}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold tracking-wide transition-colors rounded-md ${
                      activeCategory === item.value
                        ? 'text-amber-600 bg-amber-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                    <ChevronDown size={14} className={`transition-transform ${hovered === item.value ? 'rotate-180' : ''}`} />
                  </button>
                  {hovered === item.value && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
                      {item.sub.map(sub => (
                        <button
                          key={sub}
                          onClick={() => { onCategoryChange(item.value); setHovered(null); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
              >
                <Search size={20} />
              </button>
              <button
                onClick={() => setIsOpen(true)}
                className="relative p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </button>
              <button
                className="md:hidden p-2 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="pb-4 pt-2">
              <form onSubmit={handleSearch} className="relative">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-600 transition-colors">
                  <Search size={18} />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { onCategoryChange('all'); setMobileOpen(false); }}
                className={`text-left px-4 py-3 rounded-lg font-semibold text-sm transition-colors ${
                  activeCategory === 'all' ? 'bg-amber-50 text-amber-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                All Products
              </button>
              {navItems.map(item => (
                <button
                  key={item.value}
                  onClick={() => { onCategoryChange(item.value); setMobileOpen(false); }}
                  className={`text-left px-4 py-3 rounded-lg font-semibold text-sm transition-colors ${
                    activeCategory === item.value ? 'bg-amber-50 text-amber-600' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}

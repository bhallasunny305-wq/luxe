interface HeroProps {
  onCategoryChange: (cat: string) => void;
}

const categoryCards = [
  {
    value: 'men',
    label: "Men's Collection",
    subtitle: 'Sharp & Sophisticated',
    image: 'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg?auto=compress&cs=tinysrgb&w=800',
    cta: 'Shop Men',
    position: 'center',
  },
  {
    value: 'women',
    label: "Women's Collection",
    subtitle: 'Elegant & Bold',
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    cta: 'Shop Women',
    position: 'top',
  },
  {
    value: 'children',
    label: "Kids' Collection",
    subtitle: 'Fun & Comfortable',
    image: 'https://images.pexels.com/photos/3662846/pexels-photo-3662846.jpeg?auto=compress&cs=tinysrgb&w=800',
    cta: 'Shop Kids',
    position: 'center',
  },
];

export default function Hero({ onCategoryChange }: HeroProps) {
  return (
    <section className="bg-slate-50">
      {/* Main Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1600)',
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-xl">
            <p className="text-amber-400 text-sm font-bold tracking-[0.25em] uppercase mb-4">New Season 2026</p>
            <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6">
              DRESS FOR
              <br />
              <span className="text-amber-400">SUCCESS.</span>
            </h1>
            <p className="text-slate-300 text-lg mb-10 leading-relaxed max-w-md">
              Discover curated fashion for the whole family. Premium quality, timeless style, and unbeatable value — all in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onCategoryChange('all')}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-xl transition-all duration-200 hover:scale-105 shadow-lg shadow-amber-500/30 tracking-wide"
              >
                Shop All
              </button>
              <button
                onClick={() => onCategoryChange('women')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl backdrop-blur-sm border border-white/20 transition-all duration-200 hover:scale-105 tracking-wide"
              >
                New Arrivals
              </button>
            </div>
            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="text-3xl font-black text-white">50K+</p>
                <p className="text-slate-400 text-sm">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-slate-700" />
              <div>
                <p className="text-3xl font-black text-white">500+</p>
                <p className="text-slate-400 text-sm">Products</p>
              </div>
              <div className="w-px h-10 bg-slate-700" />
              <div>
                <p className="text-3xl font-black text-white">4.9</p>
                <p className="text-slate-400 text-sm">Avg Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Shop by Category</h2>
          <p className="text-slate-500 mt-2">Find your perfect style</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categoryCards.map(card => (
            <button
              key={card.value}
              onClick={() => onCategoryChange(card.value)}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] focus:outline-none"
            >
              <img
                src={card.image}
                alt={card.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ objectPosition: card.position }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-left">
                <p className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-1">{card.subtitle}</p>
                <h3 className="text-white text-2xl font-black mb-4">{card.label}</h3>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-xl text-sm transition-all duration-200 group-hover:bg-amber-500 group-hover:text-white">
                  {card.cta}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Feature Bar */}
      <div className="border-t border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '🚚', title: 'Free Shipping', sub: 'On orders over $75' },
              { icon: '↩️', title: 'Easy Returns', sub: '30-day return policy' },
              { icon: '🔒', title: 'Secure Payment', sub: '256-bit SSL encryption' },
              { icon: '⭐', title: 'Top Rated', sub: '4.9 average rating' },
            ].map(f => (
              <div key={f.title} className="flex items-center gap-3">
                <span className="text-2xl">{f.icon}</span>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{f.title}</p>
                  <p className="text-slate-500 text-xs">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

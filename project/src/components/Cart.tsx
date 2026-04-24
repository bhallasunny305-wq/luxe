import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, totalPrice, clearCart } = useCart();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-slate-900" />
            <h2 className="text-lg font-black text-slate-900">Your Bag</h2>
            {items.length > 0 && (
              <span className="w-6 h-6 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
                <ShoppingBag size={32} className="text-slate-300" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-lg">Your bag is empty</p>
                <p className="text-slate-400 text-sm mt-1">Add some items to get started</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="mt-4 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-amber-500 transition-colors text-sm"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map(item => (
                <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100"
                >
                  <div className="w-20 h-24 rounded-lg overflow-hidden bg-slate-200 flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 text-sm leading-tight line-clamp-2">{item.product.name}</p>
                    <div className="flex gap-2 mt-1">
                      <span className="text-xs text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">{item.selectedSize}</span>
                      <span className="text-xs text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">{item.selectedColor}</span>
                    </div>
                    <p className="text-amber-600 font-black text-sm mt-2">${item.product.price}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-slate-100 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-bold text-slate-900 w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-slate-100 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.selectedSize, item.selectedColor)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={clearCart}
                className="text-sm text-slate-400 hover:text-red-500 transition-colors self-end mt-2"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-slate-100 p-5 bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 text-sm">Subtotal</span>
              <span className="font-bold text-slate-900">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 text-sm">Shipping</span>
              <span className={`text-sm font-semibold ${totalPrice >= 75 ? 'text-emerald-600' : 'text-slate-900'}`}>
                {totalPrice >= 75 ? 'FREE' : '$9.99'}
              </span>
            </div>
            {totalPrice < 75 && (
              <p className="text-xs text-center text-slate-500 mb-3">
                Add <span className="font-bold text-amber-600">${(75 - totalPrice).toFixed(2)}</span> more for free shipping
              </p>
            )}
            <div className="flex items-center justify-between py-3 border-t border-slate-100 mb-4">
              <span className="font-black text-slate-900">Total</span>
              <span className="font-black text-xl text-slate-900">
                ${(totalPrice + (totalPrice >= 75 ? 0 : 9.99)).toFixed(2)}
              </span>
            </div>
            <button className="w-full py-4 bg-slate-900 text-white font-black rounded-xl hover:bg-amber-500 transition-colors text-sm tracking-wide">
              Checkout
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-3 mt-2 text-slate-500 font-semibold text-sm hover:text-slate-900 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}

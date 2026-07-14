import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useRestaurants } from '../context/RestaurantContext';
import { ShoppingCart, Plus, Minus, ArrowRight, Trash2 } from 'lucide-react';

export const RightCartPanel: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, restaurantId, getCalculatedTotals } = useCart();
  const { user } = useAuth();
  const { restaurants } = useRestaurants();

  const activeRestaurant = restaurants.find(r => r.id === restaurantId);

  // Cart is only relevant for customers
  if (user?.role && user.role !== 'customer') {
    return null;
  }

  const handleCheckoutClick = () => {
    navigate('/orders');
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl space-y-6 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar flex flex-col justify-between">
      
      {/* Panel Header */}
      <div className="space-y-1 pb-4 border-b border-slate-100 flex-shrink-0">
        <h3 className="text-lg font-extrabold text-slate-800 font-outfit flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-brand-500" />
          <span>My Cart</span>
        </h3>
        {activeRestaurant && (
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            From: <span className="text-brand-500">{activeRestaurant.name}</span>
          </p>
        )}
      </div>

      {/* Cart List Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar py-2">
        {cartItems.length === 0 ? (
          <div className="py-12 text-center text-slate-400 space-y-3">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
              🛒
            </div>
            <p className="text-xs font-semibold">Your cart is empty.</p>
            <p className="text-[10px] text-slate-400 px-4">Add delicious items from menus to start building your order!</p>
          </div>
        ) : (
          <div className="space-y-4 divide-y divide-slate-50">
            {cartItems.map(({ item, quantity }) => (
              <div key={item.id} className="pt-3 flex items-start justify-between gap-3 first:pt-0">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{item.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block pl-2.5">₹{item.price} each</span>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {/* Plus / Minus stepper */}
                  <div className="flex items-center bg-slate-50 border border-slate-150 rounded-md px-1.5 py-0.5 gap-1.5 text-[10px] font-bold">
                    <button 
                      onClick={() => updateQuantity(item.id, quantity - 1)}
                      className="text-slate-400 hover:text-brand-500 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-3 text-center">{quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, quantity + 1)}
                      className="text-slate-400 hover:text-brand-500 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-300 hover:text-rose-500 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart Summary & High Visibility Checkout button */}
      {cartItems.length > 0 && (
        <div className="pt-4 border-t border-slate-100 space-y-4 flex-shrink-0">
          {(() => {
            const totals = getCalculatedTotals('none');
            return (
              <div className="space-y-2 text-xs font-semibold text-slate-500">
                <div className="flex justify-between">
                  <span>MRP Total</span>
                  <span className="text-slate-400 line-through">₹{totals.mrpTotal}</span>
                </div>
                <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50/50 p-1.5 rounded-lg border border-emerald-50">
                  <span>Flat 20% OFF Savings</span>
                  <span>-₹{totals.discountSavings}</span>
                </div>
                <div className="flex justify-between border-t border-slate-50 pt-1.5 pl-0.5">
                  <span>Subtotal (Selling Price)</span>
                  <span className="text-slate-800 font-bold">₹{totals.subtotal}</span>
                </div>
                <div className="flex justify-between pl-0.5">
                  <span>Taxes & Delivery</span>
                  <span className="text-slate-800">₹{Math.round((totals.tax + totals.deliveryFee) * 100) / 100}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-slate-800 pt-2 border-t border-dashed border-slate-100 pl-0.5">
                  <span>Total Amount</span>
                  <span className="text-brand-650">₹{totals.total}</span>
                </div>
              </div>
            );
          })()}

          {/* High visibility button with scaling and gradient */}
          <button
            onClick={handleCheckoutClick}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] text-xs flex items-center justify-center gap-1 cursor-pointer"
          >
            Checkout Order <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};

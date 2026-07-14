import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useRestaurants } from '../context/RestaurantContext';
import { OrderStepper } from '../components/OrderStepper';
import { RouteTracker } from '../components/RouteTracker';
import { 
  ShoppingBag, 
  MapPin, 
  Phone, 
  ArrowRight, 
  Clock, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag as BagIcon,
  ChevronRight,
  CheckCircle,
  Printer
} from 'lucide-react';

export const OrdersHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, getCalculatedTotals, restaurantId } = useCart();
  const { orders, currentOrder, setCurrentOrder, submitOrderFeedback, updateOrderStatus } = useOrders();
  const { user, updateUserAddress } = useAuth();
  const { restaurants } = useRestaurants();

  // Shipping form state
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [addressSaved, setAddressSaved] = useState(false);

  // Rating & Feedback local states
  const [ratingScore, setRatingScore] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  // Countdown timer state (starts at 130s = 2:10 per stage)
  const [timeLeft, setTimeLeft] = useState(130);

  useEffect(() => {
    if (user) {
      if (!address && user.address) setAddress(user.address);
      if (!phone && user.phone) setPhone(user.phone);
    }
  }, [user]);

  // Reset stage countdown timer when the order status changes
  useEffect(() => {
    if (currentOrder && currentOrder.status !== 'Delivered') {
      setTimeLeft(130);
    }
  }, [currentOrder?.status]);

  // Tick countdown timer every second
  useEffect(() => {
    if (!currentOrder || currentOrder.status === 'Delivered') return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Advance status sequence automatically
          const STATUS_SEQUENCE = ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
          const currentIndex = STATUS_SEQUENCE.indexOf(currentOrder.status);
          if (currentIndex !== -1 && currentIndex < STATUS_SEQUENCE.length - 1) {
            const nextStatus = STATUS_SEQUENCE[currentIndex + 1];
            updateOrderStatus(currentOrder.id, nextStatus as any);
          }
          return 130;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentOrder, updateOrderStatus]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const activeRestaurant = restaurants.find(r => r.id === restaurantId);

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim()) {
      alert('Please fill in address and contact phone number.');
      return;
    }
    updateUserAddress(address);
    setAddressSaved(true);
    setTimeout(() => setAddressSaved(false), 2000);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim()) {
      alert('Please fill in address and contact phone number.');
      return;
    }
    updateUserAddress(address);
    navigate('/payment');
  };

  const handlePrintReceipt = (order: any) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Pop-up blocked! Please allow pop-ups to print receipt.');
      return;
    }

    const mrpVal = Math.round(order.subtotal * 1.25);
    const savingsVal = mrpVal - order.subtotal;
    
    const itemsRows = order.items.map((i: any) => `
      <tr>
        <td style="padding: 6px 0; border-bottom: 1px dotted #ccc;">${i.item.name} x ${i.quantity}</td>
        <td style="padding: 6px 0; border-bottom: 1px dotted #ccc; text-align: right;">₹${i.item.price * i.quantity}</td>
      </tr>
    `).join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>Receipt - Order #${order.id}</title>
          <style>
            body { font-family: 'Courier New', Courier, monospace; color: #111; padding: 25px; max-width: 320px; margin: 0 auto; font-size: 11px; }
            .header { text-align: center; border-bottom: 2px dashed #111; padding-bottom: 12px; margin-bottom: 12px; }
            .logo { font-size: 18px; font-weight: bold; text-transform: uppercase; }
            .details { font-size: 10px; line-height: 1.4; margin-bottom: 12px; }
            table { width: 100%; border-collapse: collapse; font-size: 10px; margin-bottom: 12px; }
            .summary { border-top: 2px dashed #111; padding-top: 10px; font-size: 10px; line-height: 1.6; }
            .total { font-size: 14px; font-weight: bold; border-top: 1px dashed #111; padding-top: 5px; margin-top: 5px; }
            .footer { text-align: center; margin-top: 25px; font-size: 9px; border-top: 1px dashed #ccc; padding-top: 10px; }
            @media print {
              body { padding: 0; margin: 0; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">Abi's Restaurant</div>
            <div style="margin-top: 3px;">Koramangala, Bengaluru</div>
            <div>Tel: +91 98765 43210</div>
          </div>
          <div class="details">
            <strong>Order ID:</strong> ${order.id}<br>
            <strong>Date:</strong> ${new Date(order.timestamp).toLocaleString('en-IN')}<br>
            <strong>Customer:</strong> ${order.customerName}<br>
            <strong>Phone:</strong> ${order.customerPhone}<br>
            <strong>Address:</strong> ${order.customerAddress}
          </div>
          <table>
            <thead>
              <tr style="border-bottom: 1px dashed #111;">
                <th style="text-align: left; padding-bottom: 4px;">Item</th>
                <th style="text-align: right; padding-bottom: 4px;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsRows}
            </tbody>
          </table>
          <div class="summary">
            <div style="display: flex; justify-content: space-between;">
              <span>Original MRP:</span>
              <span>₹${mrpVal}</span>
            </div>
            <div style="display: flex; justify-content: space-between; color: green; font-weight: bold;">
              <span>Flat 20% Discount:</span>
              <span>-₹${savingsVal}</span>
            </div>
            <div style="display: flex; justify-content: space-between; border-top: 1px dotted #ccc; padding-top: 4px;">
              <span>Selling Subtotal:</span>
              <span>₹${order.subtotal}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Tax & Delivery:</span>
              <span>₹${Math.round((order.tax + order.deliveryFee) * 100) / 100}</span>
            </div>
            ${order.paymentMethod.includes('Cash') || order.paymentMethod.includes('COD') ? `
            <div style="display: flex; justify-content: space-between;">
              <span>COD Handling Charge:</span>
              <span>+₹12</span>
            </div>
            ` : ''}
            <div class="total" style="display: flex; justify-content: space-between;">
              <span>Grand Total:</span>
              <span>₹${order.total}</span>
            </div>
            <div style="font-size: 9px; margin-top: 6px; color: #555;">
              <strong>Payment Mode:</strong> ${order.paymentMethod}
            </div>
          </div>
          <div class="footer">
            <p>Thank you for ordering at Abi's Restaurant!</p>
            <p>Delivered fresh & hot via QuickBite Network</p>
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="flex-1 bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns (Active Tracking / Checkout panel) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section 1: Live Order Tracking (Stepper & Map) */}
          {currentOrder && (
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-brand-100 text-brand-650 font-extrabold px-2 py-0.5 rounded uppercase">
                      Active Tracking
                    </span>
                    <span className="text-xs text-slate-400 font-medium">Order ID: {currentOrder.id}</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-800 font-outfit mt-1">
                    Meal from {currentOrder.restaurantName}
                  </h2>
                  
                  {/* Countdown Timer Display */}
                  {currentOrder.status !== 'Delivered' ? (
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] text-brand-700 font-extrabold bg-brand-50 border border-brand-100 px-3 py-1.5 rounded-xl w-fit">
                      <Clock className="w-3.5 h-3.5 animate-spin-slow" />
                      <span>Next milestone in: <span className="font-mono text-xs bg-white px-2 py-0.5 rounded border border-brand-200">{formatTimer(timeLeft)}</span></span>
                    </div>
                  ) : (
                    <div className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-700 font-extrabold bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl w-fit">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Order Delivered Successfully</span>
                    </div>
                  )}
                </div>
                
                <div className="text-left sm:text-right">
                  <p className="text-xs text-slate-400">Total Bill Paid</p>
                  <p className="text-base font-extrabold text-slate-850">₹{currentOrder.total}</p>
                </div>
              </div>

              {/* Status Stepper */}
              <OrderStepper currentStatus={currentOrder.status} />

              {/* Scooter Vector Map illustration */}
              <RouteTracker status={currentOrder.status} />

              {/* Delivery Agent Details */}
              {currentOrder.deliveryAgent && currentOrder.status !== 'Delivered' && (
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">
                      🏍
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Assigned Delivery Executive</p>
                      <p className="text-sm font-bold text-slate-800">{currentOrder.deliveryAgent.name}</p>
                    </div>
                  </div>
                  <a 
                    href={`tel:${currentOrder.deliveryAgent.phone}`}
                    className="text-xs font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 px-3.5 py-1.5 rounded-xl transition-colors"
                  >
                    Call Agent
                  </a>
                </div>
              )}

              {/* Rating & Review Feedback Section for Delivered Orders */}
              {currentOrder.status === 'Delivered' && (
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-4 mt-4">
                  {currentOrder.rating !== undefined ? (
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Your Submitted Feedback</h4>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-base">
                            {i < (currentOrder.rating || 0) ? '★' : '☆'}
                          </span>
                        ))}
                      </div>
                      {currentOrder.review && (
                        <p className="text-xs text-slate-650 italic bg-white p-2.5 rounded-lg border border-slate-100 mt-1">
                          "{currentOrder.review}"
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Rate Your Experience</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Let us know how your food from {currentOrder.restaurantName} tasted!</p>
                      </div>

                      <div className="flex items-center gap-1.5 py-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRatingScore(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(null)}
                            className="text-2xl transition-all hover:scale-110 active:scale-95 focus:outline-none"
                          >
                            <span className={
                              star <= (hoverRating !== null ? hoverRating : ratingScore)
                                ? 'text-amber-400'
                                : 'text-slate-200'
                            }>
                              ★
                            </span>
                          </button>
                        ))}
                      </div>

                      <div className="space-y-1">
                        <textarea
                          rows={2}
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          placeholder="Write a quick review about the food quality & packaging..."
                          className="block w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          submitOrderFeedback(currentOrder.id, ratingScore, reviewText);
                          setReviewText('');
                        }}
                        className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-2.5 px-4 rounded-xl shadow-md text-xs active:scale-95 transition-all flex items-center justify-center gap-1 hover:shadow-lg cursor-pointer"
                      >
                        Submit Feedback
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Print Receipt Button */}
              <button
                type="button"
                onClick={() => handlePrintReceipt(currentOrder)}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3 px-4 rounded-xl text-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shadow-md hover:shadow-lg mt-2"
              >
                <Printer className="w-4 h-4" /> Print Order Receipt
              </button>

            </div>
          )}

          {/* Section 2: Active Cart Checkout View */}
          {cartItems.length > 0 ? (
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-6">
              <h2 className="text-xl font-extrabold text-slate-800 font-outfit pb-4 border-b border-slate-100 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-500" />
                <span>Confirm Checkout Details</span>
              </h2>

              {/* Cart List */}
              <div className="space-y-4">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Review Selections
                </p>
                <div className="divide-y divide-slate-50 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 max-h-64 overflow-y-auto no-scrollbar">
                  {cartItems.map(({ item, quantity }) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-3 first:pt-0">
                      <div>
                        <div className="flex items-center gap-1">
                          <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                          <span className="text-xs font-bold text-slate-800">{item.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 block pl-2.5">₹{item.price} each</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-white border border-slate-200 rounded-md px-2 py-0.5 gap-2 text-[11px] font-bold shadow-sm">
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.id, quantity - 1)}
                            className="text-slate-400 hover:text-brand-500"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-4 text-center">{quantity}</span>
                          <button 
                            type="button"
                            onClick={() => updateQuantity(item.id, quantity + 1)}
                            className="text-slate-400 hover:text-brand-500"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-350 hover:text-rose-500 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address & Contact Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-slate-400" /> Delivery Particulars
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter 10-digit mobile"
                      className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat No, Apartment, Street Area"
                      className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleSaveAddress}
                    className="text-xs font-semibold text-slate-500 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    {addressSaved ? 'Saved! ✓' : 'Save Default Address'}
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold px-8 py-3 rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    Proceed to Payment <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          ) : (
            !currentOrder && (
              <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center text-slate-400 flex flex-col items-center gap-4 shadow-sm">
                <BagIcon className="w-12 h-12 text-slate-300" />
                <div>
                  <h3 className="text-base font-bold text-slate-700">Your Cart is Empty</h3>
                  <p className="text-xs text-slate-400 mt-1">Add hot meals from your favorite restaurants and check them out here.</p>
                </div>
                <Link
                  to="/"
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold text-xs px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30 hover:scale-105 active:scale-95 inline-block text-center"
                >
                  Browse Restaurants
                </Link>
              </div>
            )
          )}
        </div>

        {/* Right Column (Cart pricing details & Order History) */}
        <div className="space-y-6">
          
          {/* Price Breakdown (Show only if cart has items) */}
          {cartItems.length > 0 && (
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-800 font-outfit border-b border-slate-100 pb-3">
                Billing Summary
              </h3>
              {(() => {
                const totals = getCalculatedTotals('none');
                return (
                  <div className="space-y-2 text-xs text-slate-500 font-medium">
                    <div className="flex justify-between">
                      <span>MRP Total</span>
                      <span className="text-slate-450 line-through">₹{totals.mrpTotal}</span>
                    </div>
                    <div className="flex justify-between text-emerald-650 font-bold bg-emerald-50/50 p-1.5 rounded-lg border border-emerald-50">
                      <span>Flat 20% OFF Savings</span>
                      <span>-₹{totals.discountSavings}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-50 pt-1.5 pl-0.5">
                      <span>Subtotal (Selling Price)</span>
                      <span className="text-slate-850 font-bold">₹{totals.subtotal}</span>
                    </div>
                    <div className="flex justify-between pl-0.5">
                      <span>Delivery Fee</span>
                      {totals.deliveryFee === 0 ? (
                        <span className="text-emerald-600 font-bold">FREE</span>
                      ) : (
                        <span className="text-slate-850 font-semibold">₹{totals.deliveryFee}</span>
                      )}
                    </div>
                    <div className="flex justify-between pl-0.5">
                      <span>GST / Gov Taxes (5%)</span>
                      <span className="text-slate-850 font-semibold">₹{totals.tax}</span>
                    </div>
                    <div className="border-t border-slate-100 pt-3 flex justify-between text-sm font-extrabold text-slate-800 pl-0.5">
                      <span>Total Amount</span>
                      <span className="text-brand-650 text-base">₹{totals.total}</span>
                    </div>
                  </div>
                );
              })()}
              
              {(() => {
                const totals = getCalculatedTotals('none');
                return totals.subtotal < 500 && (
                  <p className="text-[10px] text-brand-700 font-extrabold bg-brand-50 p-2.5 rounded-xl border border-brand-100 text-center leading-normal">
                    💡 Tip: Add ₹{500 - totals.subtotal} more for FREE delivery!
                  </p>
                );
              })()}
            </div>
          )}

          {/* Past Orders History List */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4">
            <h3 className="text-sm font-extrabold text-slate-800 font-outfit border-b border-slate-100 pb-3 flex items-center justify-between">
              <span className="flex items-center gap-1">📜 Order History</span>
              <span className="text-[10px] bg-slate-100 text-slate-450 px-2 py-0.5 rounded-full font-bold">
                {orders.length}
              </span>
            </h3>

            {orders.length === 0 ? (
              <p className="text-xs text-slate-450 italic text-center py-6">No orders placed yet.</p>
            ) : (
              <div className="space-y-3.5 max-h-[480px] overflow-y-auto pr-1 no-scrollbar">
                {orders.map(order => {
                  const isCurrentlyTracked = currentOrder?.id === order.id;
                  return (
                    <div 
                      key={order.id}
                      onClick={() => setCurrentOrder(order)}
                      className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                        isCurrentlyTracked
                          ? 'border-brand-500 bg-brand-50/20 shadow-sm'
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <p className="text-xs font-bold text-slate-800 truncate max-w-[130px]">{order.restaurantName}</p>
                          <p className="text-[9px] text-slate-400">{formatDate(order.timestamp)}</p>
                        </div>
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded uppercase ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-brand-100 text-brand-600 animate-pulse'
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100/70 text-[10px] text-slate-500 font-medium">
                        <span>{order.items.reduce((a, c) => a + c.quantity, 0)} items • ₹{order.total}</span>
                        {isCurrentlyTracked ? (
                          <span className="text-[9px] font-bold text-brand-600 flex items-center">
                            Tracking <ChevronRight className="w-3 h-3" />
                          </span>
                        ) : (
                          <span className="text-[9px] hover:text-slate-800 font-semibold flex items-center">
                            Track order →
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

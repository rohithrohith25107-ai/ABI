import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useRestaurants } from '../context/RestaurantContext';
import { 
  CreditCard, 
  Smartphone, 
  Banknote, 
  Lock, 
  ShieldCheck, 
  ArrowLeft, 
  AlertCircle,
  Loader2,
  CheckCircle,
  Truck,
  Clock,
  Ticket
} from 'lucide-react';

export const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    clearCart, 
    restaurantId, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon, 
    getCalculatedTotals 
  } = useCart();
  
  const { placeOrder } = useOrders();
  const { user } = useAuth();
  const { restaurants } = useRestaurants();

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  
  // Card input states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // UPI state
  const [upiId, setUpiId] = useState(user?.name ? `${user.name.toLowerCase()}@okaxis` : 'abi@okaxis');

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ success: boolean; text: string } | null>(null);

  // Processing states
  const [processing, setProcessing] = useState(false);
  const [pendingRetry, setPendingRetry] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'success' | 'pending' | 'failed'>('idle');
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  const activeRestaurant = restaurants.find(r => r.id === restaurantId);

  // Redirect if cart is empty and we haven't paid yet
  useEffect(() => {
    if (cartItems.length === 0 && paymentStatus === 'idle') {
      navigate('/orders');
    }
  }, [cartItems, paymentStatus, navigate]);

  // Remove coupon if switching to COD
  useEffect(() => {
    if (paymentMethod === 'cod') {
      removeCoupon();
      setCouponMessage(null);
      setCouponCode('');
    }
  }, [paymentMethod]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRestaurant || !user) return;

    setProcessing(true);
    setPaymentStatus('idle');

    // Simulate 1.5s authorization delay
    setTimeout(() => {
      const roll = Math.random();
      
      if (roll <= 0.90) {
        finalizeOrder('Success');
      } else {
        setPaymentStatus('pending');
        setPendingRetry(true);
        
        setTimeout(() => {
          finalizeOrder('Success (After Pending)');
          setPendingRetry(false);
        }, 3000);
      }
    }, 1800);
  };

  const finalizeOrder = (methodLog: string) => {
    if (!activeRestaurant || !user) return;

    const totals = getCalculatedTotals(paymentMethod);

    const newOrder = placeOrder(
      cartItems,
      { 
        subtotal: totals.subtotal, 
        deliveryFee: totals.deliveryFee, 
        tax: totals.tax, 
        total: totals.total 
      },
      paymentMethod === 'upi' ? `UPI (${upiId})` : paymentMethod === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery',
      {
        name: user.name || 'Customer',
        phone: user.phone || '+91 90000 00000',
        address: user.address || 'No Address Provided'
      },
      {
        id: activeRestaurant.id,
        name: activeRestaurant.name
      }
    );

    // Save final order details
    setCreatedOrderId(newOrder.id);
    clearCart();
    setPaymentStatus('success');
    setProcessing(false);
  };

  const activeTotals = getCalculatedTotals(paymentMethod);

  // Success Confirmation Screen
  if (paymentStatus === 'success') {
    return (
      <div className="flex-1 flex items-center justify-center py-16 px-4 bg-slate-50/50">
        <div className="bg-white rounded-3xl p-8 sm:p-10 max-w-md w-full text-center shadow-xl border border-slate-100 space-y-6">
          <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center shadow-md">
            <CheckCircle className="w-10 h-10 animate-bounce" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-800 font-outfit">Order Placed Successfully!</h2>
            <p className="text-xs text-slate-400">Your meal request has been sent to {activeRestaurant?.name || 'the kitchen'}.</p>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs font-semibold text-slate-500 grid grid-cols-2 gap-4 text-left">
            <div>
              <span className="text-slate-450 block uppercase text-[9px] tracking-wider">Order ID</span>
              <span className="text-slate-800 font-bold mt-0.5 block">{createdOrderId}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-450 block uppercase text-[9px] tracking-wider">Est. Delivery Time</span>
              <span className="text-brand-600 font-bold mt-0.5 block flex items-center justify-end gap-1 font-outfit">
                <Clock className="w-3.5 h-3.5" /> 30-35 mins
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('/orders')}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-lg transition-all duration-205 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer text-xs uppercase tracking-wider"
          >
            <Truck className="w-4 h-4" /> Track Order Status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header Navigation */}
        <div className="flex items-center gap-3">
          <Link
            to="/orders"
            className="p-2 bg-white hover:bg-slate-50 text-slate-600 rounded-xl border border-slate-100 shadow-sm transition-all"
            title="Back to Checkout"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800 font-outfit">Payment checkout</h1>
            <p className="text-xs text-slate-400">Complete your transaction details to finalize the order</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Payment Section */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800 font-outfit">Choose Payment Method</h2>
              <p className="text-xs text-slate-400 mt-0.5">Secure, 256-bit encrypted simulated payments</p>
            </div>

            {/* Warning if payment is in pending loop */}
            {paymentStatus === 'pending' && (
              <div className="bg-amber-50 border border-amber-100 text-amber-800 p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 animate-pulse">
                <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <div>
                  <p className="font-bold">Payment Status: Pending Authorization</p>
                  <p className="text-[10px] font-normal text-amber-700/85 mt-0.5">
                    Connecting with bank gateway... Retrying transaction auto-checks. Do not reload.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handlePay} className="space-y-6">
              {/* Selector Tabs */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  disabled={processing}
                  className={`p-3.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'border-brand-500 bg-brand-50/20 text-brand-650 font-bold scale-[1.02]'
                      : 'border-slate-150 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                  <span className="text-[11px] font-extrabold">UPI / Scanner</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  disabled={processing}
                  className={`p-3.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-brand-500 bg-brand-50/20 text-brand-650 font-bold scale-[1.02]'
                      : 'border-slate-150 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="text-[11px] font-extrabold">Credit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  disabled={processing}
                  className={`p-3.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-brand-500 bg-brand-50/20 text-brand-650 font-bold scale-[1.02]'
                      : 'border-slate-150 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <Banknote className="w-5 h-5" />
                  <span className="text-[11px] font-extrabold">COD / Cash</span>
                </button>
              </div>

              {/* Selected Method Details */}
              <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 min-h-[140px] flex flex-col justify-center">
                {paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-center gap-6 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                      {/* Fake Scanner QR Animation */}
                      <div className="relative w-32 h-32 border-4 border-brand-500 rounded-2xl p-2 bg-slate-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {/* Scan laser line animation */}
                        <div className="absolute inset-x-0 h-1 bg-emerald-500 shadow-lg shadow-emerald-500/80 top-0 animate-[scan_2s_ease-in-out_infinite]"></div>
                        {/* Mock QR SVG */}
                        <svg className="w-full h-full text-slate-800" viewBox="0 0 100 100" fill="currentColor">
                          <path d="M5 5h30v30H5V5zm6 6v18h18V11H11zm7 7h4v4h-4v-4zM65 5h30v30H65V5zm6 6v18h18V11H71zm7 7h4v4h-4v-4zM5 65h30v30H5V65zm6 6v18h18V71H11zm7 7h4v4h-4v-4zM50 5h5v15h-5V5zm10 15h5v5h-5v-5zm-5 5h5v5h-5v-5zm10 5h5v5h-5v-5zm-20 0h5v10h-5V35zm15 15h5v5h-5v-5zm-10 5h5v15h-5V55zm15 10h5v5h-5v-5zm10 5h5v15h-5V70zm-5 5h5v5h-5v-5zm-15 5h5v10h-5V80zm5 5h5v5h-5V85zm15-5h5v5h-5v-5zm-10 15h15v5H80v-5zm-10 5h5v5h-5v-5zm30-20h5v5h-5v-5z" />
                          <rect x="18" y="18" width="4" height="4" />
                          <rect x="78" y="18" width="4" height="4" />
                          <rect x="18" y="78" width="4" height="4" />
                        </svg>
                      </div>

                      <div className="flex-1 space-y-3 w-full">
                        <div>
                          <label className="block text-[10px] font-extrabold text-slate-650 uppercase tracking-wider mb-1.5">
                            Enter UPI ID / Virtual Address
                          </label>
                          <input
                            type="text"
                            required
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="username@upi"
                            disabled={processing}
                            className="block w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
                          />
                        </div>
                        <div className="bg-emerald-50 text-[10px] text-emerald-800 p-2.5 rounded-xl border border-emerald-100 flex items-center gap-1.5 leading-tight font-bold">
                          <span>📲</span>
                          <span>Quick Scan: Point your camera at the QR code above or complete with UPI address.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="space-y-5">
                    {/* Visual Card Mockup */}
                    <div className="w-full max-w-[320px] mx-auto aspect-[1.586/1] bg-gradient-to-br from-slate-800 via-slate-900 to-brand-900 text-white p-5 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden border border-slate-700/50">
                      <div className="flex justify-between items-start">
                        <div className="w-10 h-7 bg-amber-400/80 rounded border border-amber-300 opacity-80 flex items-center justify-center text-xs">
                          📟
                        </div>
                        <span className="font-outfit font-extrabold text-sm tracking-wider opacity-60">VISA</span>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-[8px] text-slate-400 uppercase tracking-wider font-bold">Card Number</span>
                        <p className="text-xs font-bold tracking-widest font-mono">
                          {cardNumber.replace(/(.{4})/g, '$1 ').trim() || '•••• •••• •••• ••••'}
                        </p>
                      </div>

                      <div className="flex justify-between items-end border-t border-slate-800/80 pt-2">
                        <div>
                          <span className="text-[7px] text-slate-400 block uppercase font-bold">Cardholder</span>
                          <span className="text-[10px] font-bold font-mono tracking-wide capitalize truncate max-w-[130px] block">
                            {cardName || 'YOUR NAME'}
                          </span>
                        </div>
                        <div className="flex gap-3 text-right">
                          <div>
                            <span className="text-[7px] text-slate-400 block uppercase font-bold">Expiry</span>
                            <span className="text-[10px] font-bold font-mono block">{cardExpiry || 'MM/YY'}</span>
                          </div>
                          <div>
                            <span className="text-[7px] text-slate-400 block uppercase font-bold">CVV</span>
                            <span className="text-[10px] font-bold font-mono block">{cardCvv ? '•••' : 'CVV'}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Inputs panel */}
                    <div className="bg-white p-4.5 rounded-2xl border border-slate-100 space-y-3 shadow-sm">
                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mb-1">Cardholder Name</label>
                        <input
                          type="text"
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
                          placeholder="Abi Krish"
                          disabled={processing}
                          className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mb-1">Card Number</label>
                        <input
                          type="text"
                          required
                          maxLength={16}
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                          placeholder="4111 2222 3333 4444"
                          disabled={processing}
                          className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mb-1">Expiry Date</label>
                          <input
                            type="text"
                            required
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            disabled={processing}
                            className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mb-1">CVV Code</label>
                          <input
                            type="password"
                            required
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                            placeholder="•••"
                            disabled={processing}
                            className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="text-center p-3 space-y-2">
                    <p className="text-sm font-extrabold text-slate-700">Cash on Delivery Selected</p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Please pay the delivery agent in cash or QR scan on arrival. A flat **₹12 handling surcharge** is added.
                    </p>
                    <div className="bg-amber-50 text-[10px] text-amber-800 px-3 py-1.5 rounded-lg border border-amber-100 font-extrabold uppercase inline-block">
                      COD Fee: +₹12 Added
                    </div>
                  </div>
                )}
              </div>

              {/* Coupon Section (UPI / Card payments only) */}
              {paymentMethod !== 'cod' && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <Ticket className="w-3.5 h-3.5 text-brand-500" /> Apply Discount Coupon
                    </label>
                    {appliedCoupon && (
                      <button
                        type="button"
                        onClick={() => {
                          removeCoupon();
                          setCouponMessage(null);
                          setCouponCode('');
                        }}
                        className="text-[10px] text-rose-600 hover:text-rose-700 font-extrabold uppercase cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder={paymentMethod === 'upi' ? "Try: UPI50" : "Try: CARD100"}
                      disabled={processing || appliedCoupon !== null}
                      className="flex-1 px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white uppercase font-bold tracking-wider"
                    />
                    <button
                      type="button"
                      disabled={processing || appliedCoupon !== null || !couponCode}
                      onClick={() => {
                        const res = applyCoupon(couponCode, paymentMethod);
                        setCouponMessage({ success: res.success, text: res.message });
                      }}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs transition-all disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>

                  {couponMessage && (
                    <p className={`text-[10px] font-extrabold ${couponMessage.success ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {couponMessage.success ? '✓' : '✗'} {couponMessage.text}
                    </p>
                  )}

                  {!appliedCoupon && (
                    <p className="text-[10px] text-slate-400 mt-1 leading-tight">
                      💡 {paymentMethod === 'upi' ? 'Coupon UPI50 offers ₹50 off (UPI only)' : 'Coupon CARD100 offers ₹100 off (Card only, min. food value ₹400)'}
                    </p>
                  )}
                </div>
              )}

              {/* Action pay button */}
              <button
                type="submit"
                disabled={processing}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-xs uppercase tracking-wider disabled:bg-slate-300 disabled:shadow-none cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay ₹{activeTotals.total} securely</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-1.5 justify-center text-[10px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>QuickBite Sandbox: Simulated payment gateway is active.</span>
              </div>
            </form>
          </div>

          {/* Right Sidebar - Order Item Summary */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4 h-fit">
            <h3 className="text-sm font-extrabold text-slate-800 font-outfit border-b border-slate-100 pb-3">
              Order Summary
            </h3>
            <div className="divide-y divide-slate-100 max-h-44 overflow-y-auto no-scrollbar pr-1">
              {cartItems.map(({ item, quantity }) => (
                <div key={item.id} className="py-2.5 flex justify-between gap-3 text-xs font-semibold first:pt-0">
                  <span className="text-slate-600 truncate max-w-[150px]">
                    {item.name} <span className="text-slate-400 font-medium font-mono">x{quantity}</span>
                  </span>
                  <span className="text-slate-800">₹{item.price * quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-slate-100 pt-3 space-y-2 text-xs font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>MRP Total</span>
                <span className="text-slate-450 line-through">₹{activeTotals.mrpTotal}</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50/50 p-1.5 rounded-lg border border-emerald-50">
                <span>Flat 20% OFF Savings</span>
                <span>-₹{activeTotals.discountSavings}</span>
              </div>
              
              {activeTotals.couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold bg-emerald-50 p-2 rounded-xl">
                  <span>Coupon ({appliedCoupon})</span>
                  <span>-₹{activeTotals.couponDiscount}</span>
                </div>
              )}
              
              {activeTotals.codFee > 0 && (
                <div className="flex justify-between text-amber-700 font-bold bg-amber-50 p-2 rounded-xl">
                  <span>COD Handling Fee</span>
                  <span>+₹{activeTotals.codFee}</span>
                </div>
              )}

              <div className="flex justify-between border-t border-slate-50 pt-1.5 pl-0.5">
                <span>Subtotal (Selling Price)</span>
                <span className="text-slate-800 font-bold">₹{activeTotals.subtotal}</span>
              </div>
              <div className="flex justify-between pl-0.5">
                <span>Tax & Delivery</span>
                <span className="text-slate-800">₹{Math.round((activeTotals.tax + activeTotals.deliveryFee) * 100) / 100}</span>
              </div>
              <div className="flex justify-between text-slate-800 text-sm font-extrabold pt-2.5 border-t border-dashed border-slate-100 pl-0.5">
                <span>Grand Total</span>
                <span className="text-brand-650">₹{activeTotals.total}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

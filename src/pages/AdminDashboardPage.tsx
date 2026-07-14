import React, { useState } from 'react';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { OrderStatus, Order } from '../types';
import { 
  ShieldAlert, 
  TrendingUp, 
  ShoppingBag, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Phone, 
  CreditCard,
  SlidersHorizontal,
  ChevronDown,
  Printer
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();
  const { user, switchRole } = useAuth();
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  // Financial and volume metrics
  const totalRevenue = orders
    .filter(o => o.status === 'Delivered')
    .reduce((sum, curr) => sum + curr.total, 0);

  const activeCount = orders.filter(o => o.status !== 'Delivered').length;
  const completedCount = orders.filter(o => o.status === 'Delivered').length;

  const filteredOrders = orders.filter(o => {
    if (statusFilter === 'All') return true;
    return o.status === statusFilter;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    
    // Sync active details view if currently displayed
    if (selectedOrderDetails && selectedOrderDetails.id === orderId) {
      setSelectedOrderDetails(prev => prev ? { ...prev, status: newStatus } : null);
    }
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
    const d = new Date(isoString);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (user?.role !== 'admin') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 text-center">
        <div className="max-w-md bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <div className="mx-auto w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center text-brand-650 shadow-inner">
            <ShieldAlert className="w-8 h-8 animate-pulse" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-slate-800 font-outfit">Site Administration portal</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              This dashboard provides website-wide visibility over transactions, customer addresses, billing subtotals, and delivery executive assignments.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <p className="text-[11px] text-slate-400 font-semibold uppercase">Quick Demo Tip:</p>
            <button
              onClick={() => switchRole('admin')}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-2.5 px-4 rounded-xl text-xs shadow-md transition-all duration-200 cursor-pointer"
            >
              Switch Role to Admin
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Metric Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center shadow-md">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Sales Revenue</p>
              <p className="text-2xl font-extrabold text-slate-855 font-outfit mt-0.5">₹{Math.round(totalRevenue * 100) / 100}</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center shadow-md">
              <Clock className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Active Deliveries</p>
              <p className="text-2xl font-extrabold text-slate-855 font-outfit mt-0.5">{activeCount}</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 text-slate-650 rounded-2xl flex items-center justify-center shadow-md">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Completed Orders</p>
              <p className="text-2xl font-extrabold text-slate-855 font-outfit mt-0.5">{completedCount}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Orders log table list */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800 font-outfit">Website Orders Logs</h2>
                <p className="text-xs text-slate-400 mt-0.5">Monitor and process real-time transaction states</p>
              </div>

              {/* Status filter tool */}
              <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-450 ml-1.5" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="bg-transparent border-none text-[11px] font-bold text-slate-600 focus:outline-none cursor-pointer pr-5"
                >
                  <option value="All">All statuses</option>
                  <option value="Placed">Placed</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>

            {/* Orders log table */}
            {filteredOrders.length === 0 ? (
              <p className="text-xs text-slate-450 italic py-12 text-center">No orders match filter.</p>
            ) : (
              <div className="overflow-x-auto no-scrollbar">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-450 font-bold uppercase tracking-wider">
                      <th className="pb-3.5 font-bold">Order ID</th>
                      <th className="pb-3.5 font-bold">Details</th>
                      <th className="pb-3.5 font-bold">Amount</th>
                      <th className="pb-3.5 font-bold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 font-medium">
                    {filteredOrders.map(order => (
                      <tr 
                        key={order.id}
                        onClick={() => setSelectedOrderDetails(order)}
                        className={`hover:bg-slate-50/50 cursor-pointer transition-all ${
                          selectedOrderDetails?.id === order.id ? 'bg-slate-50/80' : ''
                        }`}
                      >
                        <td className="py-4">
                          <span className="font-extrabold text-slate-800">{order.id}</span>
                          <span className="block text-[10px] text-slate-400 font-mono mt-0.5">{formatDate(order.timestamp)}</span>
                        </td>
                        <td className="py-4">
                          <p className="font-bold text-slate-850 truncate max-w-[130px]">{order.customerName}</p>
                          <p className="text-[10px] text-slate-450 truncate max-w-[150px]">{order.restaurantName}</p>
                        </td>
                        <td className="py-4">
                          <span className="text-slate-850 font-extrabold">₹{order.total}</span>
                          <span className="block text-[9px] text-slate-400 uppercase font-mono mt-0.5">{order.paymentMethod.split(' ')[0]}</span>
                        </td>
                        <td className="py-4 text-right">
                          <span className={`inline-block text-[9px] font-extrabold px-2 py-0.5 rounded uppercase ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-50 text-emerald-600'
                              : 'bg-brand-50 text-brand-700 animate-pulse'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right Column - Order Detail Drawer */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-6 h-fit sticky top-24">
            <h3 className="text-sm font-extrabold text-slate-800 font-outfit border-b border-slate-100 pb-3">
              Order Detail Drawer
            </h3>

            {selectedOrderDetails ? (
              <div className="space-y-5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Transaction ID:</span>
                  <span className="font-bold text-slate-800">{selectedOrderDetails.id}</span>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 space-y-3.5 border border-slate-100 text-xs">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-850">{selectedOrderDetails.customerName}</p>
                      <p className="text-[10px] text-slate-450 leading-relaxed mt-0.5">{selectedOrderDetails.customerAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border-t border-slate-150 pt-2.5">
                    <Phone className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="font-bold text-slate-800">{selectedOrderDetails.customerPhone}</span>
                  </div>
                </div>

                {/* Items purchase log */}
                <div className="space-y-2">
                  <p className="text-[10px] text-slate-450 uppercase font-bold tracking-wider">Ordered Selections</p>
                  <div className="divide-y divide-slate-50 max-h-36 overflow-y-auto pr-1 no-scrollbar text-xs">
                    {selectedOrderDetails.items.map(({ item, quantity }) => (
                      <div key={item.id} className="py-2.5 flex justify-between gap-2">
                        <span className="text-slate-650 truncate max-w-[160px]">
                          {item.name} <span className="text-slate-400 font-mono">x{quantity}</span>
                        </span>
                        <span className="text-slate-850 font-bold">₹{item.price * quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bill calculation details */}
                <div className="border-t border-slate-100 pt-3.5 space-y-2 text-xs font-semibold text-slate-500">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span>₹{selectedOrderDetails.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Tax & Delivery</span>
                    <span>₹{selectedOrderDetails.tax + selectedOrderDetails.deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-slate-850 text-sm font-extrabold pt-2 border-t border-dashed border-slate-150">
                    <span>Total Bill</span>
                    <span className="text-brand-650">₹{selectedOrderDetails.total}</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-450 pt-1">
                    <span>Paid Via</span>
                    <span className="flex items-center gap-0.5 font-bold">
                      <CreditCard className="w-3 h-3" /> {selectedOrderDetails.paymentMethod}
                    </span>
                  </div>
                </div>

                {/* Customer Review Display (For Admin view) */}
                {selectedOrderDetails.status === 'Delivered' && (
                  <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 space-y-2">
                    <h4 className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider">Customer Rating & Review</h4>
                    {selectedOrderDetails.rating !== undefined ? (
                      <div className="space-y-1">
                        <div className="flex items-center gap-0.5 text-amber-500">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-sm">
                              {i < (selectedOrderDetails.rating || 0) ? '★' : '☆'}
                            </span>
                          ))}
                        </div>
                        {selectedOrderDetails.review && (
                          <p className="text-xs text-slate-700 italic bg-white p-2 border border-slate-100 rounded-lg">
                            "{selectedOrderDetails.review}"
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-450 italic">No feedback submitted yet by the customer.</p>
                    )}
                  </div>
                )}

                {/* Action status dropdown in details view */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-650 uppercase tracking-wider">
                    Change Transit Status
                  </label>
                  <div className="relative">
                    <select
                      value={selectedOrderDetails.status}
                      onChange={(e) => handleStatusChange(selectedOrderDetails.id, e.target.value as OrderStatus)}
                      className="block w-full bg-slate-900 text-white font-bold text-xs py-3 pl-3 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 appearance-none cursor-pointer"
                    >
                      <option value="Placed">Placed</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-white absolute right-3 top-3.5 pointer-events-none" />
                  </div>
                </div>

                {/* Print Order Receipt button */}
                <button
                  type="button"
                  onClick={() => handlePrintReceipt(selectedOrderDetails)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3 px-4 rounded-xl text-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shadow-md hover:shadow-lg mt-2"
                >
                  <Printer className="w-4 h-4" /> Print Customer Invoice
                </button>
              </div>
            ) : (
              <div className="bg-white border border-slate-150 rounded-3xl p-12 text-center text-slate-400 font-medium h-64 flex items-center justify-center">
                Click an order to view customer details and invoices.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

// Helper user check subcomponent icon placeholder
const UserCheck: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>
);

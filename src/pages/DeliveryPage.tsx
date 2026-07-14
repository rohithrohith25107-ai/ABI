import React, { useState, useEffect } from 'react';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { Order, OrderStatus } from '../types';
import { RouteTracker } from '../components/RouteTracker';
import { 
  Truck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Navigation, 
  UserCheck, 
  Store,
  Bike
} from 'lucide-react';

export const DeliveryPage: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();
  const { user, switchRole } = useAuth();
  
  // Mock delivery agent login (we will assume Ramesh Kumar ID 'agent_1' by default)
  const currentAgentId = 'agent_1';

  // Filter orders that are assigned to this agent and are in progress or delivered
  const agentOrders = orders.filter(
    order => order.deliveryAgent?.id === currentAgentId
  );

  const activeDeliveries = agentOrders.filter(o => o.status !== 'Delivered');
  const pastDeliveries = agentOrders.filter(o => o.status === 'Delivered');

  const handleStatusProgress = (orderId: string, currentStatus: OrderStatus) => {
    if (currentStatus === 'Placed' || currentStatus === 'Confirmed' || currentStatus === 'Preparing') {
      updateOrderStatus(orderId, 'Out for Delivery');
    } else if (currentStatus === 'Out for Delivery') {
      updateOrderStatus(orderId, 'Delivered');
    }
  };

  // Convert ISO Date
  const formatTime = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  if (user?.role !== 'driver') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 text-center">
        <div className="max-w-md bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <div className="mx-auto w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 shadow-inner">
            <Truck className="w-8 h-8 animate-bounce" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-slate-800 font-outfit">Delivery Agent Portal</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              This dashboard simulates the interface a delivery partner uses to manage active pick-ups, navigate to customer addresses, and toggle order status updates.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-600">
            💡 To test this flow, please switch your role to <span className="font-bold text-slate-800">Delivery Agent</span> in the demo bar at the top of the screen.
          </div>

          <button
            onClick={() => switchRole('driver')}
            className="w-full bg-brand-500 hover:bg-brand-600 text-white font-extrabold py-3 px-4 rounded-xl shadow-lg shadow-brand-500/20 transition-colors text-sm"
          >
            Switch to Delivery Agent
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Dashboard Title Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="bg-brand-500 p-3 rounded-2xl text-white shadow-md shadow-brand-500/20">
              <Bike className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 font-outfit">Driver Dashboard</h2>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">Welcome back, Ramesh Kumar</p>
            </div>
          </div>
          <div className="flex gap-4 text-xs font-semibold text-slate-500">
            <div className="bg-slate-50 px-4 py-2 rounded-xl text-center">
              <span className="block text-slate-400 text-[10px]">Active Pickups</span>
              <span className="text-slate-800 font-bold text-sm">{activeDeliveries.length}</span>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-xl text-center">
              <span className="block text-slate-400 text-[10px]">Completed Today</span>
              <span className="text-slate-800 font-bold text-sm">{pastDeliveries.length}</span>
            </div>
          </div>
        </div>

        {/* Deliveries list Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Active Deliveries Column */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
              📌 Active Pickups & Deliveries ({activeDeliveries.length})
            </h3>

            {activeDeliveries.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400 flex flex-col items-center gap-3 shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-slate-300" />
                <p className="text-sm font-semibold">No active delivery assignments.</p>
                <p className="text-xs text-slate-400">Try placing a new order as a customer first!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {activeDeliveries.map(order => (
                  <div key={order.id} className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-5">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center pb-3 border-b border-slate-100 text-xs">
                      <div>
                        <span className="font-bold text-slate-800">Order ID: {order.id}</span>
                        <span className="text-slate-400 ml-2">Placed: {formatTime(order.timestamp)}</span>
                      </div>
                      <span className="bg-brand-100 text-brand-600 font-extrabold px-2 py-0.5 rounded uppercase">
                        {order.status}
                      </span>
                    </div>

                    {/* Address steps */}
                    <div className="space-y-4 relative pl-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:border-l before:border-dashed before:border-slate-300">
                      {/* Store Pickup */}
                      <div className="relative">
                        <div className="absolute -left-7 p-1 bg-amber-50 rounded-full border border-amber-200 text-amber-600">
                          <Store className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Store Pick Up</p>
                          <p className="text-xs font-bold text-slate-800">{order.restaurantName}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{order.customerAddress /* mock store has address, we reuse it or layout */}</p>
                        </div>
                      </div>

                      {/* Dropoff Customer Address */}
                      <div className="relative">
                        <div className="absolute -left-7 p-1 bg-brand-50 rounded-full border border-brand-200 text-brand-500">
                          <MapPin className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Customer Drop Off</p>
                          <p className="text-xs font-bold text-slate-800">{order.customerName}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{order.customerAddress}</p>
                          <p className="text-[11px] text-slate-400 font-semibold mt-0.5">📞 {order.customerPhone}</p>
                        </div>
                      </div>
                    </div>

                    {/* Route visual map */}
                    <RouteTracker status={order.status} />

                    {/* Action buttons */}
                    <div className="pt-2 border-t border-slate-100 flex gap-3">
                      <a 
                        href={`https://maps.google.com/?q=${encodeURIComponent(order.customerAddress)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5" /> View Map Directions
                      </a>

                      <button
                        onClick={() => handleStatusProgress(order.id, order.status)}
                        className="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 transition-colors shadow-md shadow-brand-500/10"
                      >
                        {order.status === 'Placed' || order.status === 'Confirmed' || order.status === 'Preparing' ? (
                          <>Out for Delivery ➔</>
                        ) : (
                          <>✓ Mark as Delivered</>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Past Deliveries Column */}
          <div className="space-y-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
              ✓ Completed Deliveries ({pastDeliveries.length})
            </h3>
            
            {pastDeliveries.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-6 bg-white border border-slate-100 rounded-3xl shadow-sm">No completed items.</p>
            ) : (
              <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1 no-scrollbar">
                {pastDeliveries.map(order => (
                  <div key={order.id} className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-800">Order ID: {order.id}</span>
                      <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-2 py-0.5 rounded uppercase">
                        Delivered
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-600">{order.restaurantName} ➔ {order.customerName}</p>
                    <p className="text-[10px] text-slate-400">Completed: {formatTime(order.timestamp)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

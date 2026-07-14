import React from 'react';
import { OrderStatus } from '../types';
import { MapPin, Store, Bike, CheckCircle2 } from 'lucide-react';

interface RouteTrackerProps {
  status: OrderStatus;
}

export const RouteTracker: React.FC<RouteTrackerProps> = ({ status }) => {
  // Determine position of scooter (percentage from left)
  const getProgress = () => {
    switch (status) {
      case 'Placed': return '0%';
      case 'Confirmed': return '15%';
      case 'Preparing': return '40%';
      case 'Out for Delivery': return '75%';
      case 'Delivered': return '100%';
      default: return '0%';
    }
  };

  const progressPercentage = getProgress();

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative z-10 space-y-6">
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold tracking-wider text-slate-400 uppercase">Live Route Tracker</span>
          <span className="text-xs bg-brand-500/20 text-brand-400 px-2.5 py-1 rounded-full font-medium border border-brand-500/30">
            {status === 'Delivered' ? 'Arrived' : 'In Transit'}
          </span>
        </div>

        {/* Map Vector */}
        <div className="h-28 bg-slate-800/50 rounded-xl relative flex items-center border border-slate-700/50 px-4">
          {/* Main Route Line */}
          <div className="absolute left-10 right-10 h-1 bg-slate-700 rounded">
            <div 
              className="h-full bg-brand-500 transition-all duration-1000 ease-out"
              style={{ width: progressPercentage }}
            ></div>
          </div>

          {/* Dotted Trail */}
          <div className="absolute left-10 right-10 h-1 border-t-2 border-dashed border-slate-500/40 pointer-events-none"></div>

          {/* Restaurant Node */}
          <div className="absolute left-6 flex flex-col items-center">
            <div className={`p-2.5 rounded-full z-10 transition-colors duration-500 ${
              ['Placed', 'Confirmed', 'Preparing'].includes(status) 
                ? 'bg-brand-500 text-white ring-4 ring-brand-500/20' 
                : 'bg-slate-700 text-slate-400'
            }`}>
              <Store className="w-5 h-5" />
            </div>
            <span className="text-[10px] text-slate-400 mt-1 font-medium">Restaurant</span>
          </div>

          {/* Moving Delivery Agent Node */}
          {status !== 'Delivered' && (
            <div 
              className="absolute z-20 flex flex-col items-center transition-all duration-1000 ease-out -translate-x-1/2"
              style={{ left: `calc(1.5rem + (100% - 3rem) * ${parseFloat(progressPercentage) / 100})` }}
            >
              <div className="p-2.5 bg-brand-500 rounded-full text-white shadow-lg shadow-brand-500/40 ring-4 ring-brand-500/30 bounce-slow">
                <Bike className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-brand-400 font-semibold mt-1">Scooter</span>
            </div>
          )}

          {/* Customer Home Node */}
          <div className="absolute right-6 flex flex-col items-center">
            <div className={`p-2.5 rounded-full z-10 transition-colors duration-500 ${
              status === 'Delivered'
                ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/20'
                : 'bg-slate-700 text-slate-400'
            }`}>
              {status === 'Delivered' ? <CheckCircle2 className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
            </div>
            <span className="text-[10px] text-slate-400 mt-1 font-medium">Your Home</span>
          </div>
        </div>

        {/* Status description */}
        <div className="text-center pt-2">
          {status === 'Placed' && <p className="text-sm text-slate-300">Restaurant is accepting your order.</p>}
          {status === 'Confirmed' && <p className="text-sm text-slate-300">Order confirmed. Agent is heading to the kitchen.</p>}
          {status === 'Preparing' && <p className="text-sm text-slate-300">Chef is preparing your fresh meal.</p>}
          {status === 'Out for Delivery' && <p className="text-sm text-brand-400 font-medium">Delivery agent is on their way with hot food!</p>}
          {status === 'Delivered' && <p className="text-sm text-emerald-400 font-semibold">Order delivered successfully. Enjoy your meal!</p>}
        </div>
      </div>
    </div>
  );
};

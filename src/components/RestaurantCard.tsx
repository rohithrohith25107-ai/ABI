import React from 'react';
import { Link } from 'react-router-dom';
import { Restaurant } from '../types';
import { Star, Clock, MapPin } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <Link 
      to={`/restaurant/${restaurant.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1"
    >
      {/* Banner Image */}
      <div className="relative h-44 overflow-hidden bg-slate-100 flex-shrink-0">
        <img 
          src={restaurant.banner} 
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Rating Overlay */}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm text-xs font-bold text-slate-800">
          <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
          <span>{restaurant.rating}</span>
        </div>
        {/* Delivery Time Overlay */}
        <div className="absolute bottom-3 right-3 bg-slate-900/90 text-white backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm text-xs font-semibold">
          <Clock className="w-3.5 h-3.5 text-brand-400" />
          <span>{restaurant.deliveryTime}</span>
        </div>
      </div>

      {/* Info Body */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 group-hover:text-brand-600 transition-colors duration-200 line-clamp-1">
            {restaurant.name}
          </h3>
          <p className="text-xs text-brand-600 font-semibold mt-0.5 line-clamp-1">{restaurant.cuisine}</p>
          <div className="flex items-start gap-1 text-slate-400 mt-2 text-xs">
            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
            <span className="line-clamp-2">{restaurant.address}</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-400 font-medium">
          <span>{restaurant.hours}</span>
          <span className="text-brand-500 font-bold group-hover:translate-x-1 transition-transform duration-200">
            View Menu →
          </span>
        </div>
      </div>
    </Link>
  );
};

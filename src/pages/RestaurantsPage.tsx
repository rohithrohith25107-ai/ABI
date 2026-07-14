import React, { useState, useEffect } from 'react';
import { useRestaurants } from '../context/RestaurantContext';
import { useAuth } from '../context/AuthContext';
import { RestaurantCard } from '../components/RestaurantCard';
import { CardSkeleton } from '../components/LoadingSkeleton';
import { Store, Edit3, Save, Phone, MapPin, Clock } from 'lucide-react';

export const RestaurantsPage: React.FC = () => {
  const { restaurants, updateRestaurant } = useRestaurants();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'browse' | 'owner'>('browse');

  // Owner Edit Form State (Burger Haven by default)
  const ownerRestaurantId = 'rest_1';
  const myRestaurant = restaurants.find(r => r.id === ownerRestaurantId);

  const [editName, setEditName] = useState('');
  const [editCuisine, setEditCuisine] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editHours, setEditHours] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync edit form with current restaurant details
  useEffect(() => {
    if (myRestaurant) {
      setEditName(myRestaurant.name);
      setEditCuisine(myRestaurant.cuisine);
      setEditAddress(myRestaurant.address);
      setEditPhone(myRestaurant.phone);
      setEditHours(myRestaurant.hours);
    }
  }, [myRestaurant]);

  // Simulate loading state for a realistic API transition
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Force active tab to owner if they click owner role
  useEffect(() => {
    if (user?.role === 'owner') {
      setActiveTab('owner');
    } else {
      setActiveTab('browse');
    }
  }, [user?.role]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateRestaurant(ownerRestaurantId, {
      name: editName,
      cuisine: editCuisine,
      address: editAddress,
      phone: editPhone,
      hours: editHours
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="flex-1 bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Banner Hero Image */}
        {activeTab === 'browse' && (
          <div className="relative rounded-3xl overflow-hidden shadow-xl h-64 sm:h-80 lg:h-96">
            <img 
              src="/quickbite_hero.png" 
              alt="Delicious QuickBite Food Offerings"
              className="w-full h-full object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
            {/* Hero Text */}
            <div className="absolute bottom-6 left-6 sm:bottom-12 sm:left-12 max-w-lg text-white space-y-3">
              <span className="bg-brand-500 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                ⚡ Fastest Delivery in Bengaluru
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight font-outfit">
                Hungry? Order from <span className="text-brand-400">Bengaluru's</span> best bites.
              </h1>
              <p className="text-sm text-slate-200 hidden sm:block font-medium">
                Gourmet burgers, traditional biryani, crusty pizzas, and decadent sweets delivered fresh to your doorstep in under 30 minutes.
              </p>
            </div>
          </div>
        )}

        {/* Tab Toggle Navigation if user is restaurant owner */}
        {user?.role === 'owner' && (
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('browse')}
              className={`flex-1 py-4 text-center font-bold text-sm border-b-2 transition-all ${
                activeTab === 'browse' 
                  ? 'border-brand-500 text-brand-600' 
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              Browse Restaurants (Customer View)
            </button>
            <button
              onClick={() => setActiveTab('owner')}
              className={`flex-1 py-4 text-center font-bold text-sm border-b-2 transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'owner' 
                  ? 'border-brand-500 text-brand-600' 
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <Store className="w-4 h-4" /> Edit My Restaurant Profile (Admin View)
            </button>
          </div>
        )}

        {/* Browse Tab */}
        {activeTab === 'browse' ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-800 font-outfit">
                  Popular Restaurants Around You
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Handpicked favorites with high ratings and blazing fast delivery
                </p>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map(rest => (
                  <RestaurantCard key={rest.id} restaurant={rest} />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Owner Admin Tab */
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="bg-brand-50 p-2.5 rounded-xl text-brand-600">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-800 font-outfit">
                  Manage Restaurant Profile
                </h2>
                <p className="text-xs text-slate-500">
                  Update basic info for your restaurant listing (**{myRestaurant?.name}**)
                </p>
              </div>
            </div>

            {saveSuccess && (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-4 rounded-xl text-sm font-semibold flex items-center gap-1.5 animate-pulse">
                ✓ Restaurant details updated successfully!
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Restaurant Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Store className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="block w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Cuisines (comma separated)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Edit3 className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={editCuisine}
                    onChange={(e) => setEditCuisine(e.target.value)}
                    className="block w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Contact Phone
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="block w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Opening Hours
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={editHours}
                      onChange={(e) => setEditHours(e.target.value)}
                      className="block w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Full Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start pointer-events-none text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <textarea
                    required
                    rows={3}
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="block w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-500 hover:bg-brand-600 text-white font-extrabold py-3 px-4 rounded-xl shadow-md shadow-brand-500/10 flex items-center justify-center gap-1.5 transition-colors mt-2"
              >
                <Save className="w-4 h-4" /> Save Profile Details
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

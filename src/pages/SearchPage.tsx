import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRestaurants } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { MenuItem, Restaurant } from '../types';
import { Search, Compass, AlertTriangle, Star, Check } from 'lucide-react';

interface MatchedFoodItem {
  item: MenuItem;
  restaurant: Restaurant;
}

export const SearchPage: React.FC = () => {
  const { restaurants } = useRestaurants();
  const { cartItems, addToCart, clearCart } = useCart();
  const { user } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState<'all' | 'veg' | 'nonveg'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Cart Conflict State
  const [conflictModalOpen, setConflictModalOpen] = useState(false);
  const [pendingItem, setPendingItem] = useState<{ item: MenuItem; restId: string } | null>(null);
  const [addedItemFeedback, setAddedItemFeedback] = useState<string | null>(null);

  // Core Categories List for quick filtering
  const categoryTiles = [
    { name: 'Pizza', searchKeyword: 'pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150&auto=format&fit=crop&q=60' },
    { name: 'Biryani', searchKeyword: 'biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=150&auto=format&fit=crop&q=60' },
    { name: 'Burgers', searchKeyword: 'burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&auto=format&fit=crop&q=60' },
    { name: 'Desserts', searchKeyword: 'dessert', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=150&auto=format&fit=crop&q=60' },
    { name: 'Beverages', searchKeyword: 'beverage', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=150&auto=format&fit=crop&q=60' },
    { name: 'Dosa', searchKeyword: 'dosa', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=150&auto=format&fit=crop&q=60' }
  ];

  // Flatten menus to a list of matching items with parent restaurant details
  const allFoodItems = useMemo(() => {
    const items: MatchedFoodItem[] = [];
    restaurants.forEach(restaurant => {
      restaurant.menu.forEach(item => {
        items.push({ item, restaurant });
      });
    });
    return items;
  }, [restaurants]);

  // Live filter grid calculation
  const filteredFoods = useMemo(() => {
    return allFoodItems.filter(({ item, restaurant }) => {
      // 1. Search Query Match
      const matchesQuery = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Veg / Non-Veg Filter
      const matchesVeg = 
        vegFilter === 'all' ? true :
        vegFilter === 'veg' ? item.isVeg : !item.isVeg;

      // 3. Category Chip Filter
      const matchesCategory = 
        selectedCategory === null ? true :
        item.category.toLowerCase() === selectedCategory.toLowerCase() ||
        item.name.toLowerCase().includes(selectedCategory.toLowerCase());

      return matchesQuery && matchesVeg && matchesCategory;
    });
  }, [allFoodItems, searchQuery, vegFilter, selectedCategory]);

  const handleCategoryClick = (keyword: string) => {
    if (selectedCategory === keyword) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(keyword);
      setSearchQuery(''); // Clear general search query to focus on category selection
    }
  };

  const handleAddToCart = (item: MenuItem, restId: string) => {
    const result = addToCart(item, restId);
    if (!result.success && result.conflict) {
      setPendingItem({ item, restId });
      setConflictModalOpen(true);
    } else {
      setAddedItemFeedback(item.id);
      setTimeout(() => setAddedItemFeedback(null), 1500);
    }
  };

  const confirmClearAndAdd = () => {
    if (pendingItem) {
      clearCart();
      addToCart(pendingItem.item, pendingItem.restId);
      setConflictModalOpen(false);
      setAddedItemFeedback(pendingItem.item.id);
      setTimeout(() => setAddedItemFeedback(null), 1500);
      setPendingItem(null);
    }
  };

  return (
    <div className="flex-1 bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Search Bar Block */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Search className="w-5.5 h-5.5 text-brand-500" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedCategory(null); // Clear category chip when typing
              }}
              placeholder="Search for paneer tikka, spicy burger, chicken noodles..."
              className="block w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-base shadow-inner bg-slate-50/50"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-2">
              <button
                onClick={() => setVegFilter('all')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  vegFilter === 'all' 
                    ? 'bg-slate-900 border-slate-900 text-white' 
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                All Foods
              </button>
              <button
                onClick={() => setVegFilter('veg')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                  vegFilter === 'veg' 
                    ? 'bg-emerald-600 border-emerald-600 text-white' 
                    : 'bg-white border-slate-200 text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white"></span> Veg
              </button>
              <button
                onClick={() => setVegFilter('nonveg')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                  vegFilter === 'nonveg' 
                    ? 'bg-rose-600 border-rose-600 text-white' 
                    : 'bg-white border-slate-200 text-rose-600 hover:bg-rose-50'
                }`}
              >
                <span className="w-2.5 h-2.5 bg-rose-500 rounded-full border border-white"></span> Non-Veg
              </button>
            </div>

            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 px-3 py-1.5 rounded-xl"
              >
                Clear Category Filter: {selectedCategory} ×
              </button>
            )}
          </div>
        </div>

        {/* Category Tiles Grid */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            Browse by Food Categories
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categoryTiles.map(cat => {
              const isActive = selectedCategory?.toLowerCase() === cat.searchKeyword;
              return (
                <button
                  key={cat.name}
                  onClick={() => handleCategoryClick(cat.searchKeyword)}
                  className={`bg-white p-3 rounded-2xl border transition-all flex flex-col items-center gap-2 shadow-sm text-center ${
                    isActive 
                      ? 'border-brand-500 ring-2 ring-brand-100 -translate-y-1' 
                      : 'border-slate-100 hover:shadow-md'
                  }`}
                >
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-10 h-10 object-cover rounded-full"
                  />
                  <span className={`text-xs font-bold ${isActive ? 'text-brand-600' : 'text-slate-700'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Filtering Results Grid */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-extrabold text-slate-800 font-outfit">
              {filteredFoods.length} {filteredFoods.length === 1 ? 'Food Match' : 'Food Matches'} Found
            </h2>
          </div>

          {filteredFoods.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center text-slate-400 flex flex-col items-center gap-4 shadow-sm">
              <Compass className="w-14 h-14 text-slate-300 animate-spin" />
              <div>
                <p className="text-sm font-bold text-slate-700">No matching dishes found.</p>
                <p className="text-xs text-slate-400 mt-1">Try refining your search keyword or resetting the filter chips.</p>
              </div>
              <button
                onClick={() => { setSearchQuery(''); setVegFilter('all'); setSelectedCategory(null); }}
                className="mt-2 text-xs font-bold text-brand-600 border border-brand-200 hover:bg-brand-50 px-4 py-2 rounded-xl transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFoods.map(({ item, restaurant }) => {
                const isItemAdded = addedItemFeedback === item.id;
                return (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex gap-4 hover:shadow-md transition-shadow relative"
                  >
                    {/* Veg indicator dot */}
                    <span className="absolute top-4 left-4 z-10 p-0.5 bg-white/95 rounded border border-slate-100">
                      <span className={`block w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    </span>

                    {/* Image */}
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{item.name}</h4>
                          <span className="text-[10px] text-brand-500 font-extrabold uppercase bg-brand-50 px-1.5 py-0.5 rounded flex-shrink-0">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{item.description}</p>
                        
                        {/* Parent Restaurant Tag */}
                        <Link 
                          to={`/restaurant/${restaurant.id}`}
                          className="inline-flex items-center gap-1 mt-2 text-[10px] text-slate-500 hover:text-brand-600 font-bold bg-slate-50 px-2 py-1 rounded"
                        >
                          <span>From: {restaurant.name}</span>
                          <span className="flex items-center gap-0.5 text-amber-500 text-[9px]">
                            ★ {restaurant.rating}
                          </span>
                        </Link>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-50 pt-2 mt-2">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-slate-400 line-through text-[11px] font-medium">₹{Math.round(item.price * 1.25)}</span>
                          <span className="text-sm font-extrabold text-slate-800">₹{item.price}</span>
                          <span className="text-[9px] text-emerald-600 font-extrabold bg-emerald-50 px-1.5 py-0.5 rounded">20% OFF</span>
                        </div>
                        
                        {user?.role === 'owner' ? (
                          /* Admin Mode alert */
                          <span className="text-[10px] text-slate-400 italic">Owner role</span>
                        ) : (
                          /* Customer cart trigger */
                          <button
                            onClick={() => handleAddToCart(item, restaurant.id)}
                            className={`border px-3.5 py-1 rounded-lg text-xs font-bold transition-all ${
                              isItemAdded
                                ? 'bg-emerald-500 border-emerald-500 text-white'
                                : 'border-brand-500 hover:bg-brand-500 hover:text-white text-brand-600'
                            }`}
                          >
                            {isItemAdded ? <Check className="w-3.5 h-3.5 mx-auto" /> : 'Add +'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* Cart Conflict Modal dialog */}
      {conflictModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full space-y-6 shadow-2xl border border-slate-100">
            <div className="text-center space-y-3">
              <div className="mx-auto h-12 w-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
                <AlertTriangle className="w-6 h-6 animate-bounce" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-800 font-outfit">Replace Cart Items?</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your cart contains items from a different restaurant. Would you like to clear the existing cart and add this fresh selection?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { setConflictModalOpen(false); setPendingItem(null); }}
                className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-2.5 rounded-xl text-xs transition-all"
              >
                No, Keep
              </button>
              <button
                onClick={confirmClearAndAdd}
                className="flex-1 bg-brand-500 hover:bg-brand-600 text-white font-bold py-2.5 rounded-xl text-xs shadow-md shadow-brand-500/20 transition-all"
              >
                Yes, Replace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

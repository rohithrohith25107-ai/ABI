import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRestaurants } from '../context/RestaurantContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { MenuItem, FoodCategory } from '../types';
import { DetailSkeleton } from '../components/LoadingSkeleton';
import { 
  Star, 
  Clock, 
  MapPin, 
  Phone, 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  Edit, 
  Check, 
  PlusCircle, 
  AlertTriangle,
  FolderOpen
} from 'lucide-react';

export const RestaurantDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { restaurants, addMenuItem, updateMenuItem, deleteMenuItem } = useRestaurants();
  const { cartItems, addToCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();

  const restaurant = restaurants.find(r => r.id === id);

  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<FoodCategory>('Main Course');
  
  // Cart Conflict Modal state
  const [conflictModalOpen, setConflictModalOpen] = useState(false);
  const [pendingItem, setPendingItem] = useState<{ item: MenuItem; restId: string } | null>(null);

  // Admin Modal States
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Form Fields for Menu CRUD
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState<number>(0);
  const [formCategory, setFormCategory] = useState<FoodCategory>('Main Course');
  const [formDescription, setFormDescription] = useState('');
  const [formIsVeg, setFormIsVeg] = useState(true);
  const [formImage, setFormImage] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (!restaurant && !loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50">
        <h2 className="text-xl font-bold text-slate-800">Restaurant not found.</h2>
        <Link to="/" className="text-brand-500 font-semibold mt-2 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Explore
        </Link>
      </div>
    );
  }

  // Pre-fill form when editing starts
  const openAddModal = () => {
    setEditingItem(null);
    setFormName('');
    setFormPrice(150);
    setFormCategory('Main Course');
    setFormDescription('');
    setFormIsVeg(true);
    setFormImage('');
    setAdminModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setFormName(item.name);
    setFormPrice(item.price);
    setFormCategory(item.category);
    setFormDescription(item.description);
    setFormIsVeg(item.isVeg);
    setFormImage(item.image);
    setAdminModalOpen(true);
  };

  const handleAdminFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    // Use default premium Unsplash food photo if field is empty
    const imgUrl = formImage || (
      formCategory === 'Starters' ? 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop' :
      formCategory === 'Desserts' ? 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop' :
      formCategory === 'Beverages' ? 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop' :
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop'
    );

    const itemDetails = {
      name: formName,
      price: formPrice,
      category: formCategory,
      description: formDescription,
      isVeg: formIsVeg,
      image: imgUrl
    };

    if (editingItem) {
      updateMenuItem(id, editingItem.id, itemDetails);
    } else {
      addMenuItem(id, itemDetails);
    }

    setAdminModalOpen(false);
  };

  const handleDeleteItem = (itemId: string) => {
    if (window.confirm('Are you sure you want to delete this menu item?') && id) {
      deleteMenuItem(id, itemId);
    }
  };

  const handleAddToCart = (item: MenuItem) => {
    if (!id) return;
    const result = addToCart(item, id);
    if (!result.success && result.conflict) {
      setPendingItem({ item, restId: id });
      setConflictModalOpen(true);
    }
  };

  const confirmClearAndAdd = () => {
    if (pendingItem) {
      clearCart();
      addToCart(pendingItem.item, pendingItem.restId);
      setConflictModalOpen(false);
      setPendingItem(null);
    }
  };

  const getItemQuantity = (itemId: string) => {
    const found = cartItems.find(ci => ci.item.id === itemId);
    return found ? found.quantity : 0;
  };

  // Group menu by categories
  const categoriesList: FoodCategory[] = ['Starters', 'Main Course', 'Desserts', 'Beverages'];
  const menuByCategory = (cat: FoodCategory) => {
    return restaurant?.menu.filter(m => m.category === cat) || [];
  };

  const totalItems = restaurant?.menu.length || 0;

  return (
    <div className="flex-1 bg-slate-50/50 pb-16">
      {loading || !restaurant ? (
        <div className="max-w-4xl mx-auto p-6">
          <DetailSkeleton />
        </div>
      ) : (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
          
          {/* Back button */}
          <Link to="/" className="text-slate-500 hover:text-brand-600 font-bold text-xs inline-flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Explore
          </Link>

          {/* Restaurant Header Banner Card */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl relative">
            <div className="h-48 sm:h-64 bg-slate-200 relative">
              <img 
                src={restaurant.banner} 
                alt={restaurant.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            </div>

            {/* Info details Overlay */}
            <div className="p-6 relative -mt-16 bg-white/95 backdrop-blur rounded-t-3xl border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 font-outfit">
                    {restaurant.name}
                  </h1>
                  {user?.role === 'owner' && id === 'rest_1' && (
                    <span className="text-[10px] bg-brand-500 text-white font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                      My Shop
                    </span>
                  )}
                </div>
                <p className="text-xs text-brand-600 font-bold">{restaurant.cuisine}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-3 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {restaurant.address}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" /> {restaurant.phone}
                  </span>
                </div>
              </div>

              {/* Stats badges */}
              <div className="flex sm:flex-col items-start gap-3 justify-between sm:justify-start pt-2 sm:pt-0 sm:items-end border-t border-slate-100 sm:border-t-0 pt-3 sm:pt-0">
                <div className="flex items-center gap-1 bg-amber-400 text-slate-900 font-extrabold px-3 py-1.5 rounded-xl shadow-sm text-sm">
                  <Star className="w-4 h-4 fill-slate-900 stroke-slate-900" />
                  <span>{restaurant.rating}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-semibold">Delivery Time</span>
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1 mt-0.5 justify-end">
                    <Clock className="w-3.5 h-3.5 text-brand-500" /> {restaurant.deliveryTime}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Tools Toolbar for owner */}
          {user?.role === 'owner' && id === 'rest_1' && (
            <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-lg">
              <div>
                <h3 className="text-sm font-bold flex items-center gap-1">
                  🔧 Restaurant Owner Panel
                </h3>
                <p className="text-[10px] text-slate-400">
                  Update menu listings. Changes save dynamically.
                </p>
              </div>
              <button
                onClick={openAddModal}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all duration-200 hover:scale-105 active:scale-95 shadow-md shadow-orange-500/25"
              >
                <PlusCircle className="w-4 h-4" /> Add Food Item
              </button>
            </div>
          )}

          {/* Category Quick Tabs */}
          <div className="bg-white border border-slate-100 rounded-2xl p-2 shadow-sm flex overflow-x-auto no-scrollbar gap-1">
            {categoriesList.map(cat => {
              const count = restaurant.menu.filter(m => m.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    activeCategory === cat
                      ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Menu Items Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-800 font-outfit border-l-4 border-brand-500 pl-3.5 py-1.5">
              {activeCategory}
            </h2>

            {menuByCategory(activeCategory).length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400 flex flex-col items-center gap-3">
                <FolderOpen className="w-12 h-12 text-slate-300" />
                <p className="text-sm font-semibold">No food items added in this category yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {menuByCategory(activeCategory).map(item => {
                  const qty = getItemQuantity(item.id);
                  return (
                    <div 
                      key={item.id} 
                      className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex gap-4 hover:shadow-md transition-all duration-300 relative group"
                    >
                      {/* Veg / Non-Veg Indicator Dot */}
                      <span className="absolute top-4 left-4 z-10 p-0.5 bg-white/90 backdrop-blur rounded border border-slate-200">
                        <span className={`block w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                      </span>

                      {/* Image */}
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 relative">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info & Price */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{item.name}</h4>
                          <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                        </div>
                        
                        <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-2">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-slate-400 line-through text-[11px] font-medium">₹{Math.round(item.price * 1.25)}</span>
                            <span className="text-sm font-extrabold text-slate-800">₹{item.price}</span>
                            <span className="text-[9px] text-emerald-600 font-extrabold bg-emerald-50 px-1.5 py-0.5 rounded">20% OFF</span>
                          </div>
                          
                          {/* Cart Add Toggle Controls */}
                          {user?.role === 'owner' && id === 'rest_1' ? (
                            /* Admin edit/delete options */
                            <div className="flex gap-1">
                              <button
                                onClick={() => openEditModal(item)}
                                className="p-2 text-slate-500 hover:text-brand-500 hover:bg-slate-50 rounded-lg transition-all"
                                title="Edit Item"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="p-2 text-slate-500 hover:text-rose-600 hover:bg-slate-50 rounded-lg transition-all"
                                title="Delete Item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            /* Customer Add quantity stepper */
                            qty > 0 ? (
                              <div className="flex items-center bg-brand-500 text-white rounded-lg px-2.5 py-1 gap-3.5 shadow-sm text-xs font-bold">
                                <button 
                                  onClick={() => updateQuantity(item.id, qty - 1)}
                                  className="hover:scale-110 active:scale-95 transition-transform"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span>{qty}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, qty + 1)}
                                  className="hover:scale-110 active:scale-95 transition-transform"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleAddToCart(item)}
                                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold px-5 py-2 rounded-xl text-xs transition-all shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95"
                              >
                                Add +
                              </button>
                            )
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
      )}

      {/* Cart Conflict Modal (Standard Swiggy Style UI) */}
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
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-3 rounded-xl text-xs shadow-md shadow-orange-500/25 transition-all active:scale-95 hover:scale-[1.02]"
              >
                Yes, Replace
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Menu CRUD Modal Form */}
      {adminModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl border border-slate-100 my-8">
            <div>
              <h3 className="text-lg font-extrabold text-slate-800 font-outfit">
                {editingItem ? 'Edit Menu Item Details' : 'Add New Menu Item'}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Provide menu particulars. Saves immediately to local state.
              </p>
            </div>

            <form onSubmit={handleAdminFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Item Title</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Garlic Cheese Toast"
                  className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formPrice || ''}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    placeholder="150"
                    className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as FoodCategory)}
                    className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    <option value="Starters">Starters</option>
                    <option value="Main Course">Main Course</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Beverages">Beverages</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Item Description</label>
                <textarea
                  required
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Briefly describe the ingredients, size, and spice level."
                  className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Item Image URL (Optional)</label>
                <input
                  type="url"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="Leave blank for automatic category placeholder image"
                  className="block w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="flex items-center gap-2 py-1">
                <input
                  type="checkbox"
                  id="formIsVeg"
                  checked={formIsVeg}
                  onChange={(e) => setFormIsVeg(e.target.checked)}
                  className="h-4.5 w-4.5 text-brand-500 border-slate-300 rounded focus:ring-brand-500"
                />
                <label htmlFor="formIsVeg" className="text-xs font-bold text-slate-700 select-none">
                  Veg Item (Check for Veg, uncheck for Non-Veg)
                </label>
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(false)}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-2.5 rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-3 rounded-xl text-xs shadow-md shadow-orange-500/25 transition-all flex items-center justify-center gap-1.5 active:scale-95 hover:scale-[1.02]"
                >
                  <Check className="w-4 h-4" /> Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

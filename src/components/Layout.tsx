import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { RightCartPanel } from './RightCartPanel';
import { DEMO_USERS, ADMIN_USER } from '../data/mockData';
import { 
  ShoppingBag, 
  Search, 
  History, 
  Truck, 
  LogOut, 
  Menu as Hamburger, 
  X, 
  User as UserIcon, 
  ShieldAlert,
  Compass,
  Settings
} from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, switchRole, login, theme, changeTheme } = useAuth();
  const { cartItems } = useCart();
  const { currentOrder } = useOrders();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartQty = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  // Handle switching the user's role
  const handleRoleChange = (role: 'customer' | 'owner' | 'driver' | 'admin') => {
    switchRole(role);
    if (role === 'customer') navigate('/');
    if (role === 'owner') navigate('/');
    if (role === 'driver') navigate('/delivery');
    if (role === 'admin') navigate('/admin');
  };

  // Specific user picker switch (from the 5 demo customer profiles)
  const handleUserSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedUserName = e.target.value;
    if (selectedUserName === 'admin') {
      login('admin', '2006');
      navigate('/admin');
    } else {
      login(selectedUserName, '2006');
      navigate('/');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  // Determine whether to display the persistent right side cart panel
  // Only displayed on Home/Explore and Menu/Details pages on desktop, and only for customers
  const isExploreOrMenu = location.pathname === '/' || location.pathname.startsWith('/restaurant/');
  const showRightCart = isExploreOrMenu && (!user || user.role === 'customer');

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      
      {/* Dynamic Demo Role Switcher Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-2.5 flex flex-wrap gap-4 items-center justify-between z-50 border-b border-slate-800 shadow-lg">
        <div className="flex items-center gap-2 font-semibold">
          <ShieldAlert className="w-4 h-4 text-amber-500 animate-pulse" />
          <span>Demo Dashboard Toolbar:</span>
          {user ? (
            <span className="text-white font-extrabold bg-slate-800 px-2.5 py-0.5 rounded border border-slate-700 uppercase tracking-wide text-[10px]">
              {user.name} ({user.role})
            </span>
          ) : (
            <span className="text-slate-400">Visitor Mode</span>
          )}
        </div>

        {/* Dynamic Selectors */}
        <div className="flex flex-wrap gap-2.5 items-center">
          
          {/* Specific User selector */}
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-slate-400">Profile:</span>
            <select
              value={user?.role === 'admin' ? 'admin' : user?.name.toLowerCase() || 'abi'}
              onChange={handleUserSelect}
              className="bg-slate-800 border-none font-bold text-[11px] py-1 px-2.5 rounded-lg text-slate-100 focus:ring-1 focus:ring-slate-700 outline-none cursor-pointer"
            >
              <option disabled>-- Choose User --</option>
              {DEMO_USERS.map(u => (
                <option key={u.id} value={u.name.toLowerCase()}>
                  {u.name} (Customer)
                </option>
              ))}
              <option value="admin">Admin Manager</option>
            </select>
          </div>



          {/* Quick Role buttons */}
          <div className="flex gap-1.5">
            <button 
              onClick={() => handleRoleChange('customer')}
              className={`px-2.5 py-1 rounded font-extrabold text-[10px] uppercase transition-all shadow-sm ${
                user?.role === 'customer' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:scale-105' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              Customer
            </button>
            <button 
              onClick={() => handleRoleChange('owner')}
              className={`px-2.5 py-1 rounded font-extrabold text-[10px] uppercase transition-all shadow-sm ${
                user?.role === 'owner' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:scale-105' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              Owner
            </button>
            <button 
              onClick={() => handleRoleChange('driver')}
              className={`px-2.5 py-1 rounded font-extrabold text-[10px] uppercase transition-all shadow-sm ${
                user?.role === 'driver' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:scale-105' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              Agent
            </button>
            <button 
              onClick={() => handleRoleChange('admin')}
              className={`px-2.5 py-1 rounded font-extrabold text-[10px] uppercase transition-all shadow-sm ${
                user?.role === 'admin' 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:scale-105' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-xl text-white group-hover:scale-105 transition-transform duration-250 shadow-md shadow-orange-500/20">
              <Compass className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight font-outfit bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              Abi's Restaurant
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `text-sm font-bold flex items-center gap-1.5 transition-colors ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-500'}`
              }
            >
              Restaurants
            </NavLink>
            <NavLink 
              to="/search" 
              className={({ isActive }) => 
                `text-sm font-bold flex items-center gap-1.5 transition-colors ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-500'}`
              }
            >
              <Search className="w-4 h-4" /> Search
            </NavLink>
            <NavLink 
              to="/orders" 
              className={({ isActive }) => 
                `text-sm font-bold flex items-center gap-1.5 transition-colors ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-500'}`
              }
            >
              <History className="w-4 h-4" /> My Orders
              {currentOrder && currentOrder.status !== 'Delivered' && (
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping"></span>
              )}
            </NavLink>
            
            {/* Conditional role nav links */}
            {user?.role === 'driver' && (
              <NavLink 
                to="/delivery" 
                className={({ isActive }) => 
                  `text-sm font-bold flex items-center gap-1.5 transition-colors ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-500'}`
                }
              >
                <Truck className="w-4 h-4" /> Delivery Panel
              </NavLink>
            )}

            {user?.role === 'admin' && (
              <NavLink 
                to="/admin" 
                className={({ isActive }) => 
                  `text-sm font-bold flex items-center gap-1.5 transition-colors text-amber-600 border border-amber-250 bg-amber-50/50 px-2.5 py-1 rounded-lg ${isActive ? 'bg-amber-100 text-amber-700 font-extrabold' : 'hover:bg-amber-50 hover:text-amber-750'}`
                }
              >
                <Settings className="w-4 h-4 animate-spin-slow" /> Admin Panel
              </NavLink>
            )}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Cart Icon */}
            <Link 
              to="/orders" 
              className="relative p-2.5 bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-600 rounded-xl transition-all duration-200"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-500 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white ring-1 ring-brand-200">
                  {totalCartQty}
                </span>
              )}
            </Link>

            {/* Auth Button */}
            {user ? (
              <div className="flex items-center gap-3 border-l border-slate-100 pl-4">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-800 truncate max-w-[120px]">{user.name}</p>
                  <p className="text-[10px] text-slate-400 capitalize">{user.role}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-xl transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link 
                to="/auth" 
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-200 hover:scale-105 active:scale-95 inline-flex items-center"
              >
                Sign In / Register
              </Link>
            )}
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <Link 
              to="/orders" 
              className="relative p-2 text-slate-700 rounded-xl hover:bg-slate-50"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {totalCartQty > 0 && (
                <span className="absolute top-0 right-0 bg-brand-500 text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {totalCartQty}
                </span>
              )}
            </Link>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-50 rounded-xl"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Hamburger className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-4 space-y-2 shadow-inner">
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                location.pathname === '/' ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Restaurants
            </Link>
            <Link 
              to="/search" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                location.pathname === '/search' ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Search Foods
            </Link>
            <Link 
              to="/orders" 
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                location.pathname === '/orders' ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              My Orders {currentOrder && currentOrder.status !== 'Delivered' && '•'}
            </Link>
            
            {user?.role === 'driver' && (
              <Link 
                to="/delivery" 
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  location.pathname === '/delivery' ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Delivery Panel
              </Link>
            )}

            {user?.role === 'admin' && (
              <Link 
                to="/admin" 
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-bold text-amber-600 ${
                  location.pathname === '/admin' ? 'bg-amber-50' : 'hover:bg-slate-50'
                }`}
              >
                Admin Panel Dashboard
              </Link>
            )}
            
            <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
              {user ? (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{user.name}</p>
                      <p className="text-[9px] text-slate-400 capitalize">{user.role}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                    className="flex items-center gap-1 text-xs text-rose-500 font-bold border border-rose-200 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Logout
                  </button>
                </>
              ) : (
                <Link 
                  to="/auth" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all duration-200 active:scale-95 inline-block text-xs uppercase tracking-wider"
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col food-pattern">
        {showRightCart ? (
          /* Grouped desktop sidebar grid layout */
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3 flex flex-col">
              {children}
            </div>
            <div className="hidden xl:block">
              <RightCartPanel />
            </div>
          </div>
        ) : (
          /* Normal 1-column layout */
          <>{children}</>
        )}
      </main>

      {/* Persistent Bottom Mobile Nav */}
      <div className="md:hidden sticky bottom-0 z-40 bg-white border-t border-slate-100 flex justify-around py-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold ${isActive ? 'text-brand-600' : 'text-slate-500'}`
          }
        >
          <Compass className="w-5 h-5" />
          <span>Explore</span>
        </NavLink>
        <NavLink 
          to="/search" 
          className={({ isActive }) => 
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold ${isActive ? 'text-brand-600' : 'text-slate-500'}`
          }
        >
          <Search className="w-5 h-5" />
          <span>Search</span>
        </NavLink>
        <NavLink 
          to="/orders" 
          className={({ isActive }) => 
            `flex flex-col items-center gap-0.5 text-[10px] font-semibold relative ${isActive ? 'text-brand-600' : 'text-slate-500'}`
          }
        >
          <ShoppingBag className="w-5 h-5" />
          {totalCartQty > 0 && (
            <span className="absolute top-0 right-2 bg-brand-500 text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
              {totalCartQty}
            </span>
          )}
          <span>Cart & Orders</span>
        </NavLink>
        {user?.role === 'driver' && (
          <NavLink 
            to="/delivery" 
            className={({ isActive }) => 
              `flex flex-col items-center gap-0.5 text-[10px] font-semibold ${isActive ? 'text-brand-600' : 'text-slate-500'}`
            }
          >
            <Truck className="w-5 h-5" />
            <span>Delivery</span>
          </NavLink>
        )}
        {user?.role === 'admin' && (
          <NavLink 
            to="/admin" 
            className={({ isActive }) => 
              `flex flex-col items-center gap-0.5 text-[10px] font-semibold ${isActive ? 'text-brand-600' : 'text-slate-500'}`
            }
          >
            <Settings className="w-5 h-5" />
            <span>Admin</span>
          </NavLink>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-base font-extrabold tracking-tight text-white font-outfit">
              Abi's Restaurant
            </span>
            <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">DEMO</span>
          </div>
          
          <div className="text-center md:text-right max-w-md">
            <p className="text-xs text-slate-500">
              Abi's Restaurant is a frontend showcase project highlighting clean UX patterns. No actual cooking, payment processing, or food delivery occurs. All data is saved locally to state and cache.
            </p>
            <p className="text-[10px] text-slate-600 mt-1">
              &copy; {new Date().getFullYear()} Abi's Restaurant Demo. Built with React & Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

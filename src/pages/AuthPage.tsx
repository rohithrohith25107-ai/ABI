import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Phone, User as UserIcon, ShieldCheck } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, signUp, guestLogin } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Status & Validation states
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isLogin) {
      // Login validation
      if (!email || !password) {
        setError('Please fill in all fields.');
        return;
      }
      const res = login(email, password);
      if (res.success) {
        setSuccess(true);
        setTimeout(() => navigate('/'), 800);
      } else {
        setError(res.error || 'Invalid credentials.');
      }
    } else {
      // Sign Up validation
      if (!name || !email || !phone || !password) {
        setError('Please fill in all fields.');
        return;
      }
      if (password.length < 4) {
        setError('Password must be at least 4 characters.');
        return;
      }
      if (!/^\+?\d{10,12}$/.test(phone.replace(/\s+/g, ''))) {
        setError('Please enter a valid phone number (10-12 digits).');
        return;
      }
      const res = signUp(name, email, phone, password);
      if (res.success) {
        setSuccess(true);
        setTimeout(() => navigate('/'), 800);
      } else {
        setError(res.error || 'Failed to sign up.');
      }
    }
  };

  const handleGuestEntry = () => {
    guestLogin();
    navigate('/');
  };

  const fillCredentials = (username: string) => {
    setEmail(username);
    setPassword('2006');
    setError(null);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-white to-orange-50/30">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-orange-100/50 border border-slate-100">
        
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
            <ShieldCheck className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="mt-6 text-3xl font-outfit font-extrabold text-slate-850">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {isLogin ? 'Sign in to order your favorite meals' : 'Join QuickBite for fast and fresh food'}
          </p>
        </div>

        {/* Demo Box */}
        {isLogin && (
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 text-xs text-orange-850 space-y-3 shadow-inner">
            <p className="font-bold flex items-center gap-1 text-slate-800">
              💡 Demo Accounts (Password: 2006)
            </p>
            <p className="text-[11px] text-slate-500 leading-tight">Click any demo account to instantly autofill credentials:</p>
            
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {['abi', 'rohit', 'priya', 'rahul', 'kiran'].map(username => (
                <button
                  key={username}
                  type="button"
                  onClick={() => fillCredentials(username)}
                  className="bg-white hover:bg-orange-100 border border-orange-200 text-slate-700 hover:text-brand-700 font-extrabold py-2 px-2 rounded-xl transition-all capitalize text-[10px] truncate shadow-sm active:scale-95"
                >
                  {username}
                </button>
              ))}
              <button
                type="button"
                onClick={() => fillCredentials('admin')}
                className="bg-slate-900 hover:bg-slate-850 text-white font-extrabold py-2 px-2 rounded-xl transition-all text-[10px] truncate shadow-md col-span-3 text-center uppercase tracking-wider border border-slate-900 active:scale-95 mt-1"
              >
                🛠️ Admin Manager Portal
              </button>
            </div>
          </div>
        )}

        {/* Error/Success banners */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-xl text-xs font-semibold">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-3.5 rounded-xl text-xs font-semibold text-center animate-pulse">
            Success! Redirecting you to home...
          </div>
        )}

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <UserIcon className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all bg-slate-50/50"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                {isLogin ? 'Username / Email' : 'Email Address'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. abi"
                  className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all bg-slate-50/50"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all bg-slate-50/50"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all bg-slate-50/50"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] text-sm flex items-center justify-center cursor-pointer"
          >
            {isLogin ? 'Sign In' : 'Register Account'}
          </button>
        </form>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="flex justify-between text-sm">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
              }}
              className="text-brand-600 hover:text-brand-700 font-bold focus:outline-none"
            >
              {isLogin ? "Don't have an account? Sign Up" : 'Already registered? Login'}
            </button>
          </div>

          {/* Continue as Guest Requirement */}
          <button
            type="button"
            onClick={handleGuestEntry}
            className="w-full border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};

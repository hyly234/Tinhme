import React, { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Search, User as UserIcon, Menu, LogOut, LayoutGrid, ShieldCheck, X, CheckCircle, AlertCircle } from 'lucide-react';
import { Home, Shop, Cart, Profile, Wishlist } from './components/CustomerViews';
import { AdminLayout } from './components/AdminViews';
import { api } from './services/mockBackend';
import { User, CartItem, Product, UserRole } from './types';

// --- Components ---

const Toast = ({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl transform transition-all duration-300 animate-slide-up ${
      type === 'success' ? 'bg-black text-white' : 'bg-red-500 text-white'
    }`}>
      {type === 'success' ? <CheckCircle size={20} className="text-green-400" /> : <AlertCircle size={20} />}
      <p className="font-medium text-sm">{message}</p>
      <button onClick={onClose} className="ml-2 hover:opacity-70"><X size={16} /></button>
    </div>
  );
};

const Navbar = ({ 
  cartCount, 
  setView, 
  user, 
  onLogout,
  onOpenAuth
}: { 
  cartCount: number, 
  setView: (v: string) => void, 
  user: User | null, 
  onLogout: () => void,
  onOpenAuth: () => void
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 hover:bg-gray-100 rounded-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu size={24} />
        </button>

        {/* Logo */}
        <div className="text-2xl font-serif font-bold tracking-tight cursor-pointer flex items-center gap-2" onClick={() => setView('home')}>
          <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-lg text-sm font-sans">T</div>
          TinhMe
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <button onClick={() => setView('home')} className="hover:text-black transition-colors">Home</button>
          <button onClick={() => setView('shop')} className="hover:text-black transition-colors">Shop</button>
          <button onClick={() => setView('shop')} className="hover:text-black transition-colors">New Arrivals</button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <button onClick={() => setView('shop')} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
            <Search size={20} />
          </button>
          
          {user ? (
            <div className="relative group">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600 flex items-center gap-2">
                 <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                   {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <UserIcon size={16} />}
                 </div>
              </button>
              <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-100 shadow-xl rounded-xl py-2 hidden group-hover:block animate-fade-in">
                <div className="px-4 py-3 border-b border-gray-50">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <button onClick={() => setView('profile')} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors">Order History</button>
                <button onClick={onLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">Sign Out</button>
              </div>
            </div>
          ) : (
            <button onClick={onOpenAuth} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
              <UserIcon size={20} />
            </button>
          )}

          <button onClick={() => setView('wishlist')} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
            <Heart size={20} />
          </button>
          <button onClick={() => setView('cart')} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600 relative">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-gray-900 text-white py-16 mt-auto">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
           <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-lg text-sm font-sans">T</div>
           TinhMe
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          Elevating your style with curated fashion pieces for the modern lifestyle. Quality meets comfort.
        </p>
      </div>
      <div>
        <h3 className="font-bold mb-6">Shop</h3>
        <ul className="space-y-3 text-sm text-gray-400">
          <li className="hover:text-white cursor-pointer transition-colors">New Arrivals</li>
          <li className="hover:text-white cursor-pointer transition-colors">Men</li>
          <li className="hover:text-white cursor-pointer transition-colors">Women</li>
          <li className="hover:text-white cursor-pointer transition-colors">Accessories</li>
        </ul>
      </div>
      <div>
        <h3 className="font-bold mb-6">Support</h3>
        <ul className="space-y-3 text-sm text-gray-400">
          <li className="hover:text-white cursor-pointer transition-colors">Order Status</li>
          <li className="hover:text-white cursor-pointer transition-colors">Shipping & Returns</li>
          <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
          <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
        </ul>
      </div>
      <div>
        <h3 className="font-bold mb-6">Stay Connected</h3>
        <div className="flex gap-2">
           <input type="email" placeholder="Enter your email" className="bg-gray-800 border-none px-4 py-2 text-sm w-full focus:ring-1 focus:ring-gray-600 rounded-lg outline-none" />
           <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">Join</button>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // Notification State
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  
  // Auth Modal State
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [authForm, setAuthForm] = useState({ email: '', password: '', name: '' });

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to cart`);
  };

  const updateCartQty = (id: string, qty: number) => {
    if (qty < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
    showToast('Item removed from cart', 'error');
  };

  const toggleWishlist = (id: string) => {
    const exists = wishlist.includes(id);
    setWishlist(prev => exists ? prev.filter(i => i !== id) : [...prev, id]);
    showToast(exists ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    setView('home');
    showToast('Signed out successfully');
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const { email, password, name } = authForm;
    
    try {
      if (isRegister) {
          if(!name || !email || !password) throw new Error("Please fill all fields");
          await api.signup(name, email);
          const u = await api.login(email);
          localStorage.setItem('currentUser', JSON.stringify(u));
          window.location.reload();
          return;
      }

      const u = await api.login(email);
      if (u) {
        if (email === 'admin@tinhme.com' && password !== 'admin123') throw new Error('Invalid admin password');
        if (email === 'user@tinhme.com' && password !== 'user123') throw new Error('Invalid user password');
        if (isAdminLogin && u.role !== UserRole.ADMIN) throw new Error("Access Denied: Not an admin account");

        localStorage.setItem('currentUser', JSON.stringify(u));
        setUser(u); // Direct state update instead of reload for smoother UX
        setShowAuthModal(false);
        showToast(`Welcome back, ${u.name}!`);
      } else {
          throw new Error('User not found. Please sign up.');
      }
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // Admin View
  if (user?.role === UserRole.ADMIN) {
    return (
      <div className="font-sans text-gray-900 bg-gray-50 min-h-screen">
        <div className="bg-gray-900 text-white px-6 py-2.5 text-sm flex justify-between items-center shadow-md">
          <span className="flex items-center gap-2 font-medium tracking-wide"><ShieldCheck size={14} className="text-green-400"/> TinhMe Admin Console</span>
          <button onClick={handleLogout} className="flex items-center gap-2 hover:text-gray-300 transition-colors opacity-80 hover:opacity-100"><LogOut size={14}/> Logout</button>
        </div>
        <AdminLayout />
      </div>
    );
  }

  // Customer View
  return (
    <div className="font-sans text-gray-900 min-h-screen flex flex-col bg-white">
      {notification && (
        <Toast 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}

      <Navbar 
        cartCount={cart.reduce((a,c) => a + c.quantity, 0)} 
        setView={setView} 
        user={user}
        onLogout={handleLogout}
        onOpenAuth={() => setShowAuthModal(true)}
      />
      
      <main className="flex-1 animate-fade-in">
        {view === 'home' && <Home setView={setView} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />}
        {view === 'shop' && <Shop addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} user={user} cart={cart} updateCartQty={updateCartQty} removeFromCart={removeFromCart} setView={setView} notify={showToast} />}
        {view === 'cart' && <Cart cart={cart} updateCartQty={updateCartQty} removeFromCart={removeFromCart} user={user} setView={setView} notify={showToast} wishlist={[]} addToCart={()=>{}} toggleWishlist={()=>{}} />}
        {view === 'profile' && user && <Profile user={user} />}
        {view === 'wishlist' && <Wishlist wishlist={wishlist} addToCart={addToCart} toggleWishlist={toggleWishlist} setView={setView} />}
      </main>

      <Footer />

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full relative shadow-2xl scale-100 animate-scale-up">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"><X size={20} /></button>
            
            <div className="mb-8 text-center">
                <h2 className="text-2xl font-serif font-bold text-gray-900">
                    {isRegister ? 'Join TinhMe' : (isAdminLogin ? 'Admin Portal' : 'Welcome Back')}
                </h2>
                <p className="text-sm text-gray-500 mt-2">
                  {isRegister ? 'Create an account to start shopping' : 'Sign in to access your account'}
                </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {isRegister && (
                  <div>
                    <input type="text" value={authForm.name} onChange={e => setAuthForm({...authForm, name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:border-black focus:ring-0 outline-none transition-colors" placeholder="Full Name" />
                  </div>
              )}
              <div>
                <input type="email" value={authForm.email} onChange={e => setAuthForm({...authForm, email: e.target.value})} className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:border-black focus:ring-0 outline-none transition-colors" placeholder={isAdminLogin ? "admin@tinhme.com" : "Email Address"} />
              </div>
              <div>
                <input type="password" value={authForm.password} onChange={e => setAuthForm({...authForm, password: e.target.value})} className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-lg focus:border-black focus:ring-0 outline-none transition-colors" placeholder="Password" />
              </div>
              
              <button type="submit" className={`w-full text-white py-3 rounded-lg font-bold tracking-wide hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ${isAdminLogin ? 'bg-indigo-600' : 'bg-black'}`}>
                  {isRegister ? 'Create Account' : 'Sign In'}
              </button>
            </form>
            
            <div className="mt-6 space-y-4 text-center">
                {!isAdminLogin && (
                    <button onClick={() => setIsRegister(!isRegister)} className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
                        {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                    </button>
                )}
                
                {!isRegister && (
                    <button 
                        onClick={() => setIsAdminLogin(!isAdminLogin)} 
                        className={`text-xs font-medium hover:underline block w-full mt-4 ${isAdminLogin ? 'text-gray-400' : 'text-gray-300'}`}
                    >
                        {isAdminLogin ? 'Back to Customer Login' : 'Admin Access'}
                    </button>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
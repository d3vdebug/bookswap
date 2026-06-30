import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Home, LogIn, UserPlus, Plus, List, ShoppingCart, Users, User } from 'lucide-react';

export default function Navbar({ setPage }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setPage('home');
  };

  return (
    <nav className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage('home')}>
          <BookOpen className="w-8 h-8" />
          <span className="text-2xl font-bold">BookSwap</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => setPage('home')} className="hover:text-indigo-200 flex items-center gap-1">
            <Home className="w-4 h-4" /> Home
          </button>
          {user && (
            <>
              <button onClick={() => setPage('add-book')} className="hover:text-indigo-200 flex items-center gap-1">
                <Plus className="w-4 h-4" /> Sell Book
              </button>
              <button onClick={() => setPage('my-listings')} className="hover:text-indigo-200 flex items-center gap-1">
                <List className="w-4 h-4" /> My Listings
              </button>
              <button onClick={() => setPage('my-orders')} className="hover:text-indigo-200 flex items-center gap-1">
                <ShoppingCart className="w-4 h-4" /> Orders
              </button>
              <button onClick={() => setPage('seller-orders')} className="hover:text-indigo-200 flex items-center gap-1">
                <Users className="w-4 h-4" /> Sales
              </button>
              <button onClick={() => setPage('profile')} className="hover:text-indigo-200 flex items-center gap-1">
                <User className="w-4 h-4" /> {user.name}
              </button>
              <button onClick={handleLogout} className="bg-indigo-800 px-3 py-1 rounded hover:bg-indigo-900">Logout</button>
            </>
          )}
          {!user && (
            <>
              <button onClick={() => setPage('login')} className="hover:text-indigo-200 flex items-center gap-1">
                <LogIn className="w-4 h-4" /> Login
              </button>
              <button onClick={() => setPage('register')} className="bg-indigo-800 px-4 py-1 rounded hover:bg-indigo-900 flex items-center gap-1">
                <UserPlus className="w-4 h-4" /> Register
              </button>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-indigo-700 px-4 py-2">
          <button onClick={() => { setPage('home'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">Home</button>
          {user ? (
            <>
              <button onClick={() => { setPage('add-book'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">Sell Book</button>
              <button onClick={() => { setPage('my-listings'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">My Listings</button>
              <button onClick={() => { setPage('my-orders'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">My Orders</button>
              <button onClick={() => { setPage('seller-orders'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">Sales</button>
              <button onClick={() => { setPage('profile'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">Profile</button>
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => { setPage('login'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">Login</button>
              <button onClick={() => { setPage('register'); setMenuOpen(false); }} className="block w-full text-left py-2 hover:bg-indigo-600">Register</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

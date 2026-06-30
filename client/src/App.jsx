import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AddBook from './pages/AddBook';
import MyListings from './pages/MyListings';
import MyOrders from './pages/MyOrders';
import SellerOrders from './pages/SellerOrders';
import Profile from './pages/Profile';
import Cart from './pages/Cart';

function App() {
  const [page, setPage] = useState('home');
  const [selectedBook, setSelectedBook] = useState(null);

  const renderPage = () => {
    switch (page) {
      case 'home': return <Home setPage={setPage} setSelectedBook={setSelectedBook} />;
      case 'login': return <Login setPage={setPage} />;
      case 'register': return <Register setPage={setPage} />;
      case 'add-book': return <AddBook setPage={setPage} />;
      case 'my-listings': return <MyListings setPage={setPage} setSelectedBook={setSelectedBook} />;
      case 'my-orders': return <MyOrders setPage={setPage} />;
      case 'seller-orders': return <SellerOrders setPage={setPage} />;
      case 'profile': return <Profile setPage={setPage} />;
      case 'cart': return <Cart setPage={setPage} selectedBook={selectedBook} setSelectedBook={setSelectedBook} />;
      default: return <Home setPage={setPage} setSelectedBook={setSelectedBook} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar setPage={setPage} />
        <main className="container mx-auto px-4 py-8">
          {renderPage()}
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;

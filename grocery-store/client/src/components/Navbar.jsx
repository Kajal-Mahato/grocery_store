import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiMenu, FiSearch, FiX } from 'react-icons/fi';
import { LuLeaf } from 'react-icons/lu';

const Navbar = ({ onCartClick, onLoginClick }) => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  const cartCount = cart.cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery.trim()}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300/50 bg-white relative transition-all">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <LuLeaf size={28} className="text-primary" />
        <span className="text-xl font-bold text-gray-800">GreenCart</span>
      </Link>

      {/* Desktop nav links */}
      <div className="hidden sm:flex items-center gap-8">
        <NavLink to="/" className={({isActive}) => `${isActive ? 'text-primary' : 'text-gray-500'} hover:text-primary transition`}>Home</NavLink>
        <NavLink to="/products" className={({isActive}) => `${isActive ? 'text-primary' : 'text-gray-500'} hover:text-primary transition`}>All Products</NavLink>
        <NavLink to="/contact" className={({isActive}) => `${isActive ? 'text-primary' : 'text-gray-500'} hover:text-primary transition`}>Contact</NavLink>

        {/* Search */}
        <form onSubmit={handleSearch} className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input type="text" placeholder="Search products" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" />
          <button type="submit"><FiSearch size={16} className="text-gray-500" /></button>
        </form>

        {/* Cart Icon */}
        <div className="relative cursor-pointer" onClick={onCartClick}>
          <FiShoppingCart size={22} className="text-gray-700" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>

        {/* User/Login */}
        {!user ? (
          location.pathname !== '/login' && location.pathname !== '/register' ? (
            <Link to="/login" className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full">
              Login
            </Link>
          ) : null
        ) : (
          <div className="relative">
            <div onClick={() => setShowDropdown(!showDropdown)} className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center text-lg font-semibold cursor-pointer">
              {user.name.charAt(0).toUpperCase()}
            </div>
            {showDropdown && (
              <ul className="absolute top-12 right-0 bg-white shadow-md border border-gray-200 py-2.5 w-36 rounded-md text-sm z-40">
                <li onClick={() => { navigate('my-orders'); setShowDropdown(false); }} className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer">My Orders</li>
                {(user.role === 'admin' || user.role === 'seller') && (
                  <li onClick={() => { navigate(user.role === 'admin' ? '/admin' : '/seller'); setShowDropdown(false); }} className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer">{user.role === 'admin' ? 'Admin' : 'Seller'} Panel</li>
                )}
                <li onClick={() => { logout(); setShowDropdown(false); navigate('/'); }} className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer text-red-500">Logout</li>
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Mobile menu button */}
      <button onClick={() => setOpen(!open)} className="sm:hidden">
        <FiMenu size={28} />
      </button>

      {/* Mobile menu */}
      {open && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setOpen(false)} />
          <div className="fixed top-0 left-0 w-3/4 max-w-xs h-full bg-white p-6 z-50 flex flex-col gap-5 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                <LuLeaf size={24} className="text-primary" />
                <span className="font-bold text-lg">GreenCart</span>
              </Link>
              <FiX size={24} className="cursor-pointer" onClick={() => setOpen(false)} />
            </div>
            <NavLink to="/" onClick={() => setOpen(false)} className="py-2 text-gray-700 hover:text-primary">Home</NavLink>
            <NavLink to="/products" onClick={() => setOpen(false)} className="py-2 text-gray-700 hover:text-primary">All Products</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)} className="py-2 text-gray-700 hover:text-primary">Contact</NavLink>
            {user ? (
              <>
                <NavLink to="/my-orders" onClick={() => setOpen(false)} className="py-2 text-gray-700 hover:text-primary">My Orders</NavLink>
                <button onClick={() => { logout(); setOpen(false); }} className="text-left py-2 text-red-500">Logout</button>
              </>
            ) : (
              location.pathname !== '/login' && location.pathname !== '/register' ? (
                <NavLink to="/login" onClick={() => setOpen(false)} className="bg-primary text-center text-white px-6 py-2 rounded-full mt-4">Login</NavLink>
              ) : null
            )}
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;

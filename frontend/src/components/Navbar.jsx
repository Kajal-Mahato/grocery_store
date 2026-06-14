import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { itemCount } = useContext(CartContext);

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <Link to="/">🍎 FreshGrocer</Link>
            </div>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/admin">Dashboard</Link></li>
                <li>
                    <Link to="/cart" className="cart-link">
                        🛒 Cart 
                        {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;

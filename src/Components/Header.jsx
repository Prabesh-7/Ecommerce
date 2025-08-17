import React, { useContext } from 'react';
import './Header.css';
import { Link,NavLink} from 'react-router-dom';
import { FaUser, FaShoppingCart } from 'react-icons/fa';
import { SearchContext } from '../Context/SearchContext'; 
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { searchTerm, setSearchTerm } = useContext(SearchContext); 

   const navigate = useNavigate();
    const token = localStorage.getItem('token');

const handleLogout = () => {
    localStorage.removeItem('token'); 
    navigate('/login'); 
  };

  return (
    <header className="header">
      <div className="brand">
        <a><h1 style={{ fontWeight: 'bold' }}>
          CHAPPAL <br /> TO <br /> SNEAKERS
        </h1></a>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to ="/product">Products</Link>
       {/* <NavLink to="/product" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>Products</NavLink> */}
        
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
          <Link to="/addProduct">Add Product</Link>
    
      </nav>

      <div className="header-actions">
        <form className="search-container" onSubmit={e => { e.preventDefault();  }}>
          <input
            type="text"
            placeholder="Search for products"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ fontWeight: '500', color: '#3c2c35', background: '#f7f7fa', borderRadius: '20px 0 0 20px' }}
          />
        </form>

        <Link to={ token ? "/profile" : "/login"}>
        <FaUser className="icon" />
        </Link>
        
        <Link to="/cart">
          <FaShoppingCart className="icon" />
        </Link>

        
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </div>
    </header>
  );
};

export default Header;
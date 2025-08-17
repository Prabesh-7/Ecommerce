import React, { useEffect, useState, useContext } from 'react';
import { SearchContext } from '../Context/SearchContext';
import { CartContext } from '../Context/CartContext';
import './Product.css';

const Product = () => {
  const { searchTerm } = useContext(SearchContext);
  const { addToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [pageNumber, setPageNumber] = useState(0);
  const productsPerPage = 15;

  const startIndex = pageNumber * productsPerPage;
  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePrev = () => {
    if (pageNumber > 0) setPageNumber(pageNumber - 1);
  };

  const handleNext = () => {
    if (pageNumber < totalPages - 1) setPageNumber(pageNumber + 1);
  };

  useEffect(() => {
    fetch('http://localhost:8086/api/products/List')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    const filtered = products.filter((prod) =>
      prod.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
    setPageNumber(0);
  }, [searchTerm, products]);

  return (
    <div className="product-container">
      <h2>Our Products</h2>

      {displayedProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {displayedProducts.map((prod) => (
            <div key={prod.id} className="product-card">
              <div className="product-image">
                {/* Use dynamic image URL from backend, fallback to placeholder */}
                <img
                  src={prod.image ? prod.image : "https://via.placeholder.com/300x200?text=No+Image"}
                  alt={prod.name}
                />
              </div>
              <div className="product-info">
                <h3>{prod.name}</h3>
                <p className="product-price">Rs. {prod.price}</p>
                <p className="product-size">Size: {prod.size}</p>
                <p className="product-category">Category: {prod.category}</p>
                <p className="product-description">{prod.description}</p>
                <button className="add-to-cart" onClick={() => addToCart(prod)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pagination-controls">
        <button onClick={handlePrev} disabled={pageNumber === 0}>
          Prev
        </button>
        <span>{pageNumber + 1} / {totalPages}</span>
        <button onClick={handleNext} disabled={pageNumber === totalPages - 1}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Product;

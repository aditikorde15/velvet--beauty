import React from 'react';

function Products() {
  return (
    <div className="section">
      <h2>Best Selling Products</h2>

      <div className="cards">

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
            alt="product"
          />

          <h3>Face Serum</h3>

          <p>₹899</p>
        </div>

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348"
            alt="product"
          />

          <h3>Beauty Cream</h3>

          <p>₹1299</p>
        </div>

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
            alt="product"
          />

          <h3>Lipstick Kit</h3>

          <p>₹699</p>
        </div>

      </div>
    </div>
  );
}

export default Products;
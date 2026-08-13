import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")

      .then((response) => response.json())

      .then((data) => {
        setProducts(data);
        setLoading(false);
      })

      .catch(() => {
        setError(true);
        setLoading(false);
      });

  }, []);

  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Failed to load products.</p>;
  }

  return (
    <div className="container">

      <h1>Product Catalog</h1>

      {/* Search box */}

      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="searchBox"
      />

      {/* Products */}

      {filteredProducts.length === 0 ? (

        <p>No products found.</p>

      ) : (

        <div className="productList">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              className="productCard"
            >

              <img
                src={product.image}
                alt={product.title}
                className="productImage"
              />

              <h3 className="productTitle">
                {product.title}
              </h3>

              <p className="productPrice">
                ${product.price}
              </p>

              <p className="category">
                {product.category}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default App;

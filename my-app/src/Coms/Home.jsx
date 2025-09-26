import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); // ✅ Categories from server
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");

  // Fetch products
  useEffect(() => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Fetch categories
  useEffect(() => {
    axios
      .get("http://localhost:5000/categories")
      .then((res) => setCategories(res.data))
      .catch(() => console.error("❌ Failed to fetch categories"));
  }, []);

  // Filter by category + search
  const filteredProducts = products.filter((p) => {
    const matchCategory = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Add to cart
  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="container my-5 position-relative">
      {/* Cart Icon with Badge */}
      <div className="position-absolute top-0 end-0 mt-2 me-2">
        <button className="btn btn-light position-relative shadow-sm">
          <i className="fas fa-shopping-cart fa-lg text-danger"></i>
          {cartCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <h2 className="text-center fw-bold mb-4">🛍️ Explore Our Products</h2>

      {/* Filter */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-3 mb-2">
          <select
            className="form-select shadow-sm border-primary"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Loading products...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredProducts.length === 0 && (
        <p className="text-center text-danger fw-bold">
          🚫 No products found. Try another search or category.
        </p>
      )}

      {/* Product Cards */}
      <div className="row">
        {filteredProducts.map((product) => (
          <div className="col-sm-6 col-md-4 col-lg-3 mb-4" key={product.id}>
            <div className="card h-100 shadow border-1 hover-shadow">
              <img
                src={product.img || "/pnf.png"}
                alt={product.name}
                className="card-img-top rounded-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{product.name}</h5>
                <p className="card-text small text-muted flex-grow-1">
                  {product.description.length > 60
                    ? product.description.substring(0, 60) + "..."
                    : product.description}
                </p>
                <p className="fw-bold text-primary mb-1">₹{product.price}</p>
                <span className="badge bg-secondary mb-2">
                  {product.category}
                </span>
                <button
                  className="btn btn-md btn-outline-warning fw-bold text-dark mt-auto"
                  onClick={handleAddToCart}
                >
                  🛒 Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav=useNavigate();
  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/products");
        setProducts(res.data);
      } catch (error) {
        console.error("❌ Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:5000/products/${id}`);
        setProducts(products.filter((p) => p.id !== id));
      } catch (error) {
        console.error("❌ Failed to delete product", error);
      }
    }
  };

  // Placeholder for edit (you can route to edit page later)
  const handleEdit = (id) => {
    nav(`/dashborad/edit/${id}`);
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <div>
      <h3 className="mb-4">📦 All Products</h3>
      {products.length === 0 ? (
        <p className="text-muted">No products available.</p>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-4 col-lg-3" key={product.id}>
              <div className="card h-100 shadow-sm border-0">
                {/* Product Image */}
                <img
                  src={product.img || "/pnf.png"}
                  className="card-img-top"
                  alt={product.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />

                {/* Product Body */}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{product.name}</h5>
                  <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                    {product.description}
                  </p>
                  <p className="mb-1">
                    <span className="badge bg-primary">₹{product.price}</span>
                  </p>
                  <p className="mb-1">
                    <span className="badge bg-secondary">{product.category}</span>
                  </p>
                  <p className="mb-3">
                    <span
                      className={`badge ${
                        product.stock > 0 ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
                    </span>
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-auto d-flex justify-content-between">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleEdit(product.id)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewProducts;

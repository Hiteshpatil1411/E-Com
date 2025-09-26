import React, { useEffect, useState } from "react";
import axios from "axios";

function DashboardHome() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading dashboard...</p>
      </div>
    );
  }

  // ✅ Calculations
  const totalProducts = products.length;
  const totalCategories = new Set(products.map((p) => p.category)).size;
  const latestProduct = products[products.length - 1];

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4">📊 Admin Dashboard</h2>
      <div className="row g-4">
        {/* Total Products */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 text-center p-3">
            <h5 className="fw-bold">Total Products</h5>
            <p className="fs-3 text-primary fw-bold">{totalProducts}</p>
          </div>
        </div>

        {/* Total Categories */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 text-center p-3">
            <h5 className="fw-bold">Total Categories</h5>
            <p className="fs-3 text-success fw-bold">{totalCategories}</p>
          </div>
        </div>

        {/* Latest Product (as card) */}
        <div className="col-md-4 m-auto mt-3">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-light fw-bold text-center">
              Latest Product Added
            </div>
            {latestProduct ? (
              <div className="card-body text-center">
                <img
                  src={latestProduct.img || "/pnf.png"}
                  alt={latestProduct.name}
                  className="img-fluid rounded mb-2"
                  style={{ height: "120px", objectFit: "cover" }}
                />
                <h6 className="fw-bold">{latestProduct.name}</h6>
                <p className="text-muted small mb-1">
                  {latestProduct.description.length > 40
                    ? latestProduct.description.substring(0, 40) + "..."
                    : latestProduct.description}
                </p>
                <span className="badge bg-secondary me-2">
                  {latestProduct.category}
                </span>
                <span className="fw-bold text-primary">₹{latestProduct.price}</span>
              </div>
            ) : (
              <div className="card-body text-center">
                <p className="text-muted">No products yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;

import React, { useState, useEffect } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    img: ""
  });

  const [categories, setCategories] = useState([]); // categories from API
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch categories from JSON server
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/categories");
        setCategories(res.data);
      } catch (error) {
        console.error("❌ Failed to fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // Handle File
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imgP = "/" + file.name; // Only storing file name/path
      setProduct({ ...product, img: imgP });
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:5000/products", product);
      setMessage("✅ Product added successfully!");
      setProduct({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        img: ""
      });
    } catch (error) {
      setMessage("❌ Failed to add product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h3 className="mb-3 text-primary"> Add New Product</h3>

        {message && (
          <div
            className={`alert ${
              message.includes("✅") ? "alert-success" : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Product Name */}
          <div className="mb-3">
            <label className="form-label fw-bold">Product Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={product.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label fw-bold">Description</label>
            <textarea
              className="form-control"
              name="description"
              value={product.description}
              onChange={handleChange}
              rows="3"
              placeholder="Enter product description"
              required
            ></textarea>
          </div>

          {/* Price */}
          <div className="mb-3">
            <label className="form-label fw-bold">Price (₹)</label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={product.price}
              onChange={handleChange}
              min="1"
              placeholder="Enter price"
              required
            />
          </div>

          {/* Category (Dropdown from API) */}
          <div className="mb-3">
            <label className="form-label fw-bold">Category</label>
            <select
              className="form-control"
              name="category"
              value={product.category}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Stock */}
          <div className="mb-3">
            <label className="form-label fw-bold">Stock</label>
            <input
              type="number"
              className="form-control"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              min="0"
              placeholder="Enter stock quantity"
              required
            />
          </div>

          {/* Product Image (path only) */}
          <div className="mb-3">
            <label className="form-label fw-bold"> Product Image</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleFileChange}
              required
            />
            <small className="text-muted">
              📌 Note: Only images stored inside the <code>public/images</code>{" "}
              folder will be accessible.
            </small>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "⏳ Adding Product..." : "✅ Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;

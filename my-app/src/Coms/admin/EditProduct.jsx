import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditProduct = () => {
  const { id } = useParams(); // get product id from URL
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    img: "",
  });

  const [categories, setCategories] = useState([]); // categories from API
  const [message, setMessage] = useState("");

  // Fetch existing product details
  useEffect(() => {
    axios
      .get(`http://localhost:5000/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setMessage("❌ Failed to load product details"));
  }, [id]);

  // Fetch categories
  useEffect(() => {
    axios
      .get("http://localhost:5000/categories")
      .then((res) => setCategories(res.data))
      .catch(() => console.error("❌ Failed to fetch categories"));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // Handle file input
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imgP = "/" + file.name; // only storing path
      setProduct({ ...product, img: imgP });
    }
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/products/${id}`, product);
      setMessage("✅ Product updated successfully!");
      setTimeout(() => navigate("/dashborad/view"), 1500); // redirect back
    } catch (error) {
      setMessage("❌ Failed to update product");
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">✏️ Edit Product</h3>

      {message && (
        <div
          className={`alert ${
            message.includes("✅") ? "alert-success" : "alert-danger"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card shadow p-4">
        {/* Product Name */}
        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Description */}
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            name="description"
            value={product.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        {/* Price */}
        <div className="mb-3">
          <label className="form-label">Price (₹)</label>
          <input
            type="number"
            className="form-control"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />
        </div>

        {/* Category Dropdown */}
        <div className="mb-3">
          <label className="form-label">Category</label>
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
          <label className="form-label">Stock</label>
          <input
            type="number"
            className="form-control"
            name="stock"
            value={product.stock}
            onChange={handleChange}
            required
          />
        </div>

        {/* Product Image */}
        <div className="mb-3">
          <label className="form-label fw-bold"> Product Image</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleFileChange}
          />
          <small className="text-muted">
            📌 Note: Only images stored inside the <code>public/images</code>{" "}
            folder will be accessible.
          </small>
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-success">
          ✅ Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;

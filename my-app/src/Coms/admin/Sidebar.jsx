import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar({ handleLogout }) {
  return (
    <div className="col-md-3 col-lg-2 bg-dark text-white p-3 min-vh-100 d-flex flex-column shadow">
      {/* Logo / Brand */}
      <div className="text-center mb-4">
        <h4 className="fw-bold text-light">⚡ Admin Panel</h4>
        <hr className="border-secondary" />
      </div>

      {/* Navigation */}
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <NavLink
            to=""
            end
            className={({ isActive }) =>
              `nav-link d-flex align-items-center mb-2 rounded ${
                isActive ? "active bg-primary text-white" : "text-light"
              }`
            }
          >
            <i className="fas fa-home me-2"></i> Dashboard Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="add"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center mb-2 rounded ${
                isActive ? "active bg-primary text-white" : "text-light"
              }`
            }
          >
            <i className="fas fa-plus-circle me-2"></i> Add Product
          </NavLink>
        </li>
        <li>
          <NavLink
            to="view"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center mb-2 rounded ${
                isActive ? "active bg-primary text-white" : "text-light"
              }`
            }
          >
            <i className="fas fa-eye me-2"></i> View Product
          </NavLink>
        </li>

      </ul>

      <hr className="border-secondary" />

      {/* Logout at bottom */}
      <div>
        <button
          onClick={handleLogout}
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center"
        >
          <i className="fas fa-sign-out-alt me-2"></i> Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;

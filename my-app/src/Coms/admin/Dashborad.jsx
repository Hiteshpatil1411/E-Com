// src/Coms/admin/Dashborad.js
import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

const Dashborad = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/admin");
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Sidebar */}
        <Sidebar handleLogout={handleLogout} />
        

        {/* Main content */}
        <div className="col-md-9 col-lg-10 p-4">
          <Outlet /> {/* Render child routes here */}
        </div>
      </div>
    </div>
  );
};

export default Dashborad;
